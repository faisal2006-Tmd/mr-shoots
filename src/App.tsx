import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Scenes from "./components/Scenes";
import Chrome from "./components/Chrome";
import { About, Services, Portfolio, Why, Booking, Instagram, Footer } from "./components/Sections";

export default function App() {
  return (
    <>
      <Chrome />
      <Nav />
      <Hero />
      <About />
      <Scenes />
      <Services />
      <Portfolio />
      <Why />
      <Booking />
      <Instagram />
      <Footer />
    </>
  );
}
