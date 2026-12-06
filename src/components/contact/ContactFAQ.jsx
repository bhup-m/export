
import {
  useId,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  Search,
  SearchX,
  X,
  Plus,
  Minus,
  MessagesSquare,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  faqCategories,
  contactFAQs,
  getFAQCategory,
  getFilteredFAQs,
  getFAQCategoryCount,
} from "../../data/contactFAQs";

import { contactDetails } from "../../data/contactDetails";
import { ROUTES } from "../../data/navigation";

import "./ContactFAQ.css";

/* ========================================
   INDIVIDUAL FAQ ITEM
======================================== */

function FAQItem({
  faq,
  isOpen,
  onToggle,
}) {
  const itemId = useId();

  const buttonId = `${itemId}-button`;
  const answerId = `${itemId}-answer`;

  const category =
    getFAQCategory(faq.category);

  return (
    <article
      className={`cf-item ${
        isOpen ? "cf-item-open" : ""
      }`}
    >
      <h3 className="cf-question-heading">
        <button
          type="button"
          id={buttonId}
          className="cf-question-button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
        >
          <span className="cf-question-content">
            <span className="cf-question-category">
              {category?.label}
            </span>

            <span className="cf-question-text">
              {faq.question}
            </span>
          </span>

          <span
            className="cf-question-icon"
            aria-hidden="true"
          >
            {isOpen ? (
              <Minus size={20} />
            ) : (
              <Plus size={20} />
            )}
          </span>
        </button>
      </h3>

      <div
        id={answerId}
        className="cf-answer"
        hidden={!isOpen}
      >
        <p>{faq.answer}</p>
      </div>
    </article>
  );
}

/* ========================================
   CONTACT FAQ SECTION
======================================== */

export default function ContactFAQ() {
  const searchId = useId();

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [openFAQ, setOpenFAQ] =
    useState(contactFAQs[0]?.id ?? null);

  const filteredFAQs = getFilteredFAQs({
    category: activeCategory,
    search: searchQuery,
  });

  /* ========================================
     EVENT HANDLERS
  ======================================== */

  function handleCategoryChange(categoryId) {
    setActiveCategory(categoryId);
    setOpenFAQ(null);
  }

  function handleSearchChange(event) {
    setSearchQuery(event.target.value);
    setOpenFAQ(null);
  }

  function handleClearSearch() {
    setSearchQuery("");
    setOpenFAQ(null);
  }

  function handleResetFilters() {
    setActiveCategory("all");
    setSearchQuery("");
    setOpenFAQ(null);
  }

  function handleToggleFAQ(faqId) {
    setOpenFAQ((currentFAQ) =>
      currentFAQ === faqId
        ? null
        : faqId
    );
  }

  return (
    <section
      className="contact-faq section"
      id="frequently-asked-questions"
      aria-labelledby="contact-faq-title"
    >
      <div className="container">

        {/* Section Heading */}

        <div className="cf-heading">
          <span className="cf-eyebrow">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 id="contact-faq-title">
            Answers That Build{" "}
            <span>Confidence.</span>
          </h2>

          <p>
            Find answers to common questions
            about agricultural sourcing,
            product requirements, quotations
            and international business
            opportunities.
          </p>

          <div
            className="cf-heading-accent"
            aria-hidden="true"
          />
        </div>

        <div className="cf-content">

          {/* FAQ Search */}

          <div className="cf-search">
            <label
              htmlFor={searchId}
              className="cf-sr-only"
            >
              Search frequently asked questions
            </label>

            <Search
              size={21}
              className="cf-search-icon"
              aria-hidden="true"
            />

            <input
              id={searchId}
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search frequently asked questions..."
              autoComplete="off"
            />

            {searchQuery && (
              <button
                type="button"
                className="cf-clear-search"
                aria-label="Clear FAQ search"
                onClick={handleClearSearch}
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* FAQ Category Filters */}

          <div
            className="cf-category-filters"
            role="group"
            aria-label="Filter questions by category"
          >
            {faqCategories.map((category) => {
              const Icon = category.icon;

              const isActive =
                activeCategory === category.id;

              return (
                <button
                  type="button"
                  key={category.id}
                  className={`cf-category-button ${
                    isActive
                      ? "cf-category-active"
                      : ""
                  }`}
                  aria-pressed={isActive}
                  onClick={() =>
                    handleCategoryChange(
                      category.id
                    )
                  }
                >
                  <Icon
                    size={17}
                    aria-hidden="true"
                  />

                  <span>{category.label}</span>

                  <span
                    className="cf-category-count"
                    aria-label={`${getFAQCategoryCount(
                      category.id
                    )} total questions`}
                  >
                    {getFAQCategoryCount(
                      category.id
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results Summary */}

          <div className="cf-results-summary">
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              Showing{" "}
              <strong>
                {filteredFAQs.length}
              </strong>{" "}
              of {contactFAQs.length} questions
            </p>

            {(activeCategory !== "all" ||
              searchQuery) && (
              <button
                type="button"
                className="cf-reset-filters"
                onClick={handleResetFilters}
              >
                Clear filters
              </button>
            )}
          </div>

          {/* FAQ Accordion */}

          {filteredFAQs.length > 0 ? (
            <div className="cf-accordion">
              {filteredFAQs.map((faq) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openFAQ === faq.id}
                  onToggle={() =>
                    handleToggleFAQ(faq.id)
                  }
                />
              ))}
            </div>
          ) : (
            <div className="cf-empty-state">
              <div className="cf-empty-icon">
                <SearchX
                  size={34}
                  aria-hidden="true"
                />
              </div>

              <h3>No Matching Questions</h3>

              <p>
                Try a different search term
                or select another category.
              </p>

              <button
                type="button"
                className="cf-empty-button"
                onClick={handleResetFilters}
              >
                View All Questions
              </button>
            </div>
          )}

          {/* Business Enquiry CTA */}

          <div className="cf-contact-cta">
            <div
              className="cf-cta-decoration"
              aria-hidden="true"
            />

            <div className="cf-cta-icon">
              <MessagesSquare
                size={30}
                aria-hidden="true"
              />
            </div>

            <div className="cf-cta-content">
              <span className="cf-cta-eyebrow">
                LET'S CONNECT
              </span>

              <h3>Still Have Questions?</h3>

              <p>
                Every business requirement
                is different. Connect with us
                to discuss your specific
                agricultural sourcing needs.
              </p>
            </div>

            <div className="cf-cta-actions">
              <Link
                to={ROUTES.BUYER_ENQUIRY}
                className="cf-cta-primary"
              >
                Send a Business Enquiry

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={`mailto:${contactDetails.email}`}
                className="cf-cta-email"
              >
                <Mail
                  size={17}
                  aria-hidden="true"
                />

                {contactDetails.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
