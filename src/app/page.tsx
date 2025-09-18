import Image from "next/image";
import { Hero } from "./components/Hero";
import Movelio from "./components/Movelio";
import Movecoin from "./components/Movecoin";
import Movegreen from "./components/Movegreen";
import Footer from "./components/Footer";

export default function Home() {
  return (
   <div>
      <Hero/>
      <Movelio/>
      <Movecoin/>
      <Movegreen/>
      <Footer/>
   </div>
  );
}
