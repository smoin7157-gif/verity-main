"use client";

import { useState } from "react";
import type { ProgressLog } from "@/types/verity";
import { ProgressLogForm } from "./ProgressLogForm";
import { ProgressLogList } from "./ProgressLogList";
import { StudentCard } from "./StudentCard";

interface ProgressLogPageContentProps {
  enrollmentId: string;
  seedLogs: ProgressLog[];
}

export function ProgressLogPageContent({ enrollmentId, seedLogs }: ProgressLogPageContentProps) {
  const [listKey, setListKey] = useState(0);

  return (
    <>
      <ProgressLogForm enrollmentId={enrollmentId} onAdded={() => setListKey((k) => k + 1)} />
      <StudentCard title="Past logs" description="Newest first — seed data plus anything you add in demo mode.">
        <ProgressLogList key={listKey} seedLogs={seedLogs} enrollmentId={enrollmentId} />
      </StudentCard>
    </>
  );
}
