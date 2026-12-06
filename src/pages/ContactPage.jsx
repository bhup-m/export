
import PageHero from "../components/common/PageHero";
import Breadcrumb from "../components/common/Breadcrumb";

import ContactInformation from "../components/contact/ContactInformation";
import BuyerEnquiryForm from "../components/contact/BuyerEnquiryForm";
import ContactLocation from "../components/contact/ContactLocation";
import ContactFAQ from "../components/contact/ContactFAQ";

import contactHeroImage from "../assets/images/contact/contact-hero.jpg";

import "./ContactPage.css";

export default function ContactPage() {
  return (
    <div className="contact-page">

      {/* Contact Page Hero */}

      <PageHero
        eyebrow="CONTACT SHARANGA GLOBAL EXPORTS"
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

      {/* Company Contact Information */}

      <ContactInformation />

      {/* International Buyer Enquiry Form */}

      <BuyerEnquiryForm />

      {/* Location & Business Information */}

      <ContactLocation />

      {/* Frequently Asked Questions */}

      <ContactFAQ />

    </div>
  );
}
