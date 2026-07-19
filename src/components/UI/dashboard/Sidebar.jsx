import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { sidebarMenu } from "../../../constant/sidebarMenu";
import { FaBars, FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const [collapse, setCollapse] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [openMenu, setOpenMenu] = useState(null);

  const user = useSelector((state) => state.auth.user);

  const storedRole = sessionStorage.getItem("role") || "user";
  const role = storedRole.toLowerCase();
  const menuList = sidebarMenu[role] || [];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile && !mobileOpen && (
        <button
          onClick={() => setMobileOpen(true)}
          className="fixed left-3 top-6 z-[999] bg-black text-white p-2 rounded-md"
        >
          <FaBars />
        </button>
      )}

      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[100]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          bg-[#0f172a] text-gray-300
          transition-all duration-300
          ${isMobile ? "fixed z-[999] h-screen top-0 left-0" : "h-full"}
          ${isMobile && !mobileOpen ? "-translate-x-full" : "translate-x-0"}
        `}
        style={{ width: !isMobile && collapse ? "80px" : "260px" }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
          {!collapse && (
            <h1 className="text-lg font-semibold text-white tracking-wide">
              ⬡ CRIPTIC
            </h1>
          )}

          {!isMobile && (
            <button
              onClick={() => setCollapse(!collapse)}
              className="text-gray-400 hover:text-white"
            >
              {collapse ? <FaAngleDoubleRight /> : <FaAngleDoubleLeft />}
            </button>
          )}
        </div>

        {/* Profile */}
        {!collapse && (
          <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
            {user?.profilePhoto ? (
              <img
                src={user.profilePhoto}
                className="w-10 h-10 rounded-full object-cover"
                alt="profile"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-white/40 text-white flex items-center justify-center font-semibold">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            )}

            <div>
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-gray-400 capitalize">{role}</p>
            </div>
          </div>
        )}

        {/* Menu */}
        <nav className="p-3 space-y-1">
          {menuList.map((item, index) => {
            const Icon = item.icon;
            const hasChildren = item.children && item.children.length > 0;

            return (
              <div key={item.title}>
                {/* Parent */}
                {hasChildren ? (
                  <div
                    onClick={() =>
                      setOpenMenu(openMenu === index ? null : index)
                    }
                    className={`
                      flex items-center justify-between px-3 py-2.5 rounded-md cursor-pointer
                      transition hover:bg-white/10
                      ${collapse ? "justify-center" : ""}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      {!collapse && <span>{item.title}</span>}
                    </div>

                    {!collapse && (
                      <span className="text-lg">
                        {openMenu === index ? "▾" : "▸"}
                      </span>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    onClick={() => isMobile && setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-md transition
                      ${collapse ? "justify-center" : ""}
                      ${
                        isActive
                          ? "bg-white text-black font-medium shadow"
                          : "hover:bg-white/10"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {!collapse && <span>{item.title}</span>}
                  </NavLink>
                )}

                {/* Children */}
                {hasChildren && openMenu === index && !collapse && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.title}
                        to={child.path}
                        onClick={() => isMobile && setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-2 rounded-md text-sm transition
                          ${
                            isActive
                              ? "bg-white text-black font-medium"
                              : "text-gray-400 hover:bg-white/10"
                          }`
                        }
                      >
                        {child.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
