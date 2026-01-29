import { Upload } from 'lucide-react';
import * as XLSX from 'xlsx';
import type { LeadData, LeadWithStatus } from '../types';

interface ExcelUploaderProps {
  onDataLoaded: (leads: LeadWithStatus[]) => void;
}

export function ExcelUploader({ onDataLoaded }: ExcelUploaderProps) {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<LeadData>(worksheet);

        const leadsWithStatus: LeadWithStatus[] = jsonData.map((lead, index) => ({
          id: `${index}-${Date.now()}`,
          leadId: lead.leadId,
          ownerId: lead.ownerId,
          accountId: lead.accountId,
          contactId: lead.contactId,
          status: 'pending',
        }));

        onDataLoaded(leadsWithStatus);
      } catch (error) {
        alert('Error reading file. Please check the format.');
        console.error(error);
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Upload Excel File</h2>
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Upload className="w-10 h-10 text-gray-400 mb-2" />
          <p className="text-sm text-gray-600">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Excel file with columns: leadId, ownerId, accountId, contactId
          </p>
        </div>
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>
    </div>
  );
}
