import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { AuthTaraAuth } from "@/components/authtara/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { redirect?: string; error?: string };
}) {
  const session = await getSession();
  if (session) {
    redirect(searchParams.redirect || "/dashboard");
  }

  const redirectPath = searchParams.redirect || "/dashboard";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-lg">Masuk ke User Portal</CardTitle>
          {searchParams.error && (
            <p className="mt-1 text-xs text-red-500">
              Autentikasi gagal: {searchParams.error}
            </p>
          )}
        </CardHeader>
        <CardContent>
          <AuthTaraAuth
            appearance={{ theme: "light" }}
            redirectUrl={redirectPath}
          />
        </CardContent>
      </Card>
    </main>
  );
}

