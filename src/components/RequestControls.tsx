import { Play, Pause, Send, RefreshCw } from 'lucide-react';
import type { SendMode } from '../types';

interface RequestControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  hasLeads: boolean;
  hasConfig: boolean;
  onStart: (mode: SendMode) => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
}

export function RequestControls({
  isRunning,
  isPaused,
  hasLeads,
  hasConfig,
  onStart,
  onPause,
  onResume,
  onReset,
}: RequestControlsProps) {
  const isDisabled = !hasLeads || !hasConfig || (isRunning && !isPaused);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Send Controls</h2>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            onClick={() => onStart('one-by-one')}
            disabled={isDisabled}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
            Send One by One
          </button>

          <button
            onClick={() => onStart('batch')}
            disabled={isDisabled}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
            Send in Batch
          </button>

          <button
            onClick={() => onStart('all')}
            disabled={isDisabled}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
            Send All at Once
          </button>
        </div>

        <div className="flex gap-3">
          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              <Pause className="w-5 h-5" />
              Pause
            </button>
          )}

          {isPaused && (
            <button
              onClick={onResume}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Play className="w-5 h-5" />
              Resume
            </button>
          )}

          {(isRunning || isPaused) && (
            <button
              onClick={onReset}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              Reset
            </button>
          )}
        </div>

        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>One by One:</strong> Sends requests sequentially with a delay between each</p>
          <p><strong>Batch:</strong> Sends in groups of 5 with delays between batches</p>
          <p><strong>All at Once:</strong> Sends all requests simultaneously</p>
        </div>
      </div>
    </div>
  );
}
