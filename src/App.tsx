import { useState, useRef } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { ConfigForm } from './components/ConfigForm';
import { ExcelUploader } from './components/ExcelUploader';
import { LeadsTable } from './components/LeadsTable';
import { RequestControls } from './components/RequestControls';
import { Instructions } from './components/Instructions';
import { sendLeadConversion } from './utils/soapBuilder';
import type { SalesforceConfig, LeadWithStatus, SendMode } from './types';

function App() {
  const [config, setConfig] = useState<SalesforceConfig>({
    url: '',
    bearerToken: '',
  });

  const [leads, setLeads] = useState<LeadWithStatus[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const pausedRef = useRef(false);
  const runningRef = useRef(false);

  const updateLeadStatus = (
    leadId: string,
    status: LeadWithStatus['status'],
    message?: string,
    response?: string
  ) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === leadId ? { ...lead, status, message, response } : lead
      )
    );
  };

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const waitWhilePaused = async () => {
    while (pausedRef.current) {
      await sleep(100);
    }
  };

  const processLead = async (lead: LeadWithStatus) => {
    await waitWhilePaused();

    if (!runningRef.current) return;

    updateLeadStatus(lead.id, 'processing');

    const result = await sendLeadConversion(config.url, config.bearerToken, {
      leadId: lead.leadId,
      ownerId: lead.ownerId,
      accountId: lead.accountId,
      contactId: lead.contactId,
    });

    updateLeadStatus(
      lead.id,
      result.success ? 'success' : 'error',
      result.message,
      result.response
    );
  };

  const processLeadsOneByOne = async (leadsToProcess: LeadWithStatus[]) => {
    for (const lead of leadsToProcess) {
      if (!runningRef.current) break;
      await processLead(lead);
      await sleep(500);
    }
  };

  const processLeadsInBatch = async (leadsToProcess: LeadWithStatus[]) => {
    const batchSize = 5;
    for (let i = 0; i < leadsToProcess.length; i += batchSize) {
      if (!runningRef.current) break;

      const batch = leadsToProcess.slice(i, i + batchSize);
      await Promise.all(batch.map((lead) => processLead(lead)));

      if (i + batchSize < leadsToProcess.length) {
        await sleep(1000);
      }
    }
  };

  const processAllLeads = async (leadsToProcess: LeadWithStatus[]) => {
    await Promise.all(leadsToProcess.map((lead) => processLead(lead)));
  };

  const handleStart = async (mode: SendMode) => {
    if (!config.url || !config.bearerToken) {
      alert('Please configure Salesforce URL and Bearer Token');
      return;
    }

    const leadsToProcess = leads.filter(
      (lead) => lead.status === 'pending' || lead.status === 'error'
    );

    if (leadsToProcess.length === 0) {
      alert('No pending or failed leads to process');
      return;
    }

    setIsRunning(true);
    setIsPaused(false);
    runningRef.current = true;
    pausedRef.current = false;

    try {
      switch (mode) {
        case 'one-by-one':
          await processLeadsOneByOne(leadsToProcess);
          break;
        case 'batch':
          await processLeadsInBatch(leadsToProcess);
          break;
        case 'all':
          await processAllLeads(leadsToProcess);
          break;
      }
    } finally {
      setIsRunning(false);
      setIsPaused(false);
      runningRef.current = false;
      pausedRef.current = false;
    }
  };

  const handlePause = () => {
    setIsPaused(true);
    pausedRef.current = true;
  };

  const handleResume = () => {
    setIsPaused(false);
    pausedRef.current = false;
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    runningRef.current = false;
    pausedRef.current = false;

    setLeads((prevLeads) =>
      prevLeads.map((lead) => ({
        ...lead,
        status: 'pending',
        message: undefined,
        response: undefined,
      }))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <FileSpreadsheet className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              Salesforce Lead Converter
            </h1>
          </div>
          <p className="text-gray-600">
            Convert leads using SOAP API with batch processing capabilities
          </p>
        </div>

        <div className="space-y-6">
          <Instructions />

          <ConfigForm config={config} onConfigChange={setConfig} />

          <ExcelUploader onDataLoaded={setLeads} />

          <RequestControls
            isRunning={isRunning}
            isPaused={isPaused}
            hasLeads={leads.length > 0}
            hasConfig={!!config.url && !!config.bearerToken}
            onStart={handleStart}
            onPause={handlePause}
            onResume={handleResume}
            onReset={handleReset}
          />

          <LeadsTable leads={leads} />
        </div>
      </div>
    </div>
  );
}

export default App;
