import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import WhyNoisyQubits from "@/sections/WhyNoisyQubits";
import Exploring from "@/sections/Exploring";
import SignalBand from "@/sections/SignalBand";
import People from "@/sections/People";
import OpenSource from "@/sections/OpenSource";
import JoinTheNoise from "@/sections/JoinTheNoise";
import Footer from "@/sections/Footer";
import SignalSpine from "@/components/SignalSpine";

export default function Home() {
  return (
    <>
      <div className="grain" />
      <SignalSpine />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <WhyNoisyQubits />
        <Exploring />
        <SignalBand />
        <People />
        <OpenSource />
        <JoinTheNoise />
      </main>
      <Footer />
    </>
  );
}
