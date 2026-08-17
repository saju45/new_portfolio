import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import About from "../components/About";
import Contacts from "../components/Contacts";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Quote />
        <Projects />
        <Skills />
        <About />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
