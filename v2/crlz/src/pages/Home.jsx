import Hero from "../components/hero/Hero";
import Intro from "../sections/Intro";
import Services from "../sections/Services";
import FeaturedProjects from "../sections/FeaturedProjects";
import Products from "../sections/Products";
import Technologies from "../sections/Technologies";
import Process from "../sections/Process";
import WhyUs from "../sections/WhyUs";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <FeaturedProjects />
      <Products />
      <Technologies />
      <Process />
      <WhyUs />
      <Contact />
    </>
  );
}
