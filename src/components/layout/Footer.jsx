
import { Link } from "react-router-dom";
import sharangaEmblemLight from "../../assets/images/brand/sharanga-emblem-light.webp";
import {
    ArrowUpRight,
    ArrowRight,
    ChevronRight,
    Mail,
    MapPin,
    Globe2,
    //   Linkedin,
    //   Instagram,
    //   Facebook,
    MessageCircle,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
} from "react-icons/fa";

import {
    ROUTES,
    footerLinks,
    legalLinks,
    getProductDetailsUrl,
} from "../../data/navigation";

import { getActiveProducts } from "../../data/products";

import { contactDetails } from "../../data/contactDetails";

import "./Footer.css";

/* ========================================
   SOCIAL MEDIA CONFIGURATION
======================================== */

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

/* ========================================
   FOOTER COMPONENT
======================================== */

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const {
        companyName,
        email,
        website,
        location,
        whatsapp,
        socialLinks = {},
    } = contactDetails;

    const footerProducts =
        getActiveProducts().slice(0, 6);

    const locationText = [
        location?.city,
        location?.district,
        location?.state,
        location?.country,
    ]
        .filter(Boolean)
        .join(", ");

    /* ======================================
       ACTIVE SOCIAL MEDIA LINKS
    ====================================== */

    const activeSocialLinks = socialPlatforms
        .map((platform) => ({
            ...platform,
            href: socialLinks[platform.id]?.trim(),
        }))
        .filter((platform) =>
            platform.href?.startsWith("https://")
        );

    /* ======================================
       WHATSAPP CONFIGURATION
    ====================================== */

    const whatsappNumber = String(
        whatsapp || ""
    ).replace(/\D/g, "");

    const whatsappUrl =
        /^[1-9]\d{7,14}$/.test(whatsappNumber)
            ? `https://wa.me/${whatsappNumber}`
            : "";

    const hasSocialLinks =
        activeSocialLinks.length > 0 ||
        Boolean(whatsappUrl);

    return (
        <footer className="sge-footer">

            {/* ==================================
          FOOTER TOP CTA
      ================================== */}

            <div className="footer-top">
                <div className="container footer-top-inner">

                    <div className="footer-top-content">

                        <span className="footer-eyebrow">
                            BUILDING GLOBAL PARTNERSHIPS
                        </span>

                        <h2>
                            Let's Grow
                            <span> Together.</span>
                        </h2>

                        <p>
                            Connecting Indian agricultural
                            sourcing opportunities with
                            international business partners.
                        </p>

                    </div>

                    <Link
                        to={ROUTES.CONTACT}
                        className="footer-cta-button"
                    >
                        Let's Do Business

                        <ArrowUpRight
                            size={19}
                            aria-hidden="true"
                        />
                    </Link>

                </div>
            </div>

            {/* ==================================
          MAIN FOOTER
      ================================== */}

            <div className="footer-main">
                <div className="container footer-grid">

                    {/* ==================================
              COLUMN 1 — BRAND INFORMATION
          ================================== */}

                    <div className="footer-brand-column">

                        <Link
                            to={ROUTES.HOME}
                            className="footer-brand-identity"
                            aria-label="Sharanga Exports Homepage"
                        >
                            <img
                                src={sharangaEmblemLight}
                                alt=""
                                width={76}
                                height={60}
                                className="footer-brand-emblem"
                            />

                            <div className="footer-brand-wordmark">
                                <span className="footer-brand-name">
                                    SHARANGA
                                </span>

                                <span className="footer-brand-subtitle">
                                    EXPORTS
                                </span>
                            </div>
                        </Link>

                        <p className="footer-brand-description">
                            Rooted in India's agricultural
                            heritage, Sharanga Exports
                            is focused on connecting quality
                            agricultural produce with global
                            business opportunities through
                            responsible sourcing and trusted
                            partnerships.
                        </p>

                        <div className="footer-brand-tagline">
                            <span />

                            From Indian Farms.
                            To Global Opportunities.
                        </div>

                        {/* Social Media */}

                        {hasSocialLinks && (
                            <div className="footer-social-section">

                                <span className="footer-social-label">
                                    CONNECT WITH US
                                </span>

                                <div className="footer-social-links">

                                    {activeSocialLinks.map(
                                        (platform) => {
                                            const Icon = platform.icon;

                                            return (
                                                <a
                                                    key={platform.id}
                                                    href={platform.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="footer-social-link"
                                                    aria-label={`${platform.label} (opens in a new tab)`}
                                                >
                                                    <Icon
                                                        size={18}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            );
                                        }
                                    )}

                                    {whatsappUrl && (
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer-social-link"
                                            aria-label="WhatsApp (opens in a new tab)"
                                        >
                                            <FaWhatsapp
                                                size={19}
                                                aria-hidden="true"
                                            />
                                        </a>
                                    )}

                                </div>
                            </div>
                        )}

                    </div>

                    {/* ==================================
              COLUMN 2 — QUICK LINKS
          ================================== */}

                    <div className="footer-column">

                        <h3 className="footer-column-heading">
                            Quick Links
                        </h3>

                        <div
                            className="footer-heading-accent"
                            aria-hidden="true"
                        />

                        <nav aria-label="Footer quick links">

                            <ul className="footer-link-list">

                                {footerLinks.map((item) => (
                                    <li key={item.href}>

                                        <Link
                                            to={item.href}
                                            className="footer-nav-link"
                                        >
                                            <ChevronRight
                                                size={14}
                                                aria-hidden="true"
                                            />

                                            <span>{item.label}</span>
                                        </Link>

                                    </li>
                                ))}

                            </ul>

                        </nav>

                    </div>

                    {/* ==================================
              COLUMN 3 — OUR PRODUCTS
          ================================== */}

                    <div className="footer-column">

                        <h3 className="footer-column-heading">
                            Our Products
                        </h3>

                        <div
                            className="footer-heading-accent"
                            aria-hidden="true"
                        />

                        <nav aria-label="Footer product links">

                            <ul className="footer-link-list">

                                {footerProducts.map((product) => (
                                    <li key={product.id}>

                                        <Link
                                            to={getProductDetailsUrl(
                                                product.slug
                                            )}
                                            className="footer-nav-link"
                                        >
                                            <ChevronRight
                                                size={14}
                                                aria-hidden="true"
                                            />

                                            <span>{product.name}</span>
                                        </Link>

                                    </li>
                                ))}

                            </ul>

                        </nav>

                        <Link
                            to={ROUTES.PRODUCTS}
                            className="footer-view-products"
                        >
                            View All Products

                            <ArrowRight
                                size={15}
                                aria-hidden="true"
                            />
                        </Link>

                    </div>

                    {/* ==================================
              COLUMN 4 — CONTACT INFORMATION
          ================================== */}

                    <div className="footer-column footer-contact-column">

                        <h3 className="footer-column-heading">
                            Contact Us
                        </h3>

                        <div
                            className="footer-heading-accent"
                            aria-hidden="true"
                        />

                        <address className="footer-contact-list">

                            {/* Location */}

                            {locationText && (
                                <div className="footer-contact-item">

                                    <div className="footer-contact-icon">
                                        <MapPin
                                            size={19}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="footer-contact-content">

                                        <span className="footer-contact-label">
                                            Business Location
                                        </span>

                                        <p>{locationText}</p>

                                    </div>

                                </div>
                            )}

                            {/* Email */}

                            {email && (
                                <div className="footer-contact-item">

                                    <div className="footer-contact-icon">
                                        <Mail
                                            size={19}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="footer-contact-content">

                                        <span className="footer-contact-label">
                                            Email Address
                                        </span>

                                        <a href={`mailto:${email}`}>
                                            {email}
                                        </a>

                                    </div>

                                </div>
                            )}

                            {/* Website */}

                            {website && (
                                <div className="footer-contact-item">

                                    <div className="footer-contact-icon">
                                        <Globe2
                                            size={19}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="footer-contact-content">

                                        <span className="footer-contact-label">
                                            Website
                                        </span>

                                        <Link to={ROUTES.HOME}>
                                            {website}
                                        </Link>

                                    </div>

                                </div>
                            )}

                            {/* WhatsApp */}

                            {whatsappUrl && (
                                <div className="footer-contact-item">

                                    <div className="footer-contact-icon">
                                        <MessageCircle
                                            size={19}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="footer-contact-content">

                                        <span className="footer-contact-label">
                                            WhatsApp
                                        </span>

                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            +{whatsappNumber}
                                        </a>

                                    </div>

                                </div>
                            )}

                        </address>

                        <Link
                            to={ROUTES.CONTACT}
                            className="footer-contact-action"
                        >
                            Get in Touch

                            <ArrowUpRight
                                size={15}
                                aria-hidden="true"
                            />
                        </Link>

                    </div>

                </div>
            </div>

            {/* ==================================
          FOOTER BOTTOM — COPYRIGHT & LEGAL
      ================================== */}

            <div className="footer-bottom">

                <div className="container footer-bottom-inner">

                    <p className="footer-copyright">
                        © {currentYear} {companyName}.
                        All rights reserved.
                    </p>

                    <nav
                        className="footer-legal-navigation"
                        aria-label="Legal navigation"
                    >
                        {legalLinks.map((item) => (
                            <Link
                                key={item.href}
                                to={item.href}
                                className="footer-legal-link"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                </div>

            </div>

        </footer>
    );
}
