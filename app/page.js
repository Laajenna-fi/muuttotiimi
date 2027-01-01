import { Navbar } from "./components/NavBar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { Services } from "./components/Services/Services";
import { Process } from "./components/Process/Process";
import { Areas } from "./components/Areas/Areas";
import { About } from "./components/About/About";
import { FAQ } from "./components/FAQ/FAQ";
import { Footer } from "./components/Footer/Footer";
import styles from "./page.module.css";

/** @type {import("next").Metadata} */
export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <Hero />
        <Services />
        <Areas heading="Muuttopalvelu alueellasi" />
        <Process />
        <About />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
