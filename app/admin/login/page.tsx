import Link from "next/link";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { isAdminPasswordConfigured } from "@/lib/admin-config";
import { isGoogleSignInConfigured } from "@/lib/booking-config";

async function login(form: FormData) {
  "use server";
  try {
    await signIn("credentials", {
      email: form.get("email"), password: form.get("password"), redirectTo: "/admin/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) redirect("/admin/login?error=1");
    throw error;
  }
}

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if ((await auth())?.user?.role === "admin") redirect("/admin/dashboard");
  const { error } = await searchParams;
  return (
    <section className="site-container site-section">
      <div className="form-panel detail-copy max-w-md mx-auto">
        <h1 className="text-3xl font-semibold">Login Admin</h1>
        {error && <p className="form-error" role="alert">Email atau kata sandi tidak cocok.</p>}
        {isAdminPasswordConfigured() ? (
          <form action={login} className="form-fields">
            <label>Email<input type="email" name="email" autoComplete="username" required maxLength={254} /></label>
            <label>Kata sandi<input type="password" name="password" autoComplete="current-password" required maxLength={256} /></label>
            <button className="button button-primary" type="submit">Masuk ke Panel Admin</button>
          </form>
        ) : <p>Login admin dengan kata sandi bisa diaktifkan melalui konfigurasi proyek.</p>}
        {isGoogleSignInConfigured() && <Link href="/signin?redirect_url=admin/dashboard" className="text-link mt-3">Masuk dengan akun Google admin</Link>}
      </div>
    </section>
  );
}
