// SITE_MODE=public: only the public website is live; app areas and Supabase are off.
const BLOCKED = ["/app", "/staff", "/admin", "/login", "/enquiry", "/dev", "/api/materials"];

export function isPublicMode(): boolean {
  return process.env.SITE_MODE === "public";
}

export function isPublicModeBlocked(pathname: string): boolean {
  return BLOCKED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
