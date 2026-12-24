import React from "react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import ChatbotLoader from "./_components/ChatbotLoader";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Skills from "./_components/Skills";
import SelectedWork from "./_components/Features";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <div className="relative flex flex-col">
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <div className="pb-12">
          <SelectedWork />
          <About />
          <Skills />
        </div>
      </main>
      <Footer />
      {site.chatbot.runtimeUrl && <ChatbotLoader />}
    </div>
  );
}
