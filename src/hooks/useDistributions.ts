import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Distribution, DistributionFormData, OverallStats } from '../types';
import { approvalStorage } from '../lib/approvalStorage';

export function useDistributions() {
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDistributions = async () => {
    try {
      const { data, error } = await supabase
        .from('distributions')
        .select(`
          *,
          distributor:distributors(name, email)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // 承認ステータスをLocalStorageから取得して統合
      const distributionsWithApproval = (data || []).map(distribution => {
        const approvalRecord = approvalStorage.getApprovalStatus(distribution.id);
        return {
          ...distribution,
          approval_status: approvalRecord?.status || 'approved', // 既存データは承認済みとして扱う
          approved_by: approvalRecord?.approvedBy,
          approved_at: approvalRecord?.approvedAt,
        };
      });
      
      setDistributions(distributionsWithApproval);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const addDistribution = async (formData: DistributionFormData) => {
    try {
      const totalAmount = formData.quantity * 8500; // 単価8500円固定

      const { data, error } = await supabase
        .from('distributions')
        .insert([{
          ...formData,
          unit_price: 8500,
          total_amount: totalAmount,
        }])
        .select(`
          *,
          distributor:distributors(name, email)
        `)
        .single();

      if (error) throw error;
      
      // 新規配布記録をpendingステータスで登録
      if (data) {
        approvalStorage.addPendingDistribution(data.id);
      }
      
      await fetchDistributions();
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  useEffect(() => {
    fetchDistributions();
  }, []);

  return {
    distributions,
    loading,
    error,
    addDistribution,
    refetch: fetchDistributions,
  };
}

export function useOverallStats() {
  const [stats, setStats] = useState<OverallStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('overall_stats')
        .select('*')
        .single();

      if (error) throw error;
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats,
  };
}

export function useTicketStats() {
  const { distributions } = useDistributions();
  const TOTAL_TICKETS = 500;
  
  // 承認済みのチケットのみカウント
  const approvedDistributions = distributions.filter(d => d.approval_status === 'approved');
  const distributedCount = approvedDistributions.reduce((sum, dist) => sum + dist.quantity, 0);
  const remainingCount = TOTAL_TICKETS - distributedCount;
  const progressPercentage = (distributedCount / TOTAL_TICKETS) * 100;
  
  return {
    distributedCount,
    remainingCount,
    totalTickets: TOTAL_TICKETS,
    progressPercentage,
    isNearingLimit: remainingCount <= 50,
    isAtLimit: remainingCount <= 0,
  };
}

export function useApprovalStats() {
  const { distributions } = useDistributions();
  
  const pendingCount = distributions.filter(d => d.approval_status === 'pending').length;
  const approvedCount = distributions.filter(d => d.approval_status === 'approved').length;
  const rejectedCount = distributions.filter(d => d.approval_status === 'rejected').length;
  
  return {
    pendingCount,
    approvedCount,
    rejectedCount,
    totalCount: distributions.length,
  };
}

export function useDistributionApproval() {
  const { refetch } = useDistributions();
  
  const approveDistribution = async (id: number, approvedBy: string) => {
    try {
      // LocalStorageに承認ステータスを保存
      approvalStorage.setApprovalStatus(id, 'approved', approvedBy);
      
      // データを再取得してUIを更新
      await refetch();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  const rejectDistribution = async (id: number, approvedBy: string) => {
    try {
      // LocalStorageに却下ステータスを保存
      approvalStorage.setApprovalStatus(id, 'rejected', approvedBy);
      
      // データを再取得してUIを更新
      await refetch();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  return {
    approveDistribution,
    rejectDistribution,
  };
}