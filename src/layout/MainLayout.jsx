import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BreadCrumbs from "../components/BreadCrumbs";
function MainLayout() {
  return (
    <>
      <Header />
      <BreadCrumbs />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
