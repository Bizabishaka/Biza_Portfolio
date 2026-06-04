import Hero from "../components/Hero";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import CardSection from "../components/CardSection";
import TechStack from "../components/TechStack";

export default function Home() {
  return (
    <>
      <Hero />
      <CardSection />
      <TechStack />
      <ContactSection />
      <Footer />
    </>
  );
}