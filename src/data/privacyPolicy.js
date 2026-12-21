
import { legalDetails } from "./legalDetails";

/* ========================================
   BUSINESS INFORMATION
======================================== */

const {
  brandName,
  legalEntityName,
  registeredAddress,
  contactEmail,
  website,
  businessLocation,
} = legalDetails;

const businessName =
  legalEntityName || brandName;

const locationText = [
  businessLocation?.city,
  businessLocation?.district,
  businessLocation?.state,
  businessLocation?.country,
]
  .filter(Boolean)
  .join(", ");

/* ========================================
   PRIVACY POLICY DOCUMENT
======================================== */

export const privacyPolicy = {
  title: "Privacy Policy",

  heading: "Your Privacy.",

  highlight: "Our Responsibility.",

  description:
    "Understanding how Sharanga Global Exports handles information, respects privacy and approaches responsible business communication.",

  metadata: legalDetails.privacyPolicy,

  sections: [
    /* ====================================
       01. INTRODUCTION
    ==================================== */

    {
      id: "privacy-introduction",

      title: "Introduction",

      content: [
        {
          type: "paragraph",

          text: `${brandName} respects the privacy of website visitors, prospective buyers, suppliers and business partners. This Privacy Policy describes our approach to collecting, using, sharing and protecting information associated with our website and business communications.`,
        },

        {
          type: "paragraph",

          text: `This website is intended to provide information about agricultural products, sourcing opportunities and prospective international business relationships.`,
        },

        {
          type: "paragraph",

          text: `The business operates under the brand name ${brandName}, with its proposed business location in ${locationText}. Formal legal entity and registration details will be confirmed before this policy is finalized.`,
        },
      ],
    },

    /* ====================================
       02. SCOPE
    ==================================== */

    {
      id: "privacy-scope",

      title: "Scope of This Policy",

      content: [
        {
          type: "paragraph",

          text: "This policy is intended to cover personal information processed in connection with our website and related business communications.",
        },

        {
          type: "list",

          items: [
            "Visitors browsing our website.",
            "Prospective international buyers.",
            "Importers, wholesalers and distributors.",
            "Suppliers and agricultural sourcing partners.",
            "Individuals submitting business enquiries.",
            "Representatives of organizations communicating with us.",
          ],
        },

        {
          type: "paragraph",

          text: "This policy does not govern independent third-party websites or services that may be accessed through external links.",
        },
      ],
    },

    /* ====================================
       03. INFORMATION WE COLLECT
    ==================================== */

    {
      id: "privacy-information-collected",

      title: "Information We Collect",

      content: [
        {
          type: "paragraph",

          text: "Depending on the nature of your interaction with us, we may receive the following categories of information.",
        },

        {
          type: "heading",

          text: "Personal and Business Contact Information",
        },

        {
          type: "list",

          items: [
            "Full name.",
            "Company or organization name.",
            "Business email address.",
            "Telephone or mobile number, if provided.",
            "Country or geographical location provided by you.",
          ],
        },

        {
          type: "heading",

          text: "Business Enquiry Information",
        },

        {
          type: "list",

          items: [
            "Products of interest.",
            "Required quantities and measurement units.",
            "Destination country.",
            "Nature of the business enquiry.",
            "Packaging, quality or sourcing requirements.",
            "Additional messages voluntarily provided by you.",
            "Consent information associated with the enquiry.",
          ],
        },

        {
          type: "heading",

          text: "Technical Information",
        },

        {
          type: "paragraph",

          text: "Website hosting and infrastructure providers may process technical information such as IP addresses, browser information, device information, request timestamps and server logs. The specific information processed will depend on our final hosting configuration.",
        },

        {
          type: "note",

          title: "Information You Should Not Submit",

          text: "Please do not submit passwords, payment card details, government identity documents, confidential credentials or unrelated sensitive personal information through our general enquiry form.",
        },
      ],
    },

    /* ====================================
       04. COLLECTION METHODS
    ==================================== */

    {
      id: "privacy-collection-methods",

      title: "How We Collect Information",

      content: [
        {
          type: "paragraph",

          text: "Information may be provided directly by you or generated through the technical operation of our website.",
        },

        {
          type: "list",

          items: [
            "Business enquiry forms on our website, when operational.",
            "Direct email correspondence.",
            "Business discussions and communications.",
            "Information voluntarily shared by prospective business partners.",
            "Website infrastructure and technical logs, where applicable.",
          ],
        },

        {
          type: "note",

          title: "Current Development Status",

          text: "The online enquiry backend is currently under development. This draft describes intended enquiry processing and does not represent confirmation that production database storage or automated email notifications are operational.",
        },
      ],
    },

    /* ====================================
       05. USE OF INFORMATION
    ==================================== */

    {
      id: "privacy-use-of-information",

      title: "How We Use Information",

      content: [
        {
          type: "paragraph",

          text: "Information received in connection with business enquiries is intended to be used for relevant business and website administration purposes.",
        },

        {
          type: "list",

          items: [
            "Responding to product and business enquiries.",
            "Understanding buyer requirements.",
            "Evaluating agricultural sourcing opportunities.",
            "Preparing quotations and commercial proposals.",
            "Communicating regarding product availability.",
            "Discussing packaging, logistics and destination requirements.",
            "Maintaining relevant business correspondence.",
            "Supporting prospective business partnerships.",
            "Protecting the website against misuse and unauthorized activity.",
            "Meeting applicable legal and regulatory obligations.",
          ],
        },

        {
          type: "paragraph",

          text: "Submitting an enquiry does not automatically constitute consent to unrelated promotional communications. Any future marketing activity must be assessed separately under applicable privacy and communication requirements.",
        },
      ],
    },

    /* ====================================
       06. CONSENT
    ==================================== */

    {
      id: "privacy-consent",

      title: "Consent and Processing Grounds",

      content: [
        {
          type: "paragraph",

          text: "Where consent is required, we intend to request it through clear and understandable notices before processing personal information for the relevant purpose.",
        },

        {
          type: "paragraph",

          text: "Depending on applicable law and the circumstances, personal information may also be processed on another permitted legal ground, such as fulfilling a legal obligation or taking steps connected with a requested business transaction.",
        },

        {
          type: "heading",

          text: "Withdrawal of Consent",
        },

        {
          type: "paragraph",

          text: `Where processing is based on consent, you may request its withdrawal by contacting ${contactEmail}. Withdrawal may affect our ability to respond to or continue a related business enquiry.`,
        },

        {
          type: "paragraph",

          text: "Withdrawal does not automatically invalidate processing that was lawfully carried out before withdrawal, and certain information may need to be retained where legally required.",
        },
      ],
    },

    /* ====================================
       07. INFORMATION SHARING
    ==================================== */

    {
      id: "privacy-information-sharing",

      title: "Information Sharing",

      content: [
        {
          type: "paragraph",

          text: "Where necessary and legally permitted, relevant information may be shared with parties involved in supporting our website or legitimate business activities.",
        },

        {
          type: "list",

          items: [
            "Authorized business representatives.",
            "Website hosting and infrastructure providers.",
            "Email and communication service providers.",
            "Agricultural sourcing partners, where relevant to an enquiry.",
            "Logistics and freight service providers, where necessary.",
            "Professional advisers and compliance service providers.",
            "Government or regulatory authorities, where legally required.",
          ],
        },

        {
          type: "paragraph",

          text: "Our intended approach is to limit information sharing to what is reasonably necessary for the relevant purpose and to apply appropriate safeguards.",
        },

        {
          type: "paragraph",

          text: "We do not intend to operate a business model involving the sale of personal information to data brokers.",
        },

        {
          type: "note",

          title: "Service Provider Review",

          text: "Actual service providers, their processing activities and applicable contractual safeguards must be confirmed before this policy is published.",
        },
      ],
    },

    /* ====================================
       08. INTERNATIONAL TRANSFERS
    ==================================== */

    {
      id: "privacy-international-transfers",

      title: "International Data Transfers",

      content: [
        {
          type: "paragraph",

          text: `${brandName} is developing a business focused on international agricultural trade. Business communications may therefore involve individuals and organizations located in different countries.`,
        },

        {
          type: "paragraph",

          text: "Depending on our final hosting infrastructure and business arrangements, personal information may be processed in India or other jurisdictions.",
        },

        {
          type: "paragraph",

          text: "Where cross-border transfers are subject to legal restrictions, applicable transfer requirements and appropriate safeguards must be assessed and implemented before such transfers occur.",
        },

        {
          type: "paragraph",

          text: "The international nature of our business does not by itself establish that every international privacy regulation applies to all of our processing activities.",
        },
      ],
    },

    /* ====================================
       09. DATA RETENTION
    ==================================== */

    {
      id: "privacy-data-retention",

      title: "Data Retention",

      content: [
        {
          type: "paragraph",

          text: "Our intended approach is to retain personal information only for as long as reasonably necessary for the purposes for which it was collected, subject to applicable legal requirements.",
        },

        {
          type: "heading",

          text: "Retention Considerations",
        },

        {
          type: "list",

          items: [
            "The status and nature of the business enquiry.",
            "Ongoing business communication.",
            "Commercial and contractual requirements.",
            "Applicable accounting and regulatory obligations.",
            "Resolution of disputes or legal claims.",
            "Security and fraud prevention requirements.",
          ],
        },

        {
          type: "paragraph",

          text: "Information that is no longer required should be securely deleted or anonymized, subject to applicable legal obligations and technical limitations.",
        },

        {
          type: "note",

          title: "Retention Schedule",

          text: "Specific retention periods, deletion procedures and backup retention arrangements will be established during backend and operational development.",
        },
      ],
    },

    /* ====================================
       10. DATA SECURITY
    ==================================== */

    {
      id: "privacy-data-security",

      title: "Data Security",

      content: [
        {
          type: "paragraph",

          text: "We intend to implement technical and organizational safeguards appropriate to the nature of the personal information processed and the associated risks.",
        },

        {
          type: "heading",

          text: "Planned Security Measures",
        },

        {
          type: "list",

          items: [
            "Secure HTTPS communication.",
            "Server-side input validation.",
            "Restricted access to business enquiry records.",
            "Appropriate authentication and authorization.",
            "Secure management of credentials and configuration.",
            "Database and infrastructure security controls.",
            "Protection against automated abuse.",
            "Appropriate backup and recovery procedures.",
            "Security monitoring and incident response procedures.",
          ],
        },

        {
          type: "paragraph",

          text: "No website, communication method or information storage system can be guaranteed to be completely secure.",
        },

        {
          type: "note",

          title: "Implementation Status",

          text: "These measures represent planned security objectives. Their implementation and effectiveness must be verified before production enquiry processing begins.",
        },
      ],
    },

    /* ====================================
       11. COOKIES
    ==================================== */

    {
      id: "privacy-cookies",

      title: "Cookies and Website Technologies",

      content: [
        {
          type: "paragraph",

          text: "Websites may use cookies, browser storage and similar technologies to support functionality, security, preferences and performance measurement.",
        },

        {
          type: "heading",

          text: "Potential Technology Categories",
        },

        {
          type: "list",

          items: [
            "Essential website functionality.",
            "Security and session management.",
            "User preference storage.",
            "Website analytics, if introduced.",
            "Third-party services, if integrated.",
          ],
        },

        {
          type: "paragraph",

          text: "External resources such as hosted fonts and embedded services may also generate network requests to third-party providers.",
        },

        {
          type: "paragraph",

          text: "Where required by applicable law, non-essential tracking technologies should only be activated after obtaining appropriate consent.",
        },

        {
          type: "note",

          title: "Website Technology Audit",

          text: "The actual cookies, browser storage, third-party resources and tracking technologies used by the production website must be reviewed before this section is finalized.",
        },
      ],
    },

    /* ====================================
       12. PRIVACY RIGHTS
    ==================================== */

    {
      id: "privacy-individual-rights",

      title: "Your Privacy Rights",

      content: [
        {
          type: "paragraph",

          text: "Depending on the applicable jurisdiction and legal requirements, individuals may have rights concerning the processing of their personal information.",
        },

        {
          type: "list",

          items: [
            "Request information about personal data processing.",
            "Request correction or updating of inaccurate information.",
            "Request deletion or erasure where applicable.",
            "Withdraw consent where processing relies on consent.",
            "Request restriction of or object to processing where applicable.",
            "Request data portability where applicable.",
            "Raise a privacy-related complaint or grievance.",
            "Exercise other rights provided by applicable law.",
          ],
        },

        {
          type: "heading",

          text: "Submitting a Privacy Request",
        },

        {
          type: "paragraph",

          text: `Privacy-related requests may be submitted to ${contactEmail}. Appropriate identity verification may be required before fulfilling a request.`,
        },

        {
          type: "paragraph",

          text: "Requests will be assessed according to applicable legal requirements, including any relevant limitations, exemptions and response deadlines.",
        },

        {
          type: "paragraph",

          text: "Where applicable, individuals may also have the right to raise a complaint with the relevant data protection authority.",
        },
      ],
    },

    /* ====================================
       13. CHILDREN'S PRIVACY
    ==================================== */

    {
      id: "privacy-children",

      title: "Children's Privacy",

      content: [
        {
          type: "paragraph",

          text: "Our website is intended for adult business representatives and professional organizations interested in agricultural sourcing and international trade.",
        },

        {
          type: "paragraph",

          text: "We do not intend to knowingly collect personal information from children through our business enquiry services.",
        },

        {
          type: "paragraph",

          text: `If you believe that a child has submitted personal information through our website, please contact us at ${contactEmail} so that the matter can be reviewed and appropriate action taken.`,
        },
      ],
    },

    /* ====================================
       14. POLICY CHANGES
    ==================================== */

    {
      id: "privacy-policy-changes",

      title: "Changes to This Policy",

      content: [
        {
          type: "paragraph",

          text: "This Privacy Policy may be updated to reflect changes in our business operations, website functionality, service providers, information processing practices or applicable legal requirements.",
        },

        {
          type: "paragraph",

          text: "The policy version, effective date and last updated date will be maintained as part of our document management process.",
        },

        {
          type: "paragraph",

          text: "Where required by applicable law, material changes will be communicated through appropriate notices and renewed consent will be requested when necessary.",
        },
      ],
    },

    /* ====================================
       15. CONTACT INFORMATION
    ==================================== */

    {
      id: "privacy-contact",

      title: "Contact and Grievance Information",

      content: [
        {
          type: "paragraph",

          text: "For questions, privacy-related requests or concerns regarding this policy, please use the following business contact information.",
        },

        {
          type: "heading",

          text: businessName,
        },

        {
          type: "paragraph",

          text: registeredAddress
            ? `Registered Address: ${registeredAddress}`
            : `Proposed Business Location: ${locationText}`,
        },

        {
          type: "links",

          items: [
            {
              label: contactEmail,
              href: `mailto:${contactEmail}`,
            },
            {
              label: website,
              href: "/",
            },
            {
              label: "Contact Us",
              href: "/contact",
            },
          ],
        },

        {
          type: "note",

          title: "Business and Grievance Details",

          text: "The final legal entity name, registered address, designated privacy contact and any required grievance redressal information will be confirmed before this policy becomes effective.",
        },
      ],
    },
  ],
};
