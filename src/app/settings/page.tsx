import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Building2, CreditCard, Key, Bell, Shield } from "lucide-react";
import Link from "next/link";

export default async function SettingsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login?redirect=/settings");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Kelola pengaturan akun dan preferensi Anda
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle>Account Information</CardTitle>
            </div>
            <CardDescription>
              Informasi dasar tentang akun Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Email
              </label>
              <p className="text-sm">{session.user.email}</p>
            </div>
            {session.user.name && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Name
                </label>
                <p className="text-sm">{session.user.name}</p>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                User ID
              </label>
              <p className="text-sm font-mono text-xs">{session.user.id}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle>Tenant Information</CardTitle>
            </div>
            <CardDescription>
              Informasi tentang tenant/organisasi Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Tenant Name
              </label>
              <p className="text-sm">{session.tenant.name}</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Subdomain
              </label>
              <p className="text-sm">{session.tenant.subdomain}</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Role
              </label>
              <p className="text-sm capitalize">{session.tenant.role}</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Tenant ID
              </label>
              <p className="text-sm font-mono text-xs">{session.tenant.id}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <CardTitle>Subscription</CardTitle>
            </div>
            <CardDescription>
              Informasi tentang langganan Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Current Plan
              </label>
              <p className="text-sm">{session.subscription.plan}</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Status
              </label>
              <p className="text-sm capitalize">{session.subscription.status.toLowerCase()}</p>
            </div>
            <Link
              href="/billing"
              className="text-sm text-primary hover:underline inline-block"
            >
              Manage subscription →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Security</CardTitle>
            </div>
            <CardDescription>
              Pengaturan keamanan dan privasi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Pengaturan keamanan dikelola melalui DigitalSolution platform.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Tindakan cepat yang dapat Anda lakukan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/billing"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <CreditCard className="h-5 w-5" />
              <div>
                <div className="font-medium">Manage Billing</div>
                <div className="text-xs text-muted-foreground">
                  Lihat invoice dan kelola langganan
                </div>
              </div>
            </Link>
            <Link
              href="/products"
              className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors"
            >
              <Key className="h-5 w-5" />
              <div>
                <div className="font-medium">View Products</div>
                <div className="text-xs text-muted-foreground">
                  Lihat produk dan fitur yang tersedia
                </div>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
