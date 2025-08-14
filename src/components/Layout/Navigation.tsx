import React from 'react';
import { TopBar } from './TopBar';
import { BottomNavigation } from './BottomNavigation';

interface NavigationProps {
  title?: string;
  showStats?: boolean;
}

export function Navigation({ title, showStats }: NavigationProps) {
  return (
    <>
      <TopBar title={title} showStats={showStats} />
      <BottomNavigation />
    </>
  );
}