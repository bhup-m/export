
import { Link } from "react-router-dom";

import {
  MapPin,
  Sprout,
  Globe2,
  Mail,
  Monitor,
  ArrowUpRight,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { contactDetails } from "../../data/contactDetails";

import {
  businessLocation,
  businessInformation,
  businessLocationStrengths,
  getBusinessLocationMapUrl,
} from "../../data/businessInformation";

import { ROUTES } from "../../data/navigation";

import contactLocationImage from "../../assets/images/contact/contact-location.jpg";

import "./ContactLocation.css";

/* ========================================
   BUSINESS INFORMATION ROW
======================================== */

function BusinessInformationItem({
  icon: Icon,
  label,
  value,
  href,
}) {
  return (
    <div className="cl-business-item">
      <div className="cl-business-item-icon">
        <Icon
          size={21}
          aria-hidden="true"
        />
      </div>

      <div className="cl-business-item-content">
        <dt>{label}</dt>

        <dd>
          {href ? (
            <a href={href}>
              {value}
            </a>
          ) : (
            value
          )}
        </dd>
      </div>
    </div>
  );
}

/* ========================================
   LOCATION STRENGTH CARD
======================================== */

function LocationStrengthCard({
  icon: Icon,
  title,
  description,
  index,
}) {
  const shouldReduceMotion =
    useReducedMotion();

  return (
    <motion.article
      className="cl-strength-card"
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 20,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion
          ? 0
          : 0.45,

        delay: shouldReduceMotion
          ? 0
          : index * 0.1,
      }}
    >
      <div className="cl-strength-icon">
        <Icon
          size={27}
          aria-hidden="true"
        />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </motion.article>
  );
}

/* ========================================
   CONTACT LOCATION
======================================== */

export default function ContactLocation() {
  const shouldReduceMotion =
    useReducedMotion();

  const mapUrl =
    getBusinessLocationMapUrl();

  const businessItems = [
    {
      id: "location",

      icon: MapPin,

      label: "Business Location",

      value: businessLocation.fullLocation,
    },

    {
      id: "heritage",

      icon: Sprout,

      label: "Agricultural Heritage",

      value: businessInformation.heritage,
    },

    {
      id: "business-focus",

      icon: Globe2,

      label: "Business Focus",

      value: businessInformation.businessFocus,
    },

    {
      id: "email",

      icon: Mail,

      label: "Business Email",

      value: contactDetails.email,

      href: `mailto:${contactDetails.email}`,
    },

    {
      id: "website",

      icon: Monitor,

      label: "Website",

      value: contactDetails.website,
    },
  ];

  return (
    <section
      className="contact-location section"
      id="business-location"
      aria-labelledby="contact-location-title"
    >
      <div className="container">
        {/* Section Heading */}

        <motion.div
          className="cl-heading"
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: shouldReduceMotion
              ? 0
              : 0.5,
          }}
        >
          <span className="cl-eyebrow">
            {businessInformation.eyebrow}
          </span>

          <h2 id="contact-location-title">
            {businessInformation.title}{" "}

            <span>
              {businessInformation.highlight}
            </span>
          </h2>

          <p>
            {businessInformation.description}
          </p>

          <div
            className="cl-heading-accent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Main Location Layout */}

        <div className="cl-main-grid">
          {/* Location Image Card */}

          <motion.article
            className="cl-location-card"
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 24,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: shouldReduceMotion
                ? 0
                : 0.5,
            }}
          >
            <div className="cl-location-image">
              <img
                src={contactLocationImage}
                alt="Illustrative agricultural landscape in India"
                loading="lazy"
              />

              <div
                className="cl-image-overlay"
                aria-hidden="true"
              />

              <div className="cl-image-badge">
                <MapPin
                  size={17}
                  aria-hidden="true"
                />

                ROOTED IN INDIA
              </div>

              <span className="cl-image-caption">
                {businessInformation.imageCaption}
              </span>
            </div>

            <div className="cl-location-content">
              <div className="cl-location-title">
                <div className="cl-location-icon">
                  <MapPin
                    size={28}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3>
                    {businessLocation.title}
                  </h3>

                  <p>
                    {businessLocation.subtitle}
                  </p>
                </div>
              </div>

              <p className="cl-location-description">
                Our agricultural business roots
                are in Maharashtra, India, with
                a vision to explore sourcing
                and international trade
                opportunities.
              </p>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cl-map-button"
              >
                Explore Location on Google Maps

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </a>

              <span className="cl-map-caption">
                Opens the regional location
                in Google Maps.
              </span>
            </div>
          </motion.article>

          {/* Business Information Card */}

          <motion.article
            className="cl-business-card"
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 24,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: shouldReduceMotion
                ? 0
                : 0.5,

              delay: shouldReduceMotion
                ? 0
                : 0.1,
            }}
          >
            <span className="cl-eyebrow">
              BUSINESS INFORMATION
            </span>

            <h3 className="cl-business-name">
              {contactDetails.companyName}
            </h3>

            <p className="cl-business-description">
              Connecting agricultural sourcing
              experience with a forward-looking
              international business vision.
            </p>

            <dl className="cl-business-list">
              {businessItems.map((item) => (
                <BusinessInformationItem
                  key={item.id}
                  {...item}
                />
              ))}
            </dl>

            <Link
              to={ROUTES.ABOUT}
              className="cl-about-link"
            >
              Discover Our Company

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </motion.article>
        </div>

        {/* Business Location Strengths */}

        <div className="cl-strengths-grid">
          {businessLocationStrengths.map(
            (strength, index) => (
              <LocationStrengthCard
                key={strength.id}
                {...strength}
                index={index}
              />
            )
          )}
        </div>

        {/* Location Transparency Note */}

        <div className="cl-location-note">
          <Info
            size={20}
            aria-hidden="true"
          />

          <p>
            {businessInformation.locationNote}
          </p>
        </div>
      </div>
    </section>
  );
}
