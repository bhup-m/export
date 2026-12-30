import PageHero from "../components/common/PageHero";
import Breadcrumb from "../components/common/Breadcrumb";

import ContactInformation from "../components/contact/ContactInformation";
import BuyerEnquiryForm from "../components/contact/BuyerEnquiryForm";
import DirectEnquiry from "../components/contact/DirectEnquiry";
import ContactLocation from "../components/contact/ContactLocation";
import ContactFAQ from "../components/contact/ContactFAQ";

import { PUBLIC_ONLY } from "../config/deployment";

import contactHeroImage from "../assets/images/contact/contact-hero.jpg";

import "./ContactPage.css";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <PageHero
        eyebrow="CONTACT SHARANGA EXPORTS"
        title="Great Partnerships Begin"
        highlight="With a Conversation."
        description="Connect with us to explore agricultural sourcing, product requirements and long-term international business opportunities."
        backgroundImage={contactHeroImage}
        backgroundPosition="center 45%"
      >
        <Breadcrumb
          items={[
            {
              label: "Contact Us",
            },
          ]}
        />
      </PageHero>

      <ContactInformation />

      {PUBLIC_ONLY ? (
        <DirectEnquiry />
      ) : (
        <BuyerEnquiryForm />
      )}

      <ContactLocation />

      <ContactFAQ />
    </div>
  );
}