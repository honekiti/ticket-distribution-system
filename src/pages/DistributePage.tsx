import React from 'react';
import { DistributionForm } from '../components/Distribution/DistributionForm';
import { useDistributors } from '../hooks/useDistributors';
import { useDistributions } from '../hooks/useDistributions';

export function DistributePage() {
  const { distributors, loading: distributorsLoading } = useDistributors();
  const { addDistribution } = useDistributions();

  if (distributorsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">読み込み中...</div>
      </div>
    );
  }

  return <DistributionForm distributors={distributors} onSubmit={addDistribution} />;
}