import { BASE_PATH, RESUME_FILE } from "@/data/portfolio";

// Opens the PDF in a new tab, where the browser previews it and offers the download.
export default function ResumeLink({
  className,
  children = "View resume",
  onClick,
}: {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <a
      href={`${BASE_PATH}/${RESUME_FILE}`}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
