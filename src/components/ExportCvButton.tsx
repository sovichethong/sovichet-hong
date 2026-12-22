"use client";

import { usePathname } from "next/navigation";

// The printable CV lives in PrintCV; the browser's print dialog saves it as an A4 PDF.
export default function ExportCvButton({
  className,
  children = "Export CV",
  onExport,
}: {
  className?: string;
  children?: React.ReactNode;
  onExport?: () => void;
}) {
  // Only the home page contains the CV; elsewhere this would print the wrong page.
  if (usePathname() !== "/") return null;

  return (
    <button
      type="button"
      onClick={() => {
        onExport?.();
        window.print();
      }}
      className={`cursor-pointer ${className ?? ""}`}
    >
      {children}
    </button>
  );
}
