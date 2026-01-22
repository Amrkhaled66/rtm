import { type LucideIcon, ChevronLeft } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "@/assets/logo.svg";
import { LogOut } from "lucide-react";
import { useAuth } from "@/context/auth.context";
export interface SidebarMenuItem {
  title: string;
  path: string;
  icon: LucideIcon;
}

export interface SidebarUserInfo {
  name?: string;
  email?: string;
}

interface ReusableSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;

  menuItems: SidebarMenuItem[];
  basePath: string;

  userInfo?: SidebarUserInfo;
}

const ReusableSidebar: React.FC<ReusableSidebarProps> = ({
  isOpen,
  onClose,
  onOpen,
  menuItems,
  basePath,
  userInfo,
}) => {
  console.log(userInfo);
  const { logout } = useAuth();
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="bg-opacity-50 fixed inset-0 z-40 bg-black/50 lg:pointer-events-none lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`animate bg-white  fixed z-40 h-screen  px-3 lg:relative ${
          isOpen ? "w-72 translate-0" : "-translate-x-100 lg:w-24"
        } space-y-9 lg:translate-x-0`}
      >
        <div className="sticky h-full bottom-0 space-y-5 py-5">
          {/* Header */}
          <div className="flex items-center">
            <div className="flex border-b pb-3 border-gray-400 items-center gap-3 px-2">
              <img className="size-12" src={logo} />
              {isOpen && userInfo && (
                <div className="border-l pl-1">
                  <p className="text-lg font-medium">{userInfo.name}</p>
                  <p className="text-xs font-light">{userInfo.email}</p>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={isOpen ? onClose : onOpen}
                className="translate-x-3 absolute -right-3 top-6 rounded-lg bg-gray-500 px-1 py-1"
              >
                <ChevronLeft
                  className={`animate size-5 text-white ${
                    !isOpen && "rotate-180"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Menu */}
          <div className="h-full overflow-y-auto pb-4">
            <ul className="space-y-2 overflow-hidden font-medium">
              {menuItems.map((item: SidebarMenuItem) => {
                const Icon = item.icon;

                return (
                  <li className="relative" key={item.path}>
                    <NavLink
                      to={`${basePath}${item.path}`}
                      onClick={window.innerWidth < 1024 ? onClose : undefined}
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg-primary/10  drop-shadow-lg rounded-sm! "
                            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                        } group flex items-center rounded-xl gap-x-3 py-1.5 px-3 ps-5 transition-all duration-200 ease-in-out hover:shadow-sm`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={20}
                            className={
                              isActive
                                ? ""
                                : "group-hover:scale-110 transition-transform duration-200"
                            }
                          />
                          {isOpen && (
                            <span className="font-medium tracking-tight">
                              {item.title}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            <div className="absolute w-full border-t border-t-gray-400 bottom-5">
              <button
                onClick={logout}
                className="flex  items-center w-full mt-1 animate hover:bg-primary hover:text-white gap-2 rounded-lg px-3 py-1.5"
              >
                <LogOut size={20} />
                {isOpen && <span>Logout</span>}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default ReusableSidebar;
