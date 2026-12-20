import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />
      <div className="pl-[248px]">
        <Outlet />
      </div>
    </div>
  );
}