import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useTicketStats, useApprovalStats } from '../../hooks/useDistributions';

interface TopBarProps {
  title?: string;
  showStats?: boolean;
}

export function TopBar({ title, showStats = true }: TopBarProps) {
  const location = useLocation();
  const { distributedCount, remainingCount, progressPercentage } = useTicketStats();
  const { pendingCount } = useApprovalStats();

  const navItems = [
    { path: '/', label: 'ホーム', icon: '🏠' },
    { path: '/distribute', label: '配布', icon: '➕' },
    { path: '/approval', label: '承認', icon: '⏰', badge: pendingCount },
    { path: '/history', label: '履歴', icon: '📄' },
    { path: '/distributors', label: '管理', icon: '👥' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                {title || 'チケット配布システム'}
              </h1>
            </div>
            
            {/* デスクトップナビゲーション */}
            <nav className="hidden lg:flex space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* タブレット用ナビゲーション */}
            <nav className="hidden md:flex lg:hidden space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative p-2 rounded-lg transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  title={item.label}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>
          
          {showStats && (
            <div className="flex items-center space-x-3">
              {/* デスクトップ用統計表示 */}
              <div className="hidden lg:flex items-center space-x-4">
                <div className="text-sm">
                  <span className="text-gray-500">配布済み</span>
                  <span className="ml-1 font-semibold text-blue-600">{distributedCount}枚</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">残り</span>
                  <span className="ml-1 font-semibold text-orange-600">{remainingCount}枚</span>
                </div>
                <div className="w-24">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>進捗</span>
                    <span>{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* モバイル・タブレット用簡略表示 */}
              <div className="flex lg:hidden items-center space-x-2">
                <div className="text-sm font-medium text-blue-600">
                  {distributedCount}/{distributedCount + remainingCount}
                </div>
                <div className="w-16">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}