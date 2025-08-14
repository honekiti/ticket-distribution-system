import React from 'react';
import { OverallStats } from '../../types';

interface DashboardStatsProps {
  stats: OverallStats | null;
  loading: boolean;
}

export function DashboardStats({ stats, loading }: DashboardStatsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white p-4 sm:p-6 rounded-2xl shadow-card animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                <div className="h-6 sm:h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="w-10 h-10 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center text-gray-500 mb-6 sm:mb-8 py-8">
        <div className="w-16 h-16 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467.881-6.077 2.33M15 17H9v-2.5A3.5 3.5 0 0112.5 11h-1A3.5 3.5 0 008 14.5V17z" />
          </svg>
        </div>
        <p className="text-sm sm:text-base">統計データを読み込めませんでした</p>
      </div>
    );
  }

  const progressPercentage = (stats.distributed_tickets / stats.total_tickets) * 100;

  const statCards = [
    {
      title: '配布済み',
      value: `${stats.distributed_tickets}枚`,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50',
      borderColor: 'border-primary-200',
      icon: (
        <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: '残り枚数',
      value: `${stats.remaining_tickets}枚`,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      icon: (
        <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      title: '進捗率',
      value: `${stats.distribution_percentage}%`,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      icon: (
        <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: '総売上',
      value: `¥${stats.total_revenue.toLocaleString()}`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="mb-6 sm:mb-8 animate-slide-up">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className={`${card.bgColor} border ${card.borderColor} p-4 sm:p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:scale-105`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-2">{card.title}</p>
                <p className={`text-xl sm:text-2xl lg:text-3xl font-bold ${card.color}`}>{card.value}</p>
              </div>
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6">
          <h3 className="text-lg sm:text-xl font-display font-bold text-gray-900 mb-2 sm:mb-0">配布進捗</h3>
          <div className="flex items-center space-x-2">
            <span className="text-2xl sm:text-3xl font-bold text-primary-600">
              {stats.distributed_tickets}
            </span>
            <span className="text-gray-400">/</span>
            <span className="text-2xl sm:text-3xl font-bold text-gray-800">
              {stats.total_tickets}
            </span>
            <span className="text-sm text-gray-600">枚</span>
          </div>
        </div>
        
        <div className="w-full bg-gray-100 rounded-full h-4 sm:h-6 mb-3 sm:mb-4">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 sm:h-6 rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between items-center text-sm sm:text-base">
          <p className="text-gray-600">
            全体の<span className="font-semibold text-gray-900">{stats.distribution_percentage}%</span>が配布済み
          </p>
          <p className="text-primary-600 font-semibold">
            {stats.remaining_tickets}枚残り
          </p>
        </div>
      </div>
    </div>
  );
}