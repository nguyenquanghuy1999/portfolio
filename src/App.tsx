import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Loader from "./components/Loader";
import { routes } from "./routes";

function App() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowLoader(false), 2700);
  }, []);

  if (showLoader && location.pathname === "/") {
    return <Loader />;
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          {routes.map((route) => {
            const path = route.path;

            const Layout = route.layout;
            const Page = route.component;

            const element = (
              <Layout>
                <Page />
              </Layout>
            );

            return <Route path={path} element={element} />;
          })}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
