import React from 'react';
import { HistoryList } from '../components/History/HistoryList';
import { useDistributions } from '../hooks/useDistributions';

export function HistoryPage() {
  const { distributions, loading } = useDistributions();

  return <HistoryList distributions={distributions} loading={loading} />;
}