export interface CertificationRequest {
  id: string;
  botName: string;
  type: string;
  owner: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'in-progress';
  description?: string;
}

export interface RequestsState {
  requests: CertificationRequest[];
  loading: boolean;
  error: string | null;
  totalCount: number;
}