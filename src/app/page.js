import Image from "next/image";
import styles from "./page.module.css";
import HeroSection from "./HeroSection";
import Header from "./Header";
import Featured from "./Featured";
import About from "./About";
import Dashboard from "./Dashboard";
import Fotter from "./Fotter";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <Featured />
      <About />
      <Dashboard />
      <Fotter />
    </>
  );
}
