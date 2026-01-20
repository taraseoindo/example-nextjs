import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { AuthTaraBilling } from "@/components/authtara/billing";
import { AuthTaraPricing } from "@/components/authtara/pricing";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function BillingPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Billing &amp; Subscription
        </h1>
        <p className="text-muted-foreground">
          Kelola langganan, invoice, dan pilih plan yang sesuai untuk Anda
        </p>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.6fr,1.4fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-sm">
              Status Langganan &amp; Invoice
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AuthTaraBilling
              tenantId={session.tenant.id}
              appearance={{ theme: "light" }}
            />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-sm">Daftar Plan &amp; Produk</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AuthTaraPricing appearance={{ theme: "light" }} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

