
import {
  useEffect,
  useRef,
  useState,
} from "react";

// import { Link } from "react-router-dom";

import {
  ShieldCheck,
  CalendarDays,
  FileText,
  Mail,
  ArrowUpRight,
  Info,
} from "lucide-react";

import Breadcrumb from "../common/Breadcrumb";
import LegalTableOfContents from "./LegalTableOfContents";
import LegalSection from "./LegalSection";

import { legalDetails } from "../../data/legalDetails";
import { ROUTES } from "../../data/navigation";

import "./LegalPageLayout.css";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

/* ========================================
   DATE FORMATTER
======================================== */

function formatLegalDate(value) {
  if (!value) {
    return "To be confirmed";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "To be confirmed";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/* ========================================
   LEGAL PAGE LAYOUT
======================================== */

export default function LegalPageLayout({
  document,
  icon: Icon = ShieldCheck,
}) {
  const contentRef = useRef(null);

  const sections = document.sections;

  const [activeSection, setActiveSection] =
    useState(sections[0]?.id ?? "");

  const location = useLocation();
  const navigate = useNavigate();
  /* ========================================
     ACTIVE SECTION TRACKING
  ======================================== */

  useEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return undefined;
    }

    const sectionElements = Array.from(
      content.querySelectorAll(
        "[data-legal-section]"
      )
    );

    if (!sectionElements.length) {
      return undefined;
    }

    let frameId = null;

    function updateActiveSection() {
      const activationOffset = 150;

      let currentSection =
        sectionElements[0].id;

      for (const element of sectionElements) {
        if (
          element.getBoundingClientRect().top <=
          activationOffset
        ) {
          currentSection = element.id;
        } else {
          break;
        }
      }

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        documentElementHeight() - 5;

      if (atPageBottom) {
        currentSection =
          sectionElements[
            sectionElements.length - 1
          ].id;
      }

      setActiveSection(currentSection);
    }

    function documentElementHeight() {
      return window.document.documentElement
        .scrollHeight;
    }

    function handleScroll() {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(
        () => {
          updateActiveSection();
          frameId = null;
        }
      );
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [sections]);

  /* ========================================
     SECTION NAVIGATION
  ======================================== */

  
function handleSectionSelect(sectionId) {
  const target =
    window.document.getElementById(sectionId);

  if (
    !target ||
    !contentRef.current?.contains(target)
  ) {
    return;
  }

  const nextHash =
    `#${encodeURIComponent(sectionId)}`;

  setActiveSection(sectionId);

  if (location.hash === nextHash) {
    const prefersReducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    window.requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: prefersReducedMotion
          ? "instant"
          : "smooth",
        block: "start",
      });
    });

    return;
  }

  navigate(
    {
      pathname: location.pathname,
      search: location.search,
      hash: nextHash,
    },
    {
      replace: true,
    }
  );
}


  const metadata = document.metadata;

  const isDraft =
    metadata.status !== "published";

  return (
    <div className="legal-page">

      {/* ===================================
          LEGAL HERO
      =================================== */}

      <section
        className="lp-hero"
        aria-labelledby="legal-page-title"
      >
        <div
          className="lp-hero-decoration"
          aria-hidden="true"
        />

        <div className="container lp-hero-inner">
          <Breadcrumb
            items={[
              {
                label: document.title,
              },
            ]}
          />

          <div className="lp-hero-icon">
            <Icon
              size={32}
              aria-hidden="true"
            />
          </div>

          <span className="lp-eyebrow">
            SHARANGA GLOBAL EXPORTS
          </span>

          <h1 id="legal-page-title">
            {document.heading}

            {document.highlight && (
              <span>{document.highlight}</span>
            )}
          </h1>

          <p>{document.description}</p>

          <div
            className="lp-hero-accent"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* ===================================
          LEGAL DOCUMENT
      =================================== */}

      <div className="section lp-body">
        <div className="container lp-layout">

          {/* Sidebar */}

          <aside className="lp-sidebar">
            <LegalTableOfContents
              sections={sections}
              activeSection={activeSection}
              onSectionSelect={
                handleSectionSelect
              }
            />

            <div className="lp-sidebar-contact">
              <Mail
                size={24}
                aria-hidden="true"
              />

              <h2>Have a Question?</h2>

              <p>
                Contact us for clarification
                regarding this document.
              </p>

              <a
                href={`mailto:${legalDetails.contactEmail}`}
              >
                {legalDetails.contactEmail}
              </a>
            </div>
          </aside>

          {/* Main Content */}

          <article
            className="lp-document"
            aria-label={document.title}
          >
            <header className="lp-document-header">
              <div className="lp-document-title">
                <FileText
                  size={24}
                  aria-hidden="true"
                />

                <span>{document.title}</span>
              </div>

              <div className="lp-metadata">
                <div className="lp-metadata-item">
                  <FileText
                    size={16}
                    aria-hidden="true"
                  />

                  <div>
                    <span>Version</span>

                    <strong>
                      {metadata.version}
                    </strong>
                  </div>
                </div>

                <div className="lp-metadata-item">
                  <CalendarDays
                    size={16}
                    aria-hidden="true"
                  />

                  <div>
                    <span>Effective Date</span>

                    <strong>
                      {formatLegalDate(
                        metadata.effectiveDate
                      )}
                    </strong>
                  </div>
                </div>

                <div className="lp-metadata-item">
                  <CalendarDays
                    size={16}
                    aria-hidden="true"
                  />

                  <div>
                    <span>Last Updated</span>

                    <strong>
                      {formatLegalDate(
                        metadata.lastUpdated
                      )}
                    </strong>
                  </div>
                </div>
              </div>
            </header>

            {/* Draft Status */}

            {isDraft && (
              <div className="lp-draft-notice">
                <Info
                  size={21}
                  aria-hidden="true"
                />

                <div>
                  <strong>
                    Draft Document
                  </strong>

                  <p>
                    This document is under
                    preparation and review.
                    It has not been finalized
                    for public use.
                  </p>
                </div>
              </div>
            )}

            {/* Dynamic Legal Sections */}

            <div
              className="lp-sections"
              ref={contentRef}
            >
              {sections.map((section, index) => (
                <LegalSection
                  key={section.id}
                  section={section}
                  index={index}
                />
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* ===================================
          CONTACT CTA
      =================================== */}

      <section
        className="lp-contact-cta"
        aria-labelledby="legal-contact-title"
      >
        <div className="container lp-cta-inner">
          <div className="lp-cta-icon">
            <Mail
              size={30}
              aria-hidden="true"
            />
          </div>

          <div className="lp-cta-content">
            <span>
              TRANSPARENCY & COMMUNICATION
            </span>

            <h2 id="legal-contact-title">
              Need Further Clarification?
            </h2>

            <p>
              Connect with Sharanga Global
              Exports regarding our website
              policies or business information.
            </p>
          </div>

          <Link
            to={ROUTES.CONTACT}
            className="lp-cta-button"
          >
            Contact Us

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
