import { useSearchParams } from "react-router-dom";
import {
    Mail,
    MessageCircle,
    ArrowUpRight,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
//   FaWhatsapp,
} from "react-icons/fa";

import { contactDetails } from "../../data/contactDetails";
import { getEnquiryContext } from "../../utils/enquiryContext";

import "./DirectEnquiry.css";

export default function DirectEnquiry() {
    const [searchParams] = useSearchParams();

    const context = getEnquiryContext(searchParams);

    const subject = context.product
        ? `Business Enquiry - ${context.product}`
        : "Business Enquiry - Sharanga Exports";

    const message = [
        "Hello Sharanga Exports,",
        "",
        "I would like to enquire about your export products.",
        "",
        `Product: ${context.product || ""}`,
        `Destination Country: ${context.country || ""}`,
        `Enquiry Type: ${context.enquiryType || "Product Quotation"}`,
        "Company Name:",
        "Required Quantity:",
        "Packaging Requirements:",
        "",
        "Additional Requirements:",
        "",
        "Thank you.",
    ].join("\n");

    const emailLink =
        `mailto:${contactDetails.email}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(message)}`;

    const whatsappLink = contactDetails.whatsapp
        ? `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`
        : null;

    const socialChannels = [
        {
            name: "Instagram",
            url: contactDetails.socialLinks.instagram,
            icon: FaInstagram,
            className: "instagram",
        },
        {
            name: "LinkedIn",
            url: contactDetails.socialLinks.linkedin,
            icon: FaLinkedinIn,
            className: "linkedin",
        },
        {
            name: "Facebook",
            url: contactDetails.socialLinks.facebook,
            icon: FaFacebookF,
            className: "facebook",
        },
    ].filter(
        (channel) => channel.url.startsWith("https://")
    );

    return (
        <section
            id="buyer-enquiry"
            className="direct-enquiry"
        >
            <div className="direct-enquiry-container">
                {socialChannels.length > 0 && (
                    <div className="direct-enquiry-socials">
                        <h3>Connect With Sharanga Exports</h3>

                        <div className="direct-social-links">
                            {socialChannels.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Sharanga Exports on ${social.name}`}
                                        className={`direct-social-link ${social.className}`}
                                    >
                                        <Icon size={21} />
                                        <span>{social.name}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                )}

                <div className="direct-enquiry-heading">
                    <span className="direct-enquiry-eyebrow">
                        INTERNATIONAL BUYER ENQUIRIES
                    </span>

                    <h2>
                        Let's Discuss Your
                        <span> Requirements.</span>
                    </h2>

                    <p>
                        Connect directly with our export team for
                        product quotations, bulk orders, packaging
                        and international supply partnerships.
                    </p>

                    {context.product && (
                        <p className="direct-enquiry-product">
                            Selected product: {context.product}
                        </p>
                    )}
                </div>

                <div className="direct-enquiry-grid">

                    <article className="direct-enquiry-card">
                        <div className="direct-enquiry-icon email-icon">
                            <Mail size={30} />
                        </div>

                        <h3>Email Enquiry</h3>

                        <p>
                            Share your detailed product and shipment
                            requirements with our export team.
                        </p>

                        <a
                            className="direct-enquiry-contact"
                            href={emailLink}
                        >
                            {contactDetails.email}
                        </a>

                        <a
                            href={emailLink}
                            className="direct-enquiry-button email-button"
                        >
                            Send Email Enquiry
                            <ArrowUpRight size={19} />
                        </a>
                    </article>

                    {whatsappLink && (
                        <article className="direct-enquiry-card">
                            <div className="direct-enquiry-icon whatsapp-icon">
                                <MessageCircle size={30} />
                            </div>

                            <h3>WhatsApp Enquiry</h3>

                            <p>
                                Connect with us directly to discuss product
                                availability, quotations and business
                                requirements.
                            </p>

                            <span className="direct-enquiry-contact">
                                International Buyer Support
                            </span>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="direct-enquiry-button whatsapp-button"
                            >
                                Chat on WhatsApp
                                <ArrowUpRight size={19} />
                            </a>
                        </article>
                    )}

                </div>
            </div>
        </section>
    );
}