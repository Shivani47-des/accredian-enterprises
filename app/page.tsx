import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedCompanies from "@/components/TrustedCompanies";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Stats />
      <Solutions />
      <Features />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}