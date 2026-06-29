import Footer from "@/components/Footer";
import type React from "react";
import Header from "../../components/Header";

function LayoutNotSection({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="h-screen">{children}</div>
      <Footer />
    </>
  );
}
export default LayoutNotSection;
