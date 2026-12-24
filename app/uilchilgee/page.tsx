import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import ServicesHero from "@/components/ServicesHero/ServicesHero";
import Services from "@/components/Services/Services";
import Gallery from "@/components/Gallery/Gallery";
import Footer from "@/components/Footer/Footer";
import { FAQ, Contact } from "@/components/CompanyContent/CompanyContent";

export const metadata: Metadata = {
  title: "Үйлчилгээ | Сайн ус",
  description:
    "Гүний худаг, усны нөөцийн сав, усны шүүлтүүр, ариутгал халдваргүйтгэл — Сайн ус.",
};

export default function UilchilgeePage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesHero contactHref="#contact" />
        <Services contactHref="#contact" />
        <Gallery />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
