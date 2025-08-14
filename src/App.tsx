import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MobileLayout } from './components/Layout/MobileLayout';
import { DashboardPage } from './pages/DashboardPage';
import { DistributePage } from './pages/DistributePage';
import { HistoryPage } from './pages/HistoryPage';
import { DistributorsPage } from './pages/DistributorsPage';
import { ApprovalPage } from './pages/ApprovalPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <MobileLayout title="ダッシュボード">
            <DashboardPage />
          </MobileLayout>
        } />
        <Route path="/distribute" element={
          <MobileLayout title="配布入力" showStats={false}>
            <DistributePage />
          </MobileLayout>
        } />
        <Route path="/approval" element={
          <MobileLayout title="承認管理" showStats={false}>
            <ApprovalPage />
          </MobileLayout>
        } />
        <Route path="/history" element={
          <MobileLayout title="配布履歴">
            <HistoryPage />
          </MobileLayout>
        } />
        <Route path="/distributors" element={
          <MobileLayout title="配布者管理" showStats={false}>
            <DistributorsPage />
          </MobileLayout>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
