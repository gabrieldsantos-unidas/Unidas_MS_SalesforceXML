import { Settings } from 'lucide-react';
import type { SalesforceConfig } from '../types';

interface ConfigFormProps {
  config: SalesforceConfig;
  onConfigChange: (config: SalesforceConfig) => void;
}

export function ConfigForm({ config, onConfigChange }: ConfigFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="w-5 h-5 text-gray-700" />
        <h2 className="text-xl font-semibold text-gray-800">Salesforce Configuration</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
            Salesforce SOAP URL
          </label>
          <input
            id="url"
            type="text"
            value={config.url}
            onChange={(e) => onConfigChange({ ...config, url: e.target.value })}
            placeholder="https://your-instance.salesforce.com/services/Soap/u/62.0"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-1">
            Bearer Token
          </label>
          <input
            id="token"
            type="password"
            value={config.bearerToken}
            onChange={(e) => onConfigChange({ ...config, bearerToken: e.target.value })}
            placeholder="Your Salesforce Bearer Token"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
}
