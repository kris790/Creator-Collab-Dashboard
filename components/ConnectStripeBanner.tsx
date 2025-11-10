import React from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface ConnectStripeBannerProps {
  onConnect: () => void;
}

const AlertTriangleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
)

export const ConnectStripeBanner: React.FC<ConnectStripeBannerProps> = ({ onConnect }) => {
  return (
    <Card className="bg-yellow-500/10 border-yellow-500/30 animate-fadeIn">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-shrink-0">
          <AlertTriangleIcon className="h-6 w-6 text-warning" />
        </div>
        <div className="flex-grow">
          <h3 className="font-semibold text-amber-300">Activate Payouts</h3>
          <p className="text-sm text-amber-400 mt-1">
            Connect your Stripe account to enable automatic revenue payouts for your projects. This is required to receive funds.
          </p>
        </div>
        <Button 
          onClick={onConnect}
          className="bg-amber-500 hover:bg-amber-600 focus:ring-amber-500 text-white w-full sm:w-auto flex-shrink-0"
        >
          Connect Stripe
        </Button>
      </div>
    </Card>
  );
};
