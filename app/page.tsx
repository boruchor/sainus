import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Preloader from "@/components/Preloader/Preloader";
import Services from "@/components/Services/Services";
import Footer from "@/components/Footer/Footer";
import Gallery from "@/components/Gallery/Gallery";
import Partners from "@/components/Partners/Partners";
import Clients from "@/components/Clients/Clients";
import Labs from "@/components/Labs/Labs";
import styles from "./page.module.css";

export default function Page() {
  return (
    <>
      <Preloader />
      <Navbar showContact={false} />
      <main>
        <Hero />
        <section className={styles.intro} aria-label="Танилцуулга">
          <p className={styles.copy}>
            Цэвэр усны шийдлийг эх үүсвэрээс хэрэглээ хүртэл цогцоор нь хүргэнэ.
            Гүний худаг, усны нөөцийн сав, шүүлтүүрийн систем болон ариутгалын
            үйлчилгээг таны хэрэгцээнд тохируулан санал болгоно.
            <a className={styles.link} href="/uilchilgee">
              Үйлчилгээтэй танилцах <span aria-hidden="true">↗</span>
            </a>
          </p>
        </section>
        <Services contactHref={null} />
        <Gallery contactHref={null} />
        <Partners />
        <Clients />
        <Labs />
        <Footer showContact={false} />
      </main>
    </>
  );
}
