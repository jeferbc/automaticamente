import Header from "../../containers/common/header";
import Banner from "../../containers/layouts/sections/automaticamente/banner";
import Feature from "../../containers/layouts/sections/automaticamente/feature";
import Work from "../../containers/layouts/sections/automaticamente/work";
import Price from "../../containers/layouts/sections/automaticamente/price";
import Faq from "../../containers/layouts/sections/automaticamente/faq";
import Subscribe from "../../containers/layouts/sections/automaticamente/subscribe";
import Footer from "../../containers/layouts/sections/automaticamente/footer";

export default function Automaticamente() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <Feature />
        <Work />
        <Price />
        <Faq />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
