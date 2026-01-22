import { BrowserRouter, Routes, Route } from "react-router-dom";
import routes from "@/config/appRoutes";

export default function Router() {
  const renderRoutes = (routesObj: any) =>
    Object.values(routesObj).map((route: any, i) => (
      <Route key={i} path={route.path} element={route.element}>
        {route.children && renderRoutes(route.children)}
      </Route>
    ));

  return (
    <BrowserRouter>
      <Routes>{renderRoutes(routes)}</Routes>
    </BrowserRouter>
  );
}
