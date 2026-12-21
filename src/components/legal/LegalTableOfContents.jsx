
import {
  useId,
  useState,
} from "react";

import {
  List,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import "./LegalTableOfContents.css";

export default function LegalTableOfContents({
  sections,
  activeSection,
  onSectionSelect,
}) {
  const navigationId = useId();

  const [isMobileOpen, setIsMobileOpen] =
    useState(false);

  function handleSectionClick(event, sectionId) {
    event.preventDefault();

    onSectionSelect(sectionId);

    setIsMobileOpen(false);
  }

  return (
    <nav
      className="legal-toc"
      aria-label="Legal document contents"
    >
      {/* Desktop Heading */}

      <div className="ltoc-desktop-heading">
        <List
          size={20}
          aria-hidden="true"
        />

        <span>On This Page</span>
      </div>

      {/* Mobile Toggle */}

      <button
        type="button"
        className="ltoc-mobile-toggle"
        aria-expanded={isMobileOpen}
        aria-controls={navigationId}
        onClick={() =>
          setIsMobileOpen((current) => !current)
        }
      >
        <span className="ltoc-mobile-label">
          <List
            size={20}
            aria-hidden="true"
          />

          Table of Contents
        </span>

        <ChevronDown
          size={19}
          aria-hidden="true"
          className={
            isMobileOpen
              ? "ltoc-chevron-open"
              : ""
          }
        />
      </button>

      {/* Navigation Items */}

      <ol
        id={navigationId}
        className={`ltoc-list ${
          isMobileOpen
            ? "ltoc-list-open"
            : ""
        }`}
      >
        {sections.map((section, index) => {
          const isActive =
            activeSection === section.id;

          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`ltoc-link ${
                  isActive
                    ? "ltoc-link-active"
                    : ""
                }`}
                aria-current={
                  isActive
                    ? "location"
                    : undefined
                }
                onClick={(event) =>
                  handleSectionClick(
                    event,
                    section.id
                  )
                }
              >
                <span className="ltoc-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

                <span className="ltoc-label">
                  {section.title}
                </span>

                {isActive && (
                  <ChevronRight
                    size={15}
                    aria-hidden="true"
                  />
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
