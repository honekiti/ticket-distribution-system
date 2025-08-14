// 承認ステータスを管理するLocalStorageベースのサービス
// データベースに承認カラムが追加されるまでの一時的な解決策

export interface ApprovalRecord {
  distributionId: number;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: string;
}

const STORAGE_KEY = 'distribution_approval_status';

class ApprovalStorage {
  private getStorage(): ApprovalRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveStorage(records: ApprovalRecord[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error('承認ステータスの保存に失敗しました:', error);
    }
  }

  setApprovalStatus(distributionId: number, status: 'pending' | 'approved' | 'rejected', approvedBy?: string): void {
    const records = this.getStorage();
    const existingIndex = records.findIndex(r => r.distributionId === distributionId);
    
    const record: ApprovalRecord = {
      distributionId,
      status,
      approvedBy,
      approvedAt: status !== 'pending' ? new Date().toISOString() : undefined
    };

    if (existingIndex >= 0) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }

    this.saveStorage(records);
  }

  getApprovalStatus(distributionId: number): ApprovalRecord | null {
    const records = this.getStorage();
    return records.find(r => r.distributionId === distributionId) || null;
  }

  // 新規配布記録をpendingステータスで登録
  addPendingDistribution(distributionId: number): void {
    this.setApprovalStatus(distributionId, 'pending');
  }

  // すべての承認ステータスを取得
  getAllApprovalStatuses(): ApprovalRecord[] {
    return this.getStorage();
  }

  // デバッグ用: すべてのデータをクリア
  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export const approvalStorage = new ApprovalStorage();