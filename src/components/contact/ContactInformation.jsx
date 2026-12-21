
import { Link } from "react-router-dom";

import {
  Mail,
  MapPin,
  Globe2,
  ArrowUpRight,
  Handshake,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { contactDetails } from "../../data/contactDetails";
import { ROUTES } from "../../data/navigation";

import "./ContactInformation.css";

const socialPlatforms = [
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: FaLinkedinIn,
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: FaInstagram,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: FaFacebookF,
  },
];

function ContactInformationCard({
  icon: Icon,
  title,
  description,
  value,
  actionLabel,
  actionHref,
  internal = false,
  index,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="contact-info-card"
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 24 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.1,
      }}
    >
      <div className="contact-info-card-icon">
        <Icon size={28} aria-hidden="true" />
      </div>

      <h3>{title}</h3>

      <p className="contact-info-card-description">
        {description}
      </p>

      <div className="contact-info-card-value">
        {value}
      </div>

      <div className="contact-info-card-footer">
        {internal ? (
          <Link
            to={actionHref}
            className="contact-info-card-link"
          >
            {actionLabel}

            <ArrowUpRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        ) : (
          <a
            href={actionHref}
            className="contact-info-card-link"
          >
            {actionLabel}

            <ArrowUpRight
              size={17}
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ContactInformation() {
  const shouldReduceMotion = useReducedMotion();

  const {
    companyName,
    email,
    location,
    whatsapp,
    socialLinks,
  } = contactDetails;

  const locationText = [
    location?.city,
    location?.district,
    location?.state,
    location?.country,
  ]
    .filter(Boolean)
    .join(", ");

  const whatsappNumber = (whatsapp || "")
    .replace(/\D/g, "");

  const hasWhatsApp =
    /^[1-9]\d{7,14}$/.test(whatsappNumber);

  const activeSocialLinks = socialPlatforms
    .map((platform) => ({
      ...platform,
      href: socialLinks?.[platform.id]?.trim(),
    }))
    .filter((platform) =>
      /^https:\/\//i.test(platform.href || "")
    );

  const contactCards = [
    {
      id: "email",
      icon: Mail,
      title: "Email Us",
      description:
        "For product quotations, agricultural sourcing and general business enquiries.",
      value: email,
      actionLabel: "Send an Email",
      actionHref: `mailto:${email}`,
      internal: false,
    },
    {
      id: "location",
      icon: MapPin,
      title: "Our Location",
      description:
        "Rooted in Maharashtra's agricultural trading community and regional sourcing relationships.",
      value: locationText,
      actionLabel: "Our Agricultural Roots",
      actionHref: ROUTES.FARMERS,
      internal: true,
    },
    {
      id: "international",
      icon: Globe2,
      title: "International Business",
      description:
        "Explore agricultural sourcing opportunities, international markets and long-term partnerships.",
      value: "Global Buyer Enquiries",
      actionLabel: "Discuss Your Requirements",
      actionHref: ROUTES.BUYER_ENQUIRY,
      internal: true,
    },
  ];

  return (
    <section
      className="contact-information section"
      id="contact-information"
      aria-labelledby="contact-information-title"
    >
      <div className="container">
        {/* Section Heading */}
        <motion.div
          className="contact-info-heading"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
          }}
        >
          <span className="contact-info-eyebrow">
            CONNECT WITH US
          </span>

          <h2 id="contact-information-title">
            Let's Start a{" "}
            <span>Conversation.</span>
          </h2>

          <p>
            Explore agricultural sourcing and
            international business opportunities
            with {companyName}.
          </p>

          <div
            className="contact-info-heading-accent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Contact Information Cards */}
        <div className="contact-info-grid">
          {contactCards.map((card, index) => (
            <ContactInformationCard
              key={card.id}
              {...card}
              index={index}
            />
          ))}
        </div>

        {/* Optional Communication Channels */}
        {(hasWhatsApp ||
          activeSocialLinks.length > 0) && (
          <div className="contact-info-channels">
            <div className="contact-info-channels-heading">
              <h3>More Ways to Connect</h3>

              <p>
                Connect through our available
                communication channels.
              </p>
            </div>

            <div className="contact-info-channel-links">
              {hasWhatsApp && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-channel-link"
                >
                 <FaWhatsapp
                  size={20}
                  aria-hidden="true"
                />

                  WhatsApp

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </a>
              )}

              {activeSocialLinks.map(
                ({
                  id,
                  label,
                  icon: Icon,
                  href,
                }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-channel-link"
                  >
                    <Icon
                      size={20}
                      aria-hidden="true"
                    />

                    {label}

                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                    />
                  </a>
                )
              )}
            </div>
          </div>
        )}

        {/* Partnership Information */}
        <div className="contact-info-partnership">
          <div className="contact-info-partnership-icon">
            <Handshake
              size={32}
              aria-hidden="true"
            />
          </div>

          <div className="contact-info-partnership-content">
            <h3>
              Every Great Partnership Starts
              Somewhere.
            </h3>

            <p>
              We welcome enquiries from importers,
              distributors, wholesalers, retailers
              and business partners interested in
              exploring agricultural sourcing
              opportunities.
            </p>
          </div>

          <Link
            to={ROUTES.MARKETS}
            className="contact-info-partnership-link"
          >
            Explore Our Global Markets

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
