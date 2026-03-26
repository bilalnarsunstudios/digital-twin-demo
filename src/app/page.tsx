"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { Sidebar } from "@/components/Sidebar";
import { UnitsPage } from "@/components/units/UnitsPage";
import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="flex-1 overflow-y-auto">
        {page === "dashboard" ? <DashboardShell /> : <UnitsPage />}
      </div>
    </div>
  );
}
