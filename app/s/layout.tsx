import "@/components/student/student-chrome.css";
import type { ReactNode } from "react";

export default function StudentRouteLayout({ children }: { children: ReactNode }) {
  return (
    <div data-student-page className="verity-page min-h-full">
      <div className="student-ambient" aria-hidden>
        <div className="student-ambient-blob student-ambient-blob-a" />
        <div className="student-ambient-blob student-ambient-blob-b" />
      </div>
      <div className="student-shell-inner">{children}</div>
    </div>
  );
}
