import { CmsText, CmsImage } from "@/components/editable-content";
import { Metadata } from "next";
import Link from "next/link";
import { SigninGoogleButton } from "@/components/login-button";
import { isGoogleSignInConfigured } from "@/lib/booking-config";

export const metadata: Metadata = {
  title: "Sign in",
};

const SignIn = async ({
  searchParams,
}: {
  searchParams?: Promise<{ redirect_url?: string }>;
}) => {
  const requested = (await searchParams)?.redirect_url;
  const redirectUrl = typeof requested === "string" && /^(room\/[a-z0-9-]+|myreservation|admin\/dashboard)$/i.test(requested) ? `/${requested}` : "/";

  return (
    <div className="min-h-[65vh] flex items-center px-4 py-10">
      <div className="bg-brand-cream-soft border border-brand-sage-light w-96 mx-auto rounded-sm shadow p-8">
        <div className="flex flex-col items-center text-center mb-4">
          <CmsImage
            src="/logo.jpg"
            width={72}
            height={72}
            alt="D'Bango River Cottage & Dorm"
            className="rounded-full object-cover border border-brand-sage-light shadow-sm mb-3"
          />
          <h1 className="text-3xl font-bold text-brand-wood mb-1"><CmsText value={"Masuk"} /></h1>
          <p className="font-medium text-brand-sage text-sm">
            <CmsText value={"Masuk ke akun D'Bango Anda."} />
          </p>
        </div>
        <div className="py-4 text-center">
          {isGoogleSignInConfigured() ? <SigninGoogleButton redirectUrl={redirectUrl} /> : (
            <>
              <p className="notice"><CmsText value={"Akses akun akan tersedia setelah reservasi online diaktifkan."} /></p>
              <Link href="/booking" className="text-link mt-4"><CmsText value={"Kembali ke pemesanan"} /></Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignIn;
