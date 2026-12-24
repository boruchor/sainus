import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Preloader from "@/components/Preloader/Preloader";
import Services from "@/components/Services/Services";
import Footer from "@/components/Footer/Footer";
import Gallery from "@/components/Gallery/Gallery";
import Partners from "@/components/Partners/Partners";
import {
  CompanyAbout,
  Projects,
  PartnerList,
  FAQ,
  Contact,
} from "@/components/CompanyContent/CompanyContent";
import Labs from "@/components/Labs/Labs";
import styles from "./page.module.css";

export default function Page() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <section className={styles.intro} aria-label="Танилцуулга">
          <div className={styles.box}>
            <a className={styles.link} href="/uilчилgee">
              Үйлчилгээтэй танилцах <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.copy}>
            Цэвэр усны шийдлийг эх үүсвэрээс хэрэглээ хүртэл цогцоор нь хүргэнэ.
            Гүний худаг, усны нөөцийн сав, шүүлтүүрийн систем болон ариутгалын
              үйлчилгээг таны хэрэгцээнд тохируулан санал болгоно.
            </p>
          </div>
        </section>
        <Services contactHref={null} />
        <CompanyAbout />
        <Projects />
        <Gallery />
        <Partners />
        <PartnerList />
        <Labs />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
