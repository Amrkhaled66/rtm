import { useState } from "react";
import { Outlet } from "react-router-dom";

import DashboardHeader from "src/components/Layout/DashBaordHeader";
import ReusableSidebar from "src/components/Layout/DashBoardSideBar";
// import Footer from "src/components/Layout/Footer";

import { AxiosProvider } from "src/context/AxiosProvider";
import { useAuth } from "src/context/auth.context";
import { userSidebarMenu } from "@/config/data/userSidebarMenu";
const DashBoardLayout: React.FC = () => {
  const { authData } = useAuth();

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(
    () => window.innerWidth >= 1024,
  );

  return (
    <AxiosProvider>
      <div className="flex ">
        <ReusableSidebar
          isOpen={isSidebarOpen}
          onOpen={() => setIsSidebarOpen(true)}
          onClose={() => setIsSidebarOpen(false)}
          menuItems={userSidebarMenu}
          basePath="/profile"
          userInfo={{
            name: authData?.user?.firstName,
            email: authData?.user?.email,
          }}
        />

        <div className="w-full h-screen overflow-y-auto space-y-5 bg-gray-100 px-6 py-2">
          <DashboardHeader
            isSidebarOpen={isSidebarOpen}
            onMenuToggle={() => setIsSidebarOpen((v) => !v)}
          />

          <div className="">
            <Outlet />
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </AxiosProvider>
  );
};

export default DashBoardLayout;
