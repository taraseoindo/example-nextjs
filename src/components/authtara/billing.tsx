'use client';

import * as React from 'react';
import { CreditCard, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export interface AuthTaraBillingProps {
  tenantId: string;
  appearance?: {
    theme?: 'light' | 'dark';
    accentColor?: string;
  };
  onManagedPayment?: () => void;
  onUpgrade?: () => void;
}

export function AuthTaraBilling({
  tenantId,
  appearance,
  onManagedPayment,
  onUpgrade,
}: AuthTaraBillingProps) {
  const [subscriptions, setSubscriptions] = React.useState<any[]>([]);
  const [invoices, setInvoices] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Use proxy routes to avoid CORS
        const [subsRes, invsRes] = await Promise.all([
          fetch(`/api/billing/subscriptions?tenantId=${tenantId}`, {
            credentials: 'include',
          }),
          fetch(`/api/billing/invoices?tenantId=${tenantId}`, {
            credentials: 'include',
          }),
        ]);

        if (!subsRes.ok) {
          throw new Error(`Failed to fetch subscriptions: ${subsRes.statusText}`);
        }

        if (!invsRes.ok) {
          throw new Error(`Failed to fetch invoices: ${invsRes.statusText}`);
        }

        const subs = await subsRes.json();
        const invs = await invsRes.json();

        setSubscriptions(Array.isArray(subs) ? subs : []);
        setInvoices(Array.isArray(invs) ? invs : []);
      } catch (err) {
        console.error('[AuthTaraBilling] Error fetching data:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to load billing data';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [tenantId]);

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="m-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="text-xs">
          {error}
        </AlertDescription>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.reload()}
          className="mt-2"
        >
          Try Again
        </Button>
      </Alert>
    );
  }

  const activeSub = subscriptions.find((s) => s.status === 'ACTIVE' || s.status === 'TRIALING');

  return (
    <div className="p-6 space-y-6">
      {/* Subscription Status */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Subscription Status</h3>
            <p className="text-sm text-muted-foreground">
              Manage your plan and billing preferences
            </p>
          </div>
          {activeSub && (
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900 dark:text-green-300">
              {activeSub.status}
            </span>
          )}
        </div>

        {activeSub ? (
          <div className="grid gap-4 md:grid-cols-3 p-4 bg-muted/50 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Current Plan
              </p>
              <p className="text-lg font-semibold">{activeSub.planName || 'Custom Plan'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Next Billing Date
              </p>
              <p className="text-lg font-semibold">
                {activeSub.currentPeriodEnd
                  ? new Date(activeSub.currentPeriodEnd).toLocaleDateString()
                  : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Amount
              </p>
              <p className="text-lg font-semibold">
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: activeSub.currency || 'IDR',
                  maximumFractionDigits: 0,
                }).format(activeSub.unitAmount || 0)}
              </p>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed rounded-lg">
            <p className="text-muted-foreground mb-4">You don't have an active subscription.</p>
            <Button onClick={onUpgrade}>View Plans</Button>
          </div>
        )}
      </div>

      {/* Invoice History */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Invoice History</h3>
        {invoices.length > 0 ? (
          <div className="border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Invoice #
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {invoices.map((inv: any) => (
                    <tr key={inv.id} className="hover:bg-muted/50">
                      <td className="px-4 py-3 text-sm">{inv.number}</td>
                      <td className="px-4 py-3 text-sm">
                        {new Date(inv.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {new Intl.NumberFormat('id-ID', {
                          style: 'currency',
                          currency: inv.currency || 'IDR',
                          maximumFractionDigits: 0,
                        }).format(inv.total || 0)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            inv.status === 'PAID'
                              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                              : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">
            No invoices found.
          </p>
        )}
      </div>
    </div>
  );
}

