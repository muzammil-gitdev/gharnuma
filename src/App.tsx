import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatWeDo from "./components/WhatWeDo";
import HowWeWork from "./components/HowWeWork";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import GetStarted from "./components/GetStarted";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <HowWeWork />
        <Pricing />
        <Testimonials />
        <GetStarted />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  );
}
