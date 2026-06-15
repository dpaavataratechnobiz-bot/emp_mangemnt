import {
  Disclosure,
  DisclosureButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NavigationRoutes } from "../../../Routes/navigation";
import DashBoard from "../../DashBoard/Component/DashBoard";
import { useEffect, useRef } from "react";
import { authHelper } from "../../../helper/userAuth.helper";
import { clearToken } from "../../Users/Slice/userToken.slice";
import { setLoggedUserData } from "../../Users/Slice/LoggedUser.slice";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const navRef = useRef(null);
  const disclosureButtonRef = useRef(null);
  const token = localStorage?.getItem("token");
  const { loggedUser } = useSelector((selector) => selector);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Determine if mobile menu is open by checking the DisclosureButton aria-expanded
      const isOpen = disclosureButtonRef.current?.getAttribute("aria-expanded") === "true";
      if (!isOpen) return;
      if (navRef.current && !navRef.current.contains(event.target)) {
        disclosureButtonRef.current?.click();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    dispatch(clearToken());
    navigate("/");
    window.location.reload();
  };

  const NavigationRouteFilter = () => {
    const token = localStorage.getItem("token");

    return NavigationRoutes?.filter((item) => {
      if (token && ["/login", "/signup"]?.includes(item?.path)) {
        return false;
      }

      if (token && item?.path == "/") {
        item.component = DashBoard;
      }

      if (!token && item?.private) {
        return false;
      }

      return true;
    });
  };

  const authUSer = async () => {
    const auth = await authHelper();
    if (auth) {
      // eslint-disable-next-line no-unused-vars
      const { passwordHash, ...rest } = auth;
      dispatch(setLoggedUserData(rest));
      return;
    }
  };

  useEffect(() => {
    authUSer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Disclosure
      as="nav"
      ref={navRef}
      className="sticky top-0 z-40 w-full backdrop-blur-md bg-gray-900/80 border-b border-white/10 transition-all duration-300"
    >
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <Link
                  to="/"
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                  <img
                    alt="Logo"
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                    className="h-8 w-8"
                  />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden sm:flex items-center gap-1">
                {NavigationRouteFilter().map((item) => {
                  const routeLabel =
                    item?.path === "/" ? "Home" : item?.path?.slice(1);
                  if (token && item?.path === "/") return null;
                  const name =
                    routeLabel.charAt(0).toUpperCase() + routeLabel.slice(1);
                  const isActive = location?.pathname === item?.path;

                  return (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${isActive
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                        }`}
                    >
                      {name}
                    </Link>
                  );
                })}
              </div>

              {/* User Menu & Mobile Button */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* User Status Badge - Hidden on very small screens */}
                <Menu as="div" className="relative">
                  <MenuButton className="relative inline-flex items-center justify-center rounded-full p-1 text-gray-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 group">
                    <img
                      alt="User profile"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      className="h-8 w-8 rounded-full bg-gray-700 ring-2 ring-gray-600 group-hover:ring-indigo-500 transition-all"
                    />
                  </MenuButton>

                  <MenuItems
                    transition
                    className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-lg bg-gray-800 shadow-xl shadow-black/50 border border-white/10 py-1 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                  >
                    {token ? (
                      <>
                        <MenuItem>
                          <button
                            type="button"
                            onClick={() => navigate("/profile")}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                          >
                            Profile
                          </button>
                        </MenuItem>
                        <div className="border-t border-white/10 my-1" />
                        <MenuItem>
                          <button
                            type="button"
                            onClick={handleSignOut}
                            className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-medium"
                          >
                            Sign out
                          </button>
                        </MenuItem>
                      </>
                    ) : (
                      <MenuItem>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors font-medium"
                        >
                          Sign in
                        </Link>
                      </MenuItem>
                    )}
                  </MenuItems>
                </Menu>
                {loggedUser?.id &&
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full font-medium whitespace-nowrap ${loggedUser?.isAdmin
                      ? "bg-green-600 text-white"
                      : "bg-gray-600 text-white"
                      }`}
                  >
                    {loggedUser?.isAdmin ? "Admin" : "User"}
                  </span>
                }

                {/* User Menu */}

                {/* Mobile menu button */}
                <DisclosureButton
                  ref={disclosureButtonRef}
                  className="inline-flex sm:hidden items-center justify-center rounded-md p-2 text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:outline-2 focus-visible:outline-indigo-500 transition-colors"
                >
                  <span className="sr-only">
                    {open ? "Close main menu" : "Open main menu"}
                  </span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" />
                  )}
                </DisclosureButton>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <Disclosure.Panel className="sm:hidden bg-gray-800/50 border-t border-white/10">
            <div className="space-y-1 px-2 pb-3 pt-2">
              {NavigationRouteFilter().map((item) => {
                const routeLabel =
                  item?.path === "/" ? "Home" : item?.path?.slice(1);
                if (token && item?.path === "/") return null;
                const name =
                  routeLabel.charAt(0).toUpperCase() + routeLabel.slice(1);
                const isActive = location?.pathname === item?.path;

                return (
                  <Disclosure.Button
                    key={item?.path}
                    as={Link}
                    to={item?.path}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive
                      ? "bg-indigo-600 text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                      }`}
                  >
                    {name}
                  </Disclosure.Button>
                );
              })}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
};

export default Navbar;
