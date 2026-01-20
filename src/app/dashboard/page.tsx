import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, CreditCard, Package, User } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login?redirect=/dashboard");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang kembali, {session.user.name || session.user.email}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paket Berlangganan</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{session.subscription.plan}</div>
            <p className="text-xs text-muted-foreground">
              Status: <span className="capitalize">{session.subscription.status.toLowerCase()}</span>
            </p>
            <Link
              href="/billing"
              className="text-xs text-primary hover:underline mt-2 inline-block"
            >
              Lihat detail →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Identitas User</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{session.user.email}</div>
            {session.user.name && (
              <p className="text-xs text-muted-foreground mt-1">{session.user.name}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ringkasan Tenant</CardTitle>
            <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{session.tenant.name}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Subdomain: {session.tenant.subdomain}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Akses Cepat</CardTitle>
            <CardDescription>
              Fitur-fitur utama yang tersedia untuk Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link
              href="/billing"
              className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <CreditCard className="h-5 w-5" />
              <div>
                <div className="font-medium">Billing & Subscription</div>
                <div className="text-xs text-muted-foreground">
                  Kelola langganan dan invoice
                </div>
              </div>
            </Link>
            <Link
              href="/products"
              className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors"
            >
              <Package className="h-5 w-5" />
              <div>
                <div className="font-medium">Products & Features</div>
                <div className="text-xs text-muted-foreground">
                  Lihat produk dan fitur yang tersedia
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informasi</CardTitle>
            <CardDescription>
              Detail tentang akun dan langganan Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">User ID:</span>
              <span className="font-mono text-xs">{session.user.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tenant ID:</span>
              <span className="font-mono text-xs">{session.tenant.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Role:</span>
              <span className="capitalize">{session.tenant.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan:</span>
              <span>{session.subscription.plan}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
