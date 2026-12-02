"use client"
import ContactHero from "~/components/Section/Contact/ContactHero";
import TeamSection from "~/components/Section/Contact/TeamSection";
import ContactUsSection from "~/components/Section/Contact/ContactUsSection";
import MapSection from "~/components/Section/Contact/MapSection";
import Footer from "~/components/Section/Common/Footer";
import Header from "~/components/Section/Common/Header";
import styles from "~/components/Section/Contact/Contact.module.css";

const ContactPage = () => {
  return (
    <div className="fix">
      <Header/>
      <main className={styles.page}>
        <ContactHero/>
        <TeamSection/>
        <ContactUsSection/>
        <MapSection/>
      </main>
      <Footer/>
    </div>
  );
};

export default ContactPage;
