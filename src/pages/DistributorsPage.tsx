import React from 'react';
import { DistributorList } from '../components/Distributors/DistributorList';
import { useDistributors } from '../hooks/useDistributors';

export function DistributorsPage() {
  const { distributors, loading, addDistributor, updateDistributor, deleteDistributor } = useDistributors();

  return (
    <DistributorList
      distributors={distributors}
      loading={loading}
      onAdd={addDistributor}
      onUpdate={updateDistributor}
      onDelete={deleteDistributor}
    />
  );
}