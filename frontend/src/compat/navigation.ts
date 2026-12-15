import { useNavigate, useLocation } from "react-router-dom";
import { useMemo } from "react";
export function usePathname() {
  return useLocation().pathname;
}
export function useRouter() {
  const navigate = useNavigate();
  return useMemo(
    () => ({
      push: (p: string) => navigate(p),
      replace: (p: string) => navigate(p, { replace: true }),
      back: () => navigate(-1),
      refresh: () => window.location.reload(),
    }),
    [navigate],
  );
}
