import { auth } from "../../../auth";
import { redirect } from "next/navigation";

export default async function PostLogin() {
  const session = await auth();
  const role = session?.user?.role;
  if (role === "ADMIN") redirect("/admin");
  if (role === "OWNER") redirect("/owner-portal");
  if (role === "TENANT") redirect("/tenant-portal");
  redirect("/");
}
