'use client';

import * as React from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export interface AuthTaraPricingProps {
  tenantId?: string;
  appearance?: {
    theme?: 'light' | 'dark';
    accentColor?: string;
  };
  onPlanSelect?: (plan: any) => void;
}

export function AuthTaraPricing({
  appearance,
  onPlanSelect,
}: AuthTaraPricingProps) {
  const [pricing, setPricing] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchPricing = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Use proxy route to avoid CORS
        const res = await fetch('/api/pricing', {
          credentials: 'include',
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch pricing: ${res.statusText}`);
        }

        const data = await res.json();
        setPricing(data);
      } catch (err) {
        console.error('[AuthTaraPricing] Error fetching pricing:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to load pricing';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPricing();
  }, []);

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="m-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="text-xs">{error}</AlertDescription>
      </Alert>
    );
  }

  if (!pricing || !pricing.plans || pricing.plans.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No pricing plans available.
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pricing.plans.map((plan: any) => (
          <Card key={plan.id} className="relative flex flex-col">
            {plan.prices?.[0]?.unitAmount === 0 && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  Free
                </span>
              </div>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription className="min-h-[3rem]">
                {plan.description || 'No description available'}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: plan.prices?.[0]?.currency || 'IDR',
                      maximumFractionDigits: 0,
                    }).format(plan.prices?.[0]?.unitAmount || 0)}
                  </span>
                  {plan.billingCycle && (
                    <span className="text-sm text-muted-foreground">
                      /{plan.billingCycle.toLowerCase()}
                    </span>
                  )}
                </div>
              </div>

              {plan.features && plan.features.length > 0 && (
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((feature: any) => (
                    <li key={feature.id} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{feature.feature?.name || feature.name}</span>
                    </li>
                  ))}
                </ul>
              )}

              <Button
                onClick={() => onPlanSelect?.(plan)}
                className="w-full"
                variant={plan.prices?.[0]?.unitAmount === 0 ? 'outline' : 'default'}
              >
                Choose Plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

