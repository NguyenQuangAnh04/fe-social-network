import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import RightSidebar from "../components/RightSidebar";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const location = useLocation();
  useEffect(() => {
    if (location.pathname.startsWith("/message")) {
      setCollapsed(true);
      setShowRightSidebar(false);
    } else {
      setShowRightSidebar(true);
      setCollapsed(false);
    }
  }, [location.pathname]);
  return (
    <div className="flex flex-col h-screen ">
      <Header collapsed={collapsed} />
      <div className={` flex overflow-hidden`}>
        <aside
          className={`${
            collapsed
              ? "w-20"
              : "hidden sm:block sm:w-60 md:w-64  xl:w-78 2xl:w-[340px]"
          } sticky top-0 overflow-auto h-screen mt-20 bg-gray-200 transition-all duration-300 flex-shrink-0`}
        >
          <Sidebar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            setShowRightSidebar={setShowRightSidebar}
          />
        </aside>{" "}
        <main
          className={`hide-scrollbar overflow-y-auto mt-3 flex-1 transition-all duration-300  ${
            collapsed ? "px-4" : "px-2 lg:px-6"
          }`}
        >
          <Outlet />
        </main>
        {showRightSidebar && (
          <aside className="sticky top-0 mt-20 hidden sm:block overflow-auto h-screen flex-shrink-0">
            <RightSidebar />
          </aside>
        )}
      </div>
    </div>
  );
};

export default MainLayout;
