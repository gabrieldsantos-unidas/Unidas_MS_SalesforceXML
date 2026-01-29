import { CheckCircle, XCircle, Clock, Loader2, Eye } from 'lucide-react';
import { useState } from 'react';
import type { LeadWithStatus } from '../types';

interface LeadsTableProps {
  leads: LeadWithStatus[];
}

export function LeadsTable({ leads }: LeadsTableProps) {
  const [selectedLead, setSelectedLead] = useState<LeadWithStatus | null>(null);

  const getStatusIcon = (status: LeadWithStatus['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-gray-400" />;
      case 'processing':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusText = (status: LeadWithStatus['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'processing':
        return 'Processing';
      case 'success':
        return 'Success';
      case 'error':
        return 'Error';
    }
  };

  const getStatusColor = (status: LeadWithStatus['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-700';
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'error':
        return 'bg-red-100 text-red-700';
    }
  };

  const successCount = leads.filter(l => l.status === 'success').length;
  const errorCount = leads.filter(l => l.status === 'error').length;
  const processingCount = leads.filter(l => l.status === 'processing').length;

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Leads Status</h2>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">
              Total: <strong>{leads.length}</strong>
            </span>
            <span className="text-green-600">
              Success: <strong>{successCount}</strong>
            </span>
            <span className="text-red-600">
              Error: <strong>{errorCount}</strong>
            </span>
            {processingCount > 0 && (
              <span className="text-blue-600">
                Processing: <strong>{processingCount}</strong>
              </span>
            )}
          </div>
        </div>

        {leads.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No leads loaded. Please upload an Excel file.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Lead ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Owner ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Account ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Contact ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900 font-mono">{lead.leadId}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-mono">{lead.ownerId}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-mono">{lead.accountId}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-mono">{lead.contactId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(lead.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                          {getStatusText(lead.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {(lead.message || lead.response) && (
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        >
                          <Eye className="w-4 h-4" />
                          Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-auto m-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Lead Details</h3>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="font-medium text-gray-700">Lead ID:</span>
                  <span className="ml-2 text-gray-900 font-mono">{selectedLead.leadId}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedLead.status)}`}>
                    {getStatusText(selectedLead.status)}
                  </span>
                </div>
                {selectedLead.message && (
                  <div>
                    <span className="font-medium text-gray-700">Message:</span>
                    <p className="mt-1 text-gray-900 bg-gray-50 p-3 rounded">{selectedLead.message}</p>
                  </div>
                )}
                {selectedLead.response && (
                  <div>
                    <span className="font-medium text-gray-700">Response:</span>
                    <pre className="mt-1 text-xs text-gray-900 bg-gray-50 p-3 rounded overflow-auto max-h-96">
                      {selectedLead.response}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
