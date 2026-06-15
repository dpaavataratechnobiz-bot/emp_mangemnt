import { Route, Routes } from "react-router-dom";
import { NavigationRoutes } from "./navigation";
import NotFound from "../Modules/Not-Found/Component/NotFound";

export const NavigationRouteFilter = () => {
  const token = localStorage.getItem("token");

  return NavigationRoutes.filter((item) => {
    if (token && ["/login", "/signup"].includes(item.path)) {
      return false;
    }

    if (!token && item.private) {
      return false;
    }

    return true;
  });
};
const RoutesPage = () => {

  return (
    <Routes>
      {NavigationRouteFilter().map((page) => {
        const Component = page.component;
        return (
          <Route key={page.path} path={page.path} element={<Component />} />
        );
      })}
      <Route key={"ds"} path="*" element={<NotFound />} />
    </Routes>
  );
};

export default RoutesPage;
