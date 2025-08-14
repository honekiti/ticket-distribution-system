import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOverallStats, useTicketStats, useApprovalStats } from '../../hooks/useDistributions';
import { useDistributorStats } from '../../hooks/useDistributors';
import { StatCard, ActionCard, Card } from '../UI/Card';
import { DashboardStats } from './DashboardStats';

export function Dashboard() {
  const navigate = useNavigate();
  const { stats, loading: statsLoading } = useOverallStats();
  const { stats: distributorStats, loading: distributorLoading } = useDistributorStats();
  const ticketStats = useTicketStats();
  const approvalStats = useApprovalStats();

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* 統計カード */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="配布済み"
          value={ticketStats.distributedCount}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
          }
          onClick={() => navigate('/history')}
        />
        
        <StatCard
          title="残り枚数"
          value={ticketStats.remainingCount}
          color={ticketStats.isAtLimit ? "red" : ticketStats.isNearingLimit ? "yellow" : "green"}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
        />

        <StatCard
          title="承認待ち"
          value={approvalStats.pendingCount}
          color={approvalStats.pendingCount > 0 ? "yellow" : "green"}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          onClick={() => navigate('/approval')}
        />

        <StatCard
          title="進捗率"
          value={`${ticketStats.progressPercentage.toFixed(1)}%`}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
      </div>

      {/* アクションカード */}
      <div className="space-y-4">
        <ActionCard
          title="チケット配布入力"
          description="新しいチケット配布を記録します"
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          }
          onClick={() => navigate('/distribute')}
        />

        {approvalStats.pendingCount > 0 && (
          <ActionCard
            title="承認待ち配布"
            description={`${approvalStats.pendingCount}件の配布申請が承認待ちです`}
            color="yellow"
            badge={approvalStats.pendingCount}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            onClick={() => navigate('/approval')}
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ActionCard
            title="配布履歴"
            description="過去の配布記録を確認"
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
            onClick={() => navigate('/history')}
          />

          <ActionCard
            title="配布者管理"
            description="配布者の登録・編集"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            }
            onClick={() => navigate('/distributors')}
          />
        </div>
      </div>

      {/* 配布者別統計（スマホでは非表示） */}
      {distributorStats.length > 0 && (
        <Card className="hidden md:block">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">トップ配布者</h2>
          <div className="space-y-3">
            {distributorStats
              .sort((a, b) => b.total_distributed - a.total_distributed)
              .slice(0, 5)
              .map((distributor, index) => (
                <div 
                  key={distributor.id} 
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{distributor.name}</div>
                      <div className="text-xs text-gray-500">{distributor.distribution_count}件</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600 text-sm">{distributor.total_distributed}枚</div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
}