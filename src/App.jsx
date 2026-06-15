import { useLocation } from "react-router-dom";
import "./App.css";
import RoutesPage, { NavigationRouteFilter } from "./Routes/RoutesPage";
import NotFound from "./Modules/Not-Found/Component/NotFound";
import Navbar from "./Modules/Header/Component/Navbar";
function App() {
  const { pathname } = useLocation();
  const returnedData = NavigationRouteFilter().filter((item) => {
    return item.path === pathname;
  });


  return (
    <>
      {returnedData?.length == 0
        ?
        <div className="h-[100vh] w-[100vw]"><NotFound /></div> :
        <>
          <div className="h-[64px]">
            <Navbar />
          </div>
          <div className="h-[calc(100vh-64px)] overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <RoutesPage />
          </div>
        </>
      }
    </>
  );
}

export default App;
