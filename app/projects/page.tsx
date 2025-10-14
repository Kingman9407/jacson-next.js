"use client";
import Navbar from "../components/Navbar";
import ProjectHero from "./components/ProjectHero";
import ProjectCard from "./components/ProjectGrid";
import ProjectCard2 from "./components/ProjectGrid2";
import Footer from "../components/footer";



export default function Project() {
  return (
    <main>
      <Navbar />
      <ProjectHero />   
      <ProjectCard />
      <ProjectCard2 />
      <Footer />

    </main>
  );
}
