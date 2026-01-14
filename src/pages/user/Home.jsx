import BannerSection from "../../components/BannerSection";
import CategorySection from "../../components/CategorySection";
import DealOfTheWeek from "../../components/DealOfTheWeek";
import ProductGrid from "../../components/product/ProductGrid";
import ProductList from "../../components/product/ProductList";
import SubBanner from "../../components/SubBanner";
import TopSellers from "../../components/vendor/TopSellers";

export default function Home() {
  return (
    <>
      <CategorySection />
      <BannerSection />
      <ProductGrid />
      <SubBanner />
      <TopSellers />
      <DealOfTheWeek />
      {/* */}
    </>
  );
}
