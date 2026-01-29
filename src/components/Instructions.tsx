import { useState } from 'react';
import { ChevronDown, ChevronUp, Info, FileSpreadsheet, AlertCircle } from 'lucide-react';

export function Instructions() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">
            How to Use This Application
          </h2>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-600" />
        )}
      </button>

      {isOpen && (
        <div className="px-6 pb-6 space-y-6 border-t border-gray-200">
          <div className="mt-6">
            <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-green-600" />
              Excel File Format
            </h3>
            <p className="text-gray-700 mb-3">
              The Excel file must contain exactly 4 columns with the following headers:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-2 px-3 font-semibold text-gray-700">Column Name</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700">Description</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3 font-mono text-blue-600">leadId</td>
                    <td className="py-2 px-3 text-gray-700">Salesforce Lead ID to convert</td>
                    <td className="py-2 px-3 font-mono text-xs">00QHZ00000RByJ52AL</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3 font-mono text-blue-600">ownerId</td>
                    <td className="py-2 px-3 text-gray-700">ID of the owner after conversion</td>
                    <td className="py-2 px-3 font-mono text-xs">005HZ00000GTQxBYAX</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 px-3 font-mono text-blue-600">accountId</td>
                    <td className="py-2 px-3 text-gray-700">Existing Account ID to link</td>
                    <td className="py-2 px-3 font-mono text-xs">001HZ00000ecBMMYA2</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-mono text-blue-600">contactId</td>
                    <td className="py-2 px-3 text-gray-700">Existing Contact ID to link</td>
                    <td className="py-2 px-3 font-mono text-xs">003HZ00000hVFd8YAG</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-md font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Important Notes
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Column names must be exact:</strong> leadId, ownerId, accountId, contactId (case-sensitive)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Valid Salesforce IDs:</strong> All IDs must be valid Salesforce 15 or 18-character IDs
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>No Opportunity Creation:</strong> The conversion is set to NOT create opportunities (doNotCreateOpportunity: true)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Converted Status:</strong> Leads will be marked with status "Convertido" after successful conversion
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-md font-semibold text-gray-800 mb-3">Usage Steps</h3>
            <ol className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Configure your Salesforce SOAP URL and Bearer Token</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Upload your Excel file with the required columns</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Choose a send mode: One by One (sequential), Batch (groups of 5), or All at Once</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">4.</span>
                <span>Monitor the progress in the table below</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">5.</span>
                <span>Use Pause/Resume to control the process, or Reset to start over</span>
              </li>
            </ol>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Example Excel Structure</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border border-blue-300 bg-white">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="border border-blue-300 px-2 py-1 font-mono">leadId</th>
                    <th className="border border-blue-300 px-2 py-1 font-mono">ownerId</th>
                    <th className="border border-blue-300 px-2 py-1 font-mono">accountId</th>
                    <th className="border border-blue-300 px-2 py-1 font-mono">contactId</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-blue-300 px-2 py-1 font-mono">00QHZ00000RByJ52AL</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">005HZ00000GTQxBYAX</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">001HZ00000ecBMMYA2</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">003HZ00000hVFd8YAG</td>
                  </tr>
                  <tr>
                    <td className="border border-blue-300 px-2 py-1 font-mono">00QHZ00000RByJ53BM</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">005HZ00000GTQxBYAX</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">001HZ00000ecBMMYA3</td>
                    <td className="border border-blue-300 px-2 py-1 font-mono">003HZ00000hVFd8YAH</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
