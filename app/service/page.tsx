"use client";
import Navbar from "../components/Navbar";
import WhyDifferent from "./components/whyDifferent";
import ArchitectureHero from "./components/servicehero";
import ServicesSection from "./components/serviceweprovide";
import ServiceSecond from "./components/servicesecond";
import Servicewhat from "./components/servicewhatwedo";
import Servicelast from "./components/servicelast";
import Footer from "../components/footer";



export default function Project() {
  return (
    <main>
      <Navbar />
     

      <ArchitectureHero />  
      <ServiceSecond />
      <Servicewhat />
      
      <ServicesSection /> 
      <WhyDifferent />
      <Servicelast />
      <Footer />
    </main>
  );
}
