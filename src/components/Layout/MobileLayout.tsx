import React from 'react';
import { Navigation } from './Navigation';

interface MobileLayoutProps {
  children: React.ReactNode;
  title?: string;
  showStats?: boolean;
}

export function MobileLayout({ children, title, showStats = true }: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation title={title} showStats={showStats} />
      
      {/* メインコンテンツ */}
      <main className="pb-20 md:pb-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}