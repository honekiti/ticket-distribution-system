import React from 'react';
import { useDistributions, useDistributionApproval } from '../hooks/useDistributions';
import { ApprovalList } from '../components/Approval/ApprovalList';

export function ApprovalPage() {
  const { distributions, loading, error } = useDistributions();
  const { approveDistribution, rejectDistribution } = useDistributionApproval();

  const handleApprove = async (id: number) => {
    try {
      await approveDistribution(id, '管理者');
    } catch (error) {
      console.error('承認エラー:', error);
    }
  };

  const handleReject = async (id: number) => {
    try {
      await rejectDistribution(id, '管理者');
    } catch (error) {
      console.error('却下エラー:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-2">配布申請の承認</h1>
        <p className="text-gray-600 text-sm sm:text-base">配布申請を確認して承認または却下してください</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl mb-6">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-red-800 font-semibold">エラーが発生しました</h3>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      <ApprovalList
        distributions={distributions}
        onApprove={handleApprove}
        onReject={handleReject}
        loading={loading}
      />
    </div>
  );
}