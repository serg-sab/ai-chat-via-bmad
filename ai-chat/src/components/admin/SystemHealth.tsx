'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RefreshCw, Database, Server, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface HealthStatus {
  database: 'healthy' | 'unhealthy' | 'checking';
  api: 'healthy' | 'unhealthy' | 'checking';
  llm: 'healthy' | 'unhealthy' | 'checking';
}

export function SystemHealth() {
  const [status, setStatus] = useState<HealthStatus>({
    database: 'checking',
    api: 'checking',
    llm: 'checking',
  });
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const checkHealth = async () => {
    setIsRefreshing(true);
    setStatus({
      database: 'checking',
      api: 'checking',
      llm: 'checking',
    });

    // Check API health
    try {
      const apiRes = await fetch('/api/health');
      const apiData = await apiRes.json();
      setStatus((prev) => ({
        ...prev,
        api: apiRes.ok ? 'healthy' : 'unhealthy',
        database: apiData.database ? 'healthy' : 'unhealthy',
        llm: apiData.llm ? 'healthy' : 'unhealthy',
      }));
    } catch {
      setStatus({
        database: 'unhealthy',
        api: 'unhealthy',
        llm: 'unhealthy',
      });
    }

    setLastChecked(new Date());
    setIsRefreshing(false);
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const getStatusIcon = (s: 'healthy' | 'unhealthy' | 'checking') => {
    switch (s) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'unhealthy':
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <RefreshCw className="h-5 w-5 text-muted-foreground animate-spin" />;
    }
  };

  const getStatusText = (s: 'healthy' | 'unhealthy' | 'checking') => {
    switch (s) {
      case 'healthy':
        return 'Healthy';
      case 'unhealthy':
        return 'Unhealthy';
      default:
        return 'Checking...';
    }
  };

  const services = [
    { key: 'api', name: 'API Server', icon: Server, status: status.api },
    { key: 'database', name: 'Database', icon: Database, status: status.database },
    { key: 'llm', name: 'LLM Provider', icon: Cpu, status: status.llm },
  ];

  return (
    <div>
      {/* Refresh Button */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          {lastChecked
            ? `Last checked: ${lastChecked.toLocaleTimeString()}`
            : 'Checking...'}
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={checkHealth}
          disabled={isRefreshing}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.key}
              className={`rounded-lg border p-6 ${
                service.status === 'healthy'
                  ? 'border-green-500/30 bg-green-500/5'
                  : service.status === 'unhealthy'
                  ? 'border-destructive/30 bg-destructive/5'
                  : 'border-border bg-muted/30'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className="h-8 w-8 text-muted-foreground" />
                {getStatusIcon(service.status)}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
              <p className={`text-sm ${
                service.status === 'healthy'
                  ? 'text-green-500'
                  : service.status === 'unhealthy'
                  ? 'text-destructive'
                  : 'text-muted-foreground'
              }`}>
                {getStatusText(service.status)}
              </p>
            </div>
          );
        })}
      </div>

      {/* System Info */}
      <div className="mt-8 rounded-lg border border-border bg-muted/30 p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">System Information</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted-foreground">Environment</dt>
            <dd className="text-foreground">{process.env.NODE_ENV || 'development'}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Version</dt>
            <dd className="text-foreground">1.0.0</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Node.js</dt>
            <dd className="text-foreground">v18+</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Framework</dt>
            <dd className="text-foreground">Next.js 16</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
