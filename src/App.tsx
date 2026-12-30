import React from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ArtifactStrip from "./components/ArtifactStrip";
import Story from "./components/Story";
import Crafts from "./components/Crafts";
import Work from "./components/Work";
import Impact from "./components/Impact";
import Principles from "./components/Principles";
import Journey from "./components/Journey";
import PortfolioNotes from "./components/PortfolioNotes";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:text-cream focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <ArtifactStrip />
        <Story />
        <Crafts />
        <Work />
        <Impact />
        <Principles />
        <Journey />
        <PortfolioNotes />
      </main>
      <Contact />
    </>
  );
}
