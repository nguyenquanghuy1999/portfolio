import type React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "@/components/Loader";
import { useState } from "react";

function MainLayout({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <Loader finishLoading={() => setIsLoading(false)} />
      ) : (
        <>
          <Header />
          {children}
          <Footer />
        </>
      )}
    </>
  );
}
export default MainLayout;
