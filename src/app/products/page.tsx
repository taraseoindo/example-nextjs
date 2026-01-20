import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Package, CheckCircle2, XCircle, Sparkles, AlertCircle } from "lucide-react";
import { ds } from "@/lib/ds-client";

async function getProducts() {
  try {
    // Fetch products from Authtara SDK
    const pricing = await ds.pricing.getAppPricing();
    
    // Handle null or undefined pricing
    if (!pricing) {
      console.warn("[Products] Pricing data is null or undefined");
      return { plans: [], error: null };
    }
    
    // Handle missing plans property
    if (!pricing.plans || !Array.isArray(pricing.plans)) {
      console.warn("[Products] Plans array is missing or invalid", { pricing });
      return { plans: [], error: null };
    }
    
    return { plans: pricing.plans, error: null };
  } catch (error: any) {
    const errorMessage = error?.message || String(error);
    const isNetworkError = 
      errorMessage.includes('Failed to fetch') ||
      errorMessage.includes('NetworkError') ||
      errorMessage.includes('ERR_CONNECTION_REFUSED') ||
      errorMessage.includes('ECONNREFUSED');
    
    console.error("[Products] Failed to fetch products:", {
      message: errorMessage,
      isNetworkError,
      error,
    });
    
    return {
      plans: [],
      error: isNetworkError
        ? "Backend DigitalSolution tidak dapat diakses. Pastikan server berjalan di http://localhost:3003"
        : `Gagal memuat produk: ${errorMessage}`,
    };
  }
}

export default async function ProductsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login?redirect=/products");
  }

  const { plans: products, error } = await getProducts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Products & Features</h1>
        <p className="text-muted-foreground">
          Lihat produk dan fitur yang tersedia untuk akun Anda
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription className="text-xs">
            {error}
          </AlertDescription>
        </Alert>
      )}

      {products.length === 0 && !error ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center">
              Tidak ada produk yang tersedia saat ini.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product: any) => (
            <Card key={product.id} className="relative">
              {product.prices?.[0]?.unitAmount === 0 && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    Free
                  </span>
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-5 w-5 text-primary" />
                  <CardTitle>{product.name}</CardTitle>
                </div>
                <CardDescription className="min-h-[3rem]">
                  {product.description || "No description available"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold">
                      {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: product.prices?.[0]?.currency || "IDR",
                        maximumFractionDigits: 0,
                      }).format(product.prices?.[0]?.unitAmount || 0)}
                    </span>
                    {product.billingCycle && (
                      <span className="text-sm text-muted-foreground">
                        /{product.billingCycle.toLowerCase()}
                      </span>
                    )}
                  </div>
                </div>

                {product.features && product.features.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Features:</p>
                    <ul className="space-y-1.5">
                      {product.features.slice(0, 5).map((feature: any) => (
                        <li key={feature.id} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span>{feature.feature?.name || feature.name}</span>
                        </li>
                      ))}
                      {product.features.length > 5 && (
                        <li className="text-xs text-muted-foreground pl-6">
                          +{product.features.length - 5} more features
                        </li>
                      )}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <a
                    href="/billing"
                    className="w-full inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    View Details
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Current Plan</CardTitle>
          <CardDescription>
            Informasi tentang plan yang sedang Anda gunakan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{session.subscription.plan}</p>
              <p className="text-xs text-muted-foreground capitalize">
                Status: {session.subscription.status.toLowerCase()}
              </p>
            </div>
            <a
              href="/billing"
              className="text-sm text-primary hover:underline"
            >
              Manage →
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
