export interface Distributor {
  id: number;
  name: string;
  email?: string;
  max_distribution_limit: number;
  created_at: string;
  updated_at: string;
}

export interface Distribution {
  id: number;
  distributor_id: number;
  recipient_name: string;
  quantity: number;
  category: '招待' | 'プレス' | 'スタッフ' | '協賛企業' | 'その他';
  reason?: string;
  unit_price: number;
  total_amount: number;
  distributed_at: string;
  created_at: string;
  updated_at: string;
  approval_status: 'pending' | 'approved' | 'rejected';
  approved_by?: string;
  approved_at?: string;
  distributor?: Distributor;
}

export interface Settings {
  id: number;
  total_tickets: number;
  unit_price: number;
  max_per_person: number;
  max_per_distributor: number;
  created_at: string;
  updated_at: string;
}

export interface DistributionStats {
  id: number;
  name: string;
  email?: string;
  total_distributed: number;
  total_amount: number;
  distribution_count: number;
}

export interface OverallStats {
  total_tickets: number;
  distributed_tickets: number;
  remaining_tickets: number;
  distribution_percentage: number;
  total_revenue: number;
}

export interface DistributionFormData {
  distributor_id: number;
  recipient_name: string;
  quantity: number;
  category: '招待' | 'プレス' | 'スタッフ' | '協賛企業' | 'その他';
  reason?: string;
}