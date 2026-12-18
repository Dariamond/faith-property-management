import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const path = nextUrl.pathname;
      // Public auth routes.
      if (path === "/login" || path.startsWith("/admin/login")) return true;
      const isLoggedIn = !!auth?.user;
      const role = (auth?.user as { role?: string } | undefined)?.role;
      if (path.startsWith("/admin")) {
        return isLoggedIn && role === "ADMIN";
      }
      if (path.startsWith("/owner-portal")) {
        return isLoggedIn && (role === "OWNER" || role === "ADMIN");
      }
      if (path.startsWith("/tenant-portal")) {
        return isLoggedIn && (role === "TENANT" || role === "ADMIN");
      }
      return true;
    },
  },
  providers: [],
};
