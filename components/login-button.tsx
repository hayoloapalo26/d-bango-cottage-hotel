import { signIn } from "@/auth";
import { FaG } from "react-icons/fa6";

export const SigninGoogleButton = ({
  redirectUrl,
}: {
  redirectUrl: string;
}) => {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google", { redirectTo: redirectUrl });
      }}
    >
      <button className="flex items-center justify-center gap-2 w-full bg-brand-sage text-white font-medium py-3 px-6 text-base rounded-sm hover:bg-brand-sage-dark transition-colors cursor-pointer">
        <FaG className="h-6 w-6" />
        Masuk dengan Google
      </button>
    </form>
  );
};
