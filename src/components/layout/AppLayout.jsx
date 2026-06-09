import { Outlet } from "react-router-dom";
import Sidebar from "../dashboard/Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-screen text-foreground bg-background">
      <Sidebar />
      <main className="ml-28 mr-4 py-6 pl-2 pr-2 md:pr-6">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6">
          <Outlet />
          <footer className="pt-2 pb-6 text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            TITAN GMS · v3.1 · All systems nominal
          </footer>
        </div>
      </main>
    </div>
  );
}
