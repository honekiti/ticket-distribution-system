import React, { useState } from 'react';
import { Distribution } from '../../types';

interface HistoryListProps {
  distributions: Distribution[];
  loading: boolean;
}

export function HistoryList({ distributions, loading }: HistoryListProps) {
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterDistributor, setFilterDistributor] = useState<string>('');
  const [filterApprovalStatus, setFilterApprovalStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [groupByDistributor, setGroupByDistributor] = useState(false);

  const categories = ['招待', 'プレス', 'スタッフ', '協賛企業', 'その他'];
  const distributors = Array.from(new Set(distributions.map(d => d.distributor?.name).filter(Boolean))) as string[];

  const filteredDistributions = distributions.filter((distribution) => {
    const matchesCategory = !filterCategory || distribution.category === filterCategory;
    const matchesDistributor = !filterDistributor || distribution.distributor?.name === filterDistributor;
    const matchesApprovalStatus = !filterApprovalStatus || distribution.approval_status === filterApprovalStatus;
    const matchesSearch = !searchTerm || 
      distribution.recipient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      distribution.distributor?.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesDistributor && matchesApprovalStatus && matchesSearch;
  });

  // 配布者ごとにグループ化
  const groupedDistributions = groupByDistributor 
    ? distributors.reduce((acc, distributorName) => {
        const distributorData = filteredDistributions.filter(d => d.distributor?.name === distributorName);
        if (distributorData.length > 0) {
          acc[distributorName] = distributorData;
        }
        return acc;
      }, {} as Record<string, Distribution[]>)
    : { '全ての配布': filteredDistributions };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">配布履歴</h1>
      
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="配布先名または配布者名で検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="sm:w-36">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">全カテゴリ</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:w-36">
            <select
              value={filterApprovalStatus}
              onChange={(e) => setFilterApprovalStatus(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">全ステータス</option>
              <option value="approved">承認済み</option>
              <option value="pending">承認待ち</option>
              <option value="rejected">却下</option>
            </select>
          </div>
          <div className="sm:w-36">
            <select
              value={filterDistributor}
              onChange={(e) => setFilterDistributor(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">全配布者</option>
              {distributors.map((distributor) => (
                <option key={distributor} value={distributor}>
                  {distributor}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={groupByDistributor}
              onChange={(e) => setGroupByDistributor(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            />
            <span className="ml-2 text-sm text-gray-700">配布者ごとに表示</span>
          </label>
        </div>
      </div>

      {filteredDistributions.length === 0 ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-md p-8 text-center text-gray-500">
          {distributions.length === 0 ? '配布記録がありません' : '検索条件に一致する記録がありません'}
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedDistributions).map(([groupName, groupDistributions]) => (
            <div key={groupName} className="bg-white shadow overflow-hidden sm:rounded-md">
              {groupByDistributor && (
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center justify-between">
                    <span>配布者: {groupName}</span>
                    <div className="text-sm text-gray-600">
                      合計 {groupDistributions.reduce((sum, d) => sum + d.quantity, 0)}枚 
                      (¥{groupDistributions.reduce((sum, d) => sum + d.total_amount, 0).toLocaleString()})
                    </div>
                  </h3>
                </div>
              )}
              <ul className="divide-y divide-gray-200">
                {groupDistributions.map((distribution) => (
                  <li key={distribution.id} className="p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900">
                              {distribution.recipient_name}
                            </h3>
                            {!groupByDistributor && (
                              <p className="text-sm text-gray-600">
                                配布者: {distribution.distributor?.name || '不明'}
                              </p>
                            )}
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                distribution.category === '招待' ? 'bg-blue-100 text-blue-800' :
                                distribution.category === 'プレス' ? 'bg-green-100 text-green-800' :
                                distribution.category === 'スタッフ' ? 'bg-purple-100 text-purple-800' :
                                distribution.category === '協賛企業' ? 'bg-orange-100 text-orange-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {distribution.category}
                              </span>
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                distribution.approval_status === 'approved' ? 'bg-green-100 text-green-800' :
                                distribution.approval_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {distribution.approval_status === 'approved' ? '承認済み' :
                                 distribution.approval_status === 'pending' ? '承認待ち' : '却下'}
                              </span>
                              <span className="text-sm text-gray-500">
                                {new Date(distribution.distributed_at).toLocaleDateString('ja-JP')}
                              </span>
                            </div>
                            {distribution.reason && (
                              <p className="text-sm text-gray-600 mt-1">
                                理由: {distribution.reason}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-blue-600">
                              {distribution.quantity}枚
                            </div>
                            <div className="text-sm text-gray-600">
                              ¥{distribution.total_amount.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {filteredDistributions.length > 0 && (
        <div className="mt-6 text-center text-sm text-gray-500">
          {filteredDistributions.length}件の記録を表示中
          {distributions.length !== filteredDistributions.length && 
            ` (全${distributions.length}件中)`
          }
        </div>
      )}
    </div>
  );
}