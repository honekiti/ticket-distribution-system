import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Distributor, DistributionStats } from '../types';

export function useDistributors() {
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDistributors = async () => {
    try {
      const { data, error } = await supabase
        .from('distributors')
        .select('*')
        .order('name');

      if (error) throw error;
      setDistributors(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const addDistributor = async (name: string, email?: string) => {
    try {
      const { data, error } = await supabase
        .from('distributors')
        .insert([{ name, email }])
        .select()
        .single();

      if (error) throw error;
      await fetchDistributors();
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  const updateDistributor = async (id: number, updates: Partial<Distributor>) => {
    try {
      const { data, error } = await supabase
        .from('distributors')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      await fetchDistributors();
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  const deleteDistributor = async (id: number) => {
    try {
      const { error } = await supabase
        .from('distributors')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchDistributors();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'エラーが発生しました');
    }
  };

  useEffect(() => {
    fetchDistributors();
  }, []);

  return {
    distributors,
    loading,
    error,
    addDistributor,
    updateDistributor,
    deleteDistributor,
    refetch: fetchDistributors,
  };
}

export function useDistributorStats() {
  const [stats, setStats] = useState<DistributionStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('distribution_stats')
        .select('*')
        .order('total_distributed', { ascending: false });

      if (error) throw error;
      setStats(data || []);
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