const ADMIN_KEY = "electrocompare_admin_session";

export function getAdminSession(): boolean {
  try {
    return localStorage.getItem(ADMIN_KEY) === "authenticated";
  } catch {
    return false;
  }
}

export function setAdminSession(): void {
  localStorage.setItem(ADMIN_KEY, "authenticated");
}

export function clearAdminSession(): void {
  localStorage.removeItem(ADMIN_KEY);
}
