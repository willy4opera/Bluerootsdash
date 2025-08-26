// app/forgot-password/page.tsx (Server Component by default)
import ForgotPasswordForm from "./forgot-password";

export const metadata = {
  title: "Forgot Password - BlueRoot",
  description: "Reset your BlueRoot account password",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
