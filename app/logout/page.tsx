import { redirect } from "next/navigation";

export default function LogoutPage() {
  // In a real app, clear session/cookie here before redirecting
  redirect("/dashboard");
}
