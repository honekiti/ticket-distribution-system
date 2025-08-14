import React, { useState } from 'react';
import { Distributor, DistributionFormData } from '../../types';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';

interface DistributionFormComponentProps {
  distributors: Distributor[];
  onSubmit: (data: DistributionFormData) => Promise<any>;
}

export function DistributionForm({ distributors, onSubmit }: DistributionFormComponentProps) {
  const [formData, setFormData] = useState<DistributionFormData>({
    distributor_id: 0,
    recipient_name: '',
    quantity: 1,
    category: '招待',
    reason: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.distributor_id) {
      setError('配布者を選択してください');
      return;
    }

    if (!formData.recipient_name.trim()) {
      setError('配布先氏名を入力してください');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await onSubmit(formData);
      setSuccess(true);
      setFormData({
        distributor_id: formData.distributor_id,
        recipient_name: '',
        quantity: 1,
        category: '招待',
        reason: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = formData.quantity * 8500;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="distributor_id" className="block text-sm font-medium text-gray-700">
              配布者 <span className="text-red-500">*</span>
            </label>
            <select
              id="distributor_id"
              value={formData.distributor_id}
              onChange={(e) => setFormData({ ...formData, distributor_id: Number(e.target.value) })}
              className="block w-full h-12 px-4 py-3 text-base border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required
            >
              <option value={0}>配布者を選択してください</option>
              {distributors.map((distributor) => (
                <option key={distributor.id} value={distributor.id}>
                  {distributor.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="recipient_name" className="block text-sm font-medium text-gray-700">
              配布先氏名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="recipient_name"
              value={formData.recipient_name}
              onChange={(e) => setFormData({ ...formData, recipient_name: e.target.value })}
              className="block w-full h-12 px-4 py-3 text-base border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              placeholder="配布先の氏名を入力"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
                枚数 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="quantity"
                min="1"
                max="4"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                className="block w-full h-12 px-4 py-3 text-base border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                カテゴリ <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="block w-full h-12 px-4 py-3 text-base border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              >
                <option value="招待">招待</option>
                <option value="プレス">プレス</option>
                <option value="スタッフ">スタッフ</option>
                <option value="協賛企業">協賛企業</option>
                <option value="その他">その他</option>
              </select>
            </div>
          </div>


          <div className="space-y-2">
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
              配布理由 (任意)
            </label>
            <textarea
              id="reason"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              rows={3}
              className="block w-full px-4 py-3 text-base border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
              placeholder="配布理由があれば入力してください"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">合計金額</span>
              <div className="text-right">
                <div className="text-sm text-gray-600">{formData.quantity}枚 × ¥8,500</div>
                <div className="text-xl font-bold text-blue-600">¥{totalAmount.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="text-red-800 font-medium">エラーが発生しました</h3>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="text-green-800 font-medium">登録完了</h3>
                  <p className="text-green-700 text-sm mt-1">配布記録を追加しました！</p>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={loading}
            loading={loading}
          >
            {loading ? '登録中...' : '配布記録を追加'}
          </Button>
        </form>
      </Card>
    </div>
  );
}