export interface LeadData {
  leadId: string;
  ownerId: string;
  accountId: string;
  contactId: string;
}

export interface LeadWithStatus extends LeadData {
  id: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  message?: string;
  response?: string;
}

export interface SalesforceConfig {
  url: string;
  bearerToken: string;
}

export type SendMode = 'one-by-one' | 'batch' | 'all';
