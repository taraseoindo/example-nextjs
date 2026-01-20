import { AuthTaraAuth } from "@/components/authtara/auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted relative">
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-16 lg:flex-row lg:items-center">
        <section className="flex-1 space-y-6">
          <span className="inline-flex items-center rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            Powered by Authtara &amp; DigitalSolution
          </span>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            User Portal untuk{" "}
            <span className="bg-gradient-to-r from-primary to-sky-500 bg-clip-text text-transparent">
              Auth, Produk, dan Billing
            </span>
          </h1>

          <p className="max-w-xl text-balance text-sm text-muted-foreground sm:text-base">
            Aplikasi ini fokus ke sisi <strong>user</strong>: login sekali lewat
            DigitalSolution, lihat produk yang diaktifkan, paket langganan, dan
            riwayat pembayaran — tanpa fitur scheduling seperti
            schedule_automation.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="animate-in fade-in slide-in-from-bottom-2"
            >
              <a href="#login">Mulai dengan SSO</a>
            </Button>
            <p className="text-xs text-muted-foreground">
              Tidak perlu password terpisah. Gunakan akun DigitalSolution Anda.
            </p>
          </div>
        </section>

        <section
          id="login"
          className="flex-1 rounded-2xl border border-border bg-card/80 p-6 shadow-lg backdrop-blur"
        >
          <h2 className="mb-4 text-sm font-medium text-muted-foreground">
            Masuk / Daftar
          </h2>
          <AuthTaraAuth
            appearance={{ theme: "light" }}
            redirectUrl="/dashboard"
          />
        </section>
      </div>
    </main>
  );
}

