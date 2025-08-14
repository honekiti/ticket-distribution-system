import React from 'react';
import { Distribution } from '../../types';

interface ApprovalListProps {
  distributions: Distribution[];
  onApprove: (id: number) => Promise<void>;
  onReject: (id: number) => Promise<void>;
  loading?: boolean;
}

export function ApprovalList({ distributions, onApprove, onReject, loading = false }: ApprovalListProps) {
  const pendingDistributions = distributions.filter(d => (d.approval_status || 'pending') === 'pending');

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (pendingDistributions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">承認待ちの記録はありません</h3>
        <p className="text-gray-600">すべての配布記録が処理済みです</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div>
            <h3 className="text-yellow-800 font-semibold">承認が必要な記録</h3>
            <p className="text-yellow-700 text-sm mt-1">{pendingDistributions.length}件の配布記録が承認待ちです</p>
          </div>
        </div>
      </div>

      {pendingDistributions.map((distribution) => (
        <div key={distribution.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wide">配布者</label>
                    <p className="font-semibold text-gray-900">{distribution.distributor?.name || '不明'}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wide">配布先</label>
                    <p className="font-semibold text-gray-900">{distribution.recipient_name}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wide">枚数・金額</label>
                    <p className="font-semibold text-gray-900">
                      {distribution.quantity}枚 / ¥{distribution.total_amount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase tracking-wide">カテゴリ</label>
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                      {distribution.category}
                    </span>
                  </div>
                </div>
                {distribution.reason && (
                  <div className="mt-3">
                    <label className="text-xs text-gray-500 uppercase tracking-wide">理由</label>
                    <p className="text-gray-700 text-sm">{distribution.reason}</p>
                  </div>
                )}
                <div className="mt-3">
                  <label className="text-xs text-gray-500 uppercase tracking-wide">申請日時</label>
                  <p className="text-gray-700 text-sm">
                    {new Date(distribution.created_at).toLocaleString('ja-JP')}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 lg:ml-6">
                <button
                  onClick={() => onApprove(distribution.id)}
                  className="flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  承認
                </button>
                <button
                  onClick={() => onReject(distribution.id)}
                  className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  却下
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}