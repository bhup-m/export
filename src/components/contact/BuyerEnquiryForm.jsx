
import { useId } from "react";

import {
  PackageCheck,
  Truck,
  Globe2,
  Handshake,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Mail,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import useEnquiryForm from "../../hooks/useEnquiryForm";

import { contactDetails } from "../../data/contactDetails";

import contactBusinessImage from "../../assets/images/contact/contact-business.jpg";

import "./BuyerEnquiryForm.css";

const enquiryBenefits = [
  {
    id: "quotation",
    icon: PackageCheck,
    title: "Product Quotations",
    description:
      "Discuss product specifications, pricing and availability.",
  },
  {
    id: "bulk",
    icon: Truck,
    title: "Bulk Supply Requirements",
    description:
      "Explore commercial quantities and packaging preferences.",
  },
  {
    id: "international",
    icon: Globe2,
    title: "International Sourcing",
    description:
      "Share your destination-specific agricultural requirements.",
  },
  {
    id: "partnership",
    icon: Handshake,
    title: "Long-Term Partnerships",
    description:
      "Explore opportunities for ongoing business collaboration.",
  },
];

function FormField({
  id,
  label,
  required = false,
  error,
  fullWidth = false,
  children,
}) {
  return (
    <div
      className={`bef-field ${
        fullWidth ? "bef-field-full" : ""
      }`}
    >
      <label htmlFor={id}>
        {label}

        {required && (
          <span
            className="bef-required"
            aria-hidden="true"
          >
            {" "}*
          </span>
        )}
      </label>

      {children}

      {error && (
        <span
          id={`${id}-error`}
          className="bef-field-error"
        >
          {error.message}
        </span>
      )}
    </div>
  );
}

export default function BuyerEnquiryForm({
  sectionId = "buyer-enquiry",
  showIntroduction = true,
}) {
  const formId = useId();
  const shouldReduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    submissionStatus,
    countries,
    productOptions,
    quantityUnits,
    enquiryTypes,
    validationRules,
    onSubmit,
    onInvalid,
  } = useEnquiryForm();

  const fieldId = (name) =>
    `${formId}-${name}`;

  const fieldAccessibility = (name) => ({
    id: fieldId(name),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name]
      ? `${fieldId(name)}-error`
      : undefined,
  });

  return (
    <section
      className="buyer-enquiry-section section"
      id={sectionId}
      aria-labelledby={`${formId}-heading`}
    >
      <div className="container">
        <div
          className={`bef-layout ${
            !showIntroduction
              ? "bef-layout-single"
              : ""
          }`}
        >
          {/* Business Introduction */}
          {showIntroduction && (
            <motion.div
              className="bef-introduction"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 24 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: shouldReduceMotion
                  ? 0
                  : 0.5,
              }}
            >
              <span className="bef-eyebrow">
                INTERNATIONAL BUSINESS ENQUIRIES
              </span>

              <h2>
                Your Requirements.

                <span>
                  Our Shared Opportunity.
                </span>
              </h2>

              <p className="bef-intro-description">
                Share your agricultural sourcing
                requirements with Sharanga Global
                Exports to explore potential supply
                arrangements aligned with your
                business needs.
              </p>

              <div className="bef-intro-image">
                <img
                  src={contactBusinessImage}
                  alt="Fresh agricultural produce prepared for selection and sourcing"
                  loading="lazy"
                />

                <span className="bef-image-caption">
                  Illustrative agricultural imagery
                </span>
              </div>

              <div className="bef-benefits">
                {enquiryBenefits.map(
                  ({
                    id,
                    icon: Icon,
                    title,
                    description,
                  }) => (
                    <article
                      className="bef-benefit"
                      key={id}
                    >
                      <div className="bef-benefit-icon">
                        <Icon
                          size={24}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                    </article>
                  )
                )}
              </div>

              <div className="bef-direct-contact">
                <Mail
                  size={23}
                  aria-hidden="true"
                />

                <div>
                  <span>
                    Prefer to contact us directly?
                  </span>

                  <a
                    href={`mailto:${contactDetails.email}`}
                  >
                    {contactDetails.email}
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {/* Business Enquiry Form */}
          <motion.div
            className="bef-form-card"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 24 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: shouldReduceMotion
                ? 0
                : 0.5,
            }}
          >
            <div className="bef-form-heading">
              <span className="bef-eyebrow">
                LET'S DO BUSINESS
              </span>

              <h2 id={`${formId}-heading`}>
                Business Enquiry
              </h2>

              <p>
                Tell us about your business and
                agricultural sourcing requirements.
              </p>

              <span className="bef-required-note">
                Fields marked with * are required.
              </span>
            </div>

            <form
              className="bef-form"
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              noValidate
              aria-busy={isSubmitting}
            >
              <fieldset
                className="bef-fieldset"
                disabled={isSubmitting}
              >
                <legend className="bef-sr-only">
                  Business enquiry details
                </legend>

                <div className="bef-form-grid">
                  {/* Full Name */}
                  <FormField
                    id={fieldId("fullName")}
                    label="Full Name"
                    required
                    error={errors.fullName}
                  >
                    <input
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      aria-required="true"
                      {...fieldAccessibility("fullName")}
                      {...register("fullName", validationRules.fullName)}
                    />
                  </FormField>

                  {/* Company Name */}
                  <FormField
                    id={fieldId("companyName")}
                    label="Company Name"
                    required
                    error={errors.companyName}
                  >
                    <input
                      type="text"
                      placeholder="Your company name"
                      autoComplete="organization"
                      aria-required="true"
                      {...fieldAccessibility("companyName")}
                      {...register("companyName", validationRules.companyName)}
                    />
                  </FormField>

                  {/* Email */}
                  <FormField
                    id={fieldId("email")}
                    label="Business Email"
                    required
                    error={errors.email}
                  >
                    <input
                      type="email"
                      placeholder="name@company.com"
                      autoComplete="email"
                      aria-required="true"
                      {...fieldAccessibility("email")}
                      {...register("email", validationRules.email)}
                    />
                  </FormField>

                  {/* Phone */}
                  <FormField
                    id={fieldId("phone")}
                    label="Phone / WhatsApp"
                    error={errors.phone}
                  >
                    <input
                      type="tel"
                      placeholder="Contact details"
                      autoComplete="tel"
                      {...fieldAccessibility("phone")}
                      {...register("phone", validationRules.phone)}
                    />
                  </FormField>

                  {/* Destination Country */}
                  <FormField
                    id={fieldId("country")}
                    label="Destination Country"
                    required
                    error={errors.country}
                  >
                    <select
                      aria-required="true"
                      {...fieldAccessibility("country")}
                      {...register("country", validationRules.country)}
                    >
                      <option value="">
                        Select country
                      </option>

                      {countries.map((country) => (
                        <option
                          key={country}
                          value={country}
                        >
                          {country}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  {/* Product */}
                  <FormField
                    id={fieldId("product")}
                    label="Product"
                    required
                    error={errors.product}
                  >
                    <select
                      aria-required="true"
                      {...fieldAccessibility("product")}
                      {...register("product", validationRules.product)}
                    >
                      <option value="">
                        Select product
                      </option>

                      {productOptions.map((product) => (
                        <option
                          key={product}
                          value={product}
                        >
                          {product}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  {/* Quantity */}
                  <FormField
                    id={fieldId("quantity")}
                    label="Required Quantity"
                    required
                    error={errors.quantity}
                  >
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      placeholder="Enter quantity"
                      aria-required="true"
                      {...fieldAccessibility("quantity")}
                      {...register("quantity", validationRules.quantity)}
                    />
                  </FormField>

                  {/* Quantity Unit */}
                  <FormField
                    id={fieldId("unit")}
                    label="Quantity Unit"
                    required
                    error={errors.unit}
                  >
                    <select
                      aria-required="true"
                      {...fieldAccessibility("unit")}
                      {...register("unit", validationRules.unit)}
                    >
                      {quantityUnits.map((unit) => (
                        <option
                          key={unit}
                          value={unit}
                        >
                          {unit}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  {/* Enquiry Type */}
                  <FormField
                    id={fieldId("enquiryType")}
                    label="Enquiry Type"
                    required
                    fullWidth
                    error={errors.enquiryType}
                  >
                    <select
                      aria-required="true"
                      {...fieldAccessibility("enquiryType")}
                      {...register("enquiryType", validationRules.enquiryType)}
                    >
                      {enquiryTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  {/* Additional Requirements */}
                  <FormField
                    id={fieldId("message")}
                    label="Additional Requirements"
                    fullWidth
                    error={errors.message}
                  >
                    <textarea
                      rows={5}
                      placeholder="Share your product specifications, packaging preferences, destination port or other requirements..."
                      {...fieldAccessibility("message")}
                      {...register("message", validationRules.message)}
                    />
                  </FormField>
                </div>

                {/* Consent */}
                <div className="bef-consent">
                  <label
                    className="bef-consent-label"
                    htmlFor={fieldId("consent")}
                  >
                    <input
                      type="checkbox"
                      aria-required="true"
                      {...fieldAccessibility("consent")}
                      {...register("consent", validationRules.consent)}
                    />

                    <span>
                      I consent to the processing of
                      my information for responding
                      to this business enquiry.
                    </span>
                  </label>

                  {errors.consent && (
                    <span
                      id={`${fieldId("consent")}-error`}
                      className="bef-field-error"
                    >
                      {errors.consent.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="bef-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        size={20}
                        className="bef-spinner"
                        aria-hidden="true"
                      />

                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Business Enquiry

                      <Send
                        size={19}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </fieldset>

              {/* Submission Status */}
              {submissionStatus.type !== "idle" && (
                <div
                  className={`bef-status bef-status-${submissionStatus.type}`}
                  role={
                    submissionStatus.type === "error"
                      ? "alert"
                      : "status"
                  }
                  aria-atomic="true"
                >
                  {submissionStatus.type === "success" ? (
                    <CheckCircle2
                      size={22}
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      size={22}
                      aria-hidden="true"
                    />
                  )}

                  <div>
                    <p>{submissionStatus.message}</p>

                    {submissionStatus.type === "error" &&
                      Object.keys(errors).length === 0 && (
                        <a
                        href={`mailto:${contactDetails.email}`}
                        >
                        Contact us by email
                        </a>
                    )}
                  </div>
                </div>
              )}

              <p className="bef-form-note">
                Submitting an enquiry does not
                constitute an order confirmation or
                commitment to supply.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
