import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ScrollToHash from "../components/common/ScrollToHash";

function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="dark:bg-[#212121] bg-[#f1faee]">
      <header>
        <Navbar />
      </header>

      <main className="px-3 md:px-5 lg:px-10 dark:bg-[#212121] dark:text-[#f1faee]">
        <ScrollToHash />
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default RootLayout;
