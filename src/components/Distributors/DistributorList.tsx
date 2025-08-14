import React, { useState } from 'react';
import { Distributor } from '../../types';
import { DistributorForm } from './DistributorForm';

interface DistributorListProps {
  distributors: Distributor[];
  loading: boolean;
  onAdd: (name: string, email?: string) => Promise<any>;
  onUpdate: (id: number, updates: Partial<Distributor>) => Promise<any>;
  onDelete: (id: number) => Promise<void>;
}

export function DistributorList({
  distributors,
  loading,
  onAdd,
  onUpdate,
  onDelete,
}: DistributorListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingDistributor, setEditingDistributor] = useState<Distributor | null>(null);

  const handleAdd = async (name: string, email?: string) => {
    await onAdd(name, email);
    setShowForm(false);
  };

  const handleUpdate = async (name: string, email?: string) => {
    if (editingDistributor) {
      await onUpdate(editingDistributor.id, { name, email });
      setEditingDistributor(null);
    }
  };

  const handleDelete = async (distributor: Distributor) => {
    if (window.confirm(`「${distributor.name}」を削除しますか？`)) {
      await onDelete(distributor.id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">配布者管理</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          新規追加
        </button>
      </div>

      {(showForm || editingDistributor) && (
        <div className="mb-6 p-4 border border-gray-200 rounded-md bg-gray-50">
          <h2 className="text-lg font-medium mb-4">
            {editingDistributor ? '配布者編集' : '新規配布者追加'}
          </h2>
          <DistributorForm
            initialValues={editingDistributor ? {
              name: editingDistributor.name,
              email: editingDistributor.email || ''
            } : undefined}
            onSubmit={editingDistributor ? handleUpdate : handleAdd}
            onCancel={() => {
              setShowForm(false);
              setEditingDistributor(null);
            }}
            isEditing={!!editingDistributor}
          />
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {distributors.length === 0 ? (
            <li className="p-4 text-center text-gray-500">
              配布者が登録されていません
            </li>
          ) : (
            distributors.map((distributor) => (
              <li key={distributor.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {distributor.name}
                    </div>
                    {distributor.email && (
                      <div className="text-sm text-gray-500">
                        {distributor.email}
                      </div>
                    )}
                    <div className="text-xs text-gray-400">
                      最大配布数: {distributor.max_distribution_limit}枚
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingDistributor(distributor)}
                      className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                      編集
                    </button>
                    <button
                      onClick={() => handleDelete(distributor)}
                      className="text-red-600 hover:text-red-900 text-sm font-medium"
                    >
                      削除
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}