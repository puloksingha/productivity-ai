import { useEffect, useState } from "react";

export function useSidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const openMobileSidebar = () => setIsMobileOpen(true);
  const closeMobileSidebar = () => setIsMobileOpen(false);
  const toggleDesktopSidebar = () =>
    setIsDesktopCollapsed((current) => !current);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return {
    isMobileOpen,
    isDesktopCollapsed,
    openMobileSidebar,
    closeMobileSidebar,
    toggleDesktopSidebar,
  };
}
