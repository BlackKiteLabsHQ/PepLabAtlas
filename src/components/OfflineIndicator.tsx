import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="no-print fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-50 dark:bg-[#151C2C] border border-amber-300 dark:border-amber-500/50 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-300 shadow-sm dark:shadow-none"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
      <span>Offline Mode — Cached reference library active</span>
    </div>
  );
};
