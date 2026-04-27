import { Outlet } from "react-router-dom";
import Navbar from "../src/components/Navbar";
import SideBar from "../src/components/SideBar";

function Applayout() {
  return (
    <div className="min-h-screen flex bg-slate-100 overflow-hidden">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Applayout;
