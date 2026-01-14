import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TopHeader from "../components/common/TopBar";
import Header from "../components/common/Header";

export default function UserLayout() {
  return (
    <div className=" ">
      <TopHeader />
      <Navbar />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
