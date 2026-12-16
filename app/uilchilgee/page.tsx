import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import ServicesHero from "@/components/ServicesHero/ServicesHero";
import Services from "@/components/Services/Services";
import Gallery from "@/components/Gallery/Gallery";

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
        <ServicesHero contactHref="/#contact" />
        <Services contactHref="/#contact" />
        <Gallery contactHref="/#contact" />
      </main>
    </>
  );
}
