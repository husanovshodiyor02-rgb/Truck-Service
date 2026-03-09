import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import AboutPartners from "../components/AboutPartners";
import Location from "../components/Location";
import Gallery from "../components/Gallery";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <AboutPartners />
      <Location />
      <Gallery />

   
      <ContactForm />
    </main>
  );
}
