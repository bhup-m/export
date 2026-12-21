
import { legalDetails } from "./legalDetails";

import { ROUTES } from "./navigation";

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
  governingCountry,
  governingState,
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
   TERMS AND CONDITIONS DOCUMENT
======================================== */

export const termsAndConditions = {
  title: "Terms and Conditions",

  heading: "Built on Trust.",

  highlight: "Defined by Transparency.",

  description:
    "Understanding the principles, responsibilities and commercial framework associated with Sharanga Global Exports.",

  metadata: legalDetails.termsAndConditions,

  sections: [
    /* ====================================
       01. INTRODUCTION
    ==================================== */

    {
      id: "terms-introduction",

      title: "Introduction and Acceptance",

      content: [
        {
          type: "paragraph",

          text: `These Terms and Conditions describe the intended conditions governing access to and use of the ${brandName} website and related business enquiry services.`,
        },

        {
          type: "paragraph",

          text: "These terms are intended to establish a transparent framework for website visitors, prospective buyers, suppliers and business partners.",
        },

        {
          type: "paragraph",

          text: "Once finalized and made effective, these terms will apply to website use to the extent permitted by applicable law and subject to any required notice or acceptance procedures.",
        },

        {
          type: "note",

          title: "Website and Commercial Agreements",

          text: "These website terms do not replace separately negotiated purchase agreements, export contracts or other legally binding commercial arrangements.",
        },
      ],
    },

    /* ====================================
       02. BUSINESS IDENTITY
    ==================================== */

    {
      id: "terms-business-identity",

      title: "Business Identity",

      content: [
        {
          type: "paragraph",

          text: `${brandName} is a business initiative focused on agricultural sourcing and international trade opportunities.`,
        },

        {
          type: "paragraph",

          text: registeredAddress
            ? `Registered Address: ${registeredAddress}`
            : `Proposed Business Location: ${locationText}`,
        },

        {
          type: "paragraph",

          text: "Our business approach is supported by agricultural market experience, sourcing relationships and an understanding of fresh produce supply requirements.",
        },

        {
          type: "note",

          title: "Legal Registration Details",

          text: legalEntityName
            ? `Legal Entity: ${legalEntityName}. Additional registration and regulatory details will be maintained as applicable.`
            : "The formal legal entity, business structure and applicable registration details will be confirmed before these terms are finalized.",
        },
      ],
    },

    /* ====================================
       03. WEBSITE PURPOSE
    ==================================== */

    {
      id: "terms-website-purpose",

      title: "Website Purpose",

      content: [
        {
          type: "paragraph",

          text: "Our website is intended to provide information and facilitate communication relating to agricultural products and prospective international business opportunities.",
        },

        {
          type: "list",

          items: [
            "Exploring agricultural products.",
            "Understanding potential sourcing capabilities.",
            "Submitting product and business enquiries.",
            "Requesting commercial quotations.",
            "Discussing bulk purchase requirements.",
            "Exploring long-term supply partnerships.",
            "Communicating with prospective business partners.",
          ],
        },

        {
          type: "paragraph",

          text: "The website is not intended to operate as an automated retail checkout or instant order confirmation platform.",
        },
      ],
    },

    /* ====================================
       04. ACCEPTABLE USE
    ==================================== */

    {
      id: "terms-acceptable-use",

      title: "Eligibility and Acceptable Use",

      content: [
        {
          type: "paragraph",

          text: "Our business enquiry services are intended for adult individuals and authorized representatives of organizations engaging in legitimate commercial activities.",
        },

        {
          type: "heading",

          text: "User Responsibilities",
        },

        {
          type: "list",

          items: [
            "Provide accurate and relevant business information.",
            "Act with appropriate authority when representing an organization.",
            "Use the website for lawful purposes.",
            "Respect intellectual property rights.",
            "Avoid submitting misleading or fraudulent enquiries.",
            "Avoid interfering with website availability or security.",
            "Do not introduce malicious software or harmful content.",
            "Do not attempt unauthorized access to systems or information.",
            "Do not use enquiry services for unsolicited spam or unrelated promotional activities.",
          ],
        },

        {
          type: "paragraph",

          text: "Access to website services may be restricted where reasonably necessary to address misuse, security threats or unlawful activities, subject to applicable law.",
        },
      ],
    },

    /* ====================================
       05. PRODUCT INFORMATION
    ==================================== */

    {
      id: "terms-product-information",

      title: "Product Information and Availability",

      content: [
        {
          type: "paragraph",

          text: "Product information displayed on our website is intended to provide a general overview of agricultural products and potential sourcing opportunities.",
        },

        {
          type: "heading",

          text: "Natural Product Variations",
        },

        {
          type: "list",

          items: [
            "Seasonal availability.",
            "Harvest conditions.",
            "Product size and weight.",
            "Colour and appearance.",
            "Variety and grade.",
            "Regional sourcing conditions.",
            "Natural variations in fresh agricultural produce.",
          ],
        },

        {
          type: "paragraph",

          text: "Product photographs and descriptions may be illustrative and do not necessarily represent a specific available shipment or confirmed inventory.",
        },

        {
          type: "paragraph",

          text: "Actual product availability, quantity, grade, origin and specifications must be confirmed during commercial discussions.",
        },

        {
          type: "note",

          title: "Availability on Request",

          text: "A product appearing in our catalogue does not constitute a guarantee of immediate stock availability or export eligibility.",
        },
      ],
    },

    /* ====================================
       06. ENQUIRIES AND QUOTATIONS
    ==================================== */

    {
      id: "terms-enquiries-quotations",

      title: "Business Enquiries and Quotations",

      content: [
        {
          type: "paragraph",

          text: "Business enquiries submitted through our website represent requests for information or commercial discussions.",
        },

        {
          type: "paragraph",

          text: "Submission or acknowledgement of an enquiry does not automatically establish acceptance of an order, reservation of inventory or a commitment to supply products.",
        },

        {
          type: "heading",

          text: "Quotation Considerations",
        },

        {
          type: "list",

          items: [
            "Requested product and variety.",
            "Quantity and measurement unit.",
            "Product grade and quality requirements.",
            "Packaging requirements.",
            "Destination country and delivery location.",
            "Sourcing availability.",
            "Applicable logistics and commercial conditions.",
            "Quotation validity period.",
          ],
        },

        {
          type: "paragraph",

          text: "Whether a quotation constitutes a binding offer will depend on its express terms, the circumstances and applicable law.",
        },
      ],
    },

    /* ====================================
       07. PRICING AND CURRENCY
    ==================================== */

    {
      id: "terms-pricing",

      title: "Pricing and Currency",

      content: [
        {
          type: "paragraph",

          text: "Agricultural product prices may fluctuate due to market conditions, seasonal availability, sourcing costs and international trade requirements.",
        },

        {
          type: "heading",

          text: "Factors Affecting Pricing",
        },

        {
          type: "list",

          items: [
            "Domestic agricultural market prices.",
            "Product quality and grade.",
            "Order quantity.",
            "Sorting and grading requirements.",
            "Packaging and handling costs.",
            "Transportation and freight charges.",
            "Currency exchange rates.",
            "Applicable duties, taxes and regulatory charges.",
            "Agreed delivery and trade terms.",
          ],
        },

        {
          type: "paragraph",

          text: "Commercial quotations should specify the applicable currency, pricing unit, validity period and included or excluded charges.",
        },

        {
          type: "paragraph",

          text: "Changes to an agreed contract price must be handled according to the applicable commercial agreement and law.",
        },
      ],
    },

    /* ====================================
       08. COMMERCIAL AGREEMENTS
    ==================================== */

    {
      id: "terms-commercial-agreements",

      title: "Orders and Commercial Agreements",

      content: [
        {
          type: "paragraph",

          text: "Commercial transactions are intended to proceed through separately agreed and appropriately documented arrangements between the relevant parties.",
        },

        {
          type: "heading",

          text: "Commercial Agreement Details",
        },

        {
          type: "list",

          items: [
            "Legal identity of the contracting parties.",
            "Product description and agreed specifications.",
            "Confirmed quantity and permitted tolerances.",
            "Agreed pricing and currency.",
            "Payment conditions.",
            "Packaging and labelling requirements.",
            "Delivery schedule and shipment arrangements.",
            "Applicable Incoterms rule and named location.",
            "Inspection and acceptance procedures.",
            "Claims, remedies and dispute resolution conditions.",
          ],
        },

        {
          type: "paragraph",

          text: "The applicable commercial agreement will govern transaction-specific obligations, subject to mandatory legal requirements.",
        },
      ],
    },

    /* ====================================
       09. PAYMENT TERMS
    ==================================== */

    {
      id: "terms-payment",

      title: "Payment Terms",

      content: [
        {
          type: "paragraph",

          text: "Payment arrangements will be determined separately for each commercial transaction based on mutually agreed conditions and applicable banking and regulatory requirements.",
        },

        {
          type: "heading",

          text: "Potential Payment Arrangements",
        },

        {
          type: "list",

          items: [
            "Advance payment.",
            "Partial advance with an agreed balance payment.",
            "Documentary letter of credit.",
            "Documentary collection.",
            "Other mutually agreed and legally permitted arrangements.",
          ],
        },

        {
          type: "paragraph",

          text: "The availability and suitability of any payment method must be assessed before acceptance of a commercial transaction.",
        },

        {
          type: "paragraph",

          text: "Payment deadlines, banking charges, currency conversion responsibilities and consequences of delayed payment should be specified in the commercial agreement.",
        },

        {
          type: "note",

          title: "Payment Security",

          text: "Our general business enquiry form is not intended to collect payment card information or banking credentials. Payment instructions should be independently verified through authorized business communication channels.",
        },
      ],
    },

    /* ====================================
       10. QUALITY AND PACKAGING
    ==================================== */

    {
      id: "terms-quality-packaging",

      title: "Quality, Specifications and Packaging",

      content: [
        {
          type: "paragraph",

          text: "Agricultural product quality and packaging requirements should be agreed according to the product characteristics, buyer requirements and applicable destination-market regulations.",
        },

        {
          type: "heading",

          text: "Product Quality Considerations",
        },

        {
          type: "list",

          items: [
            "Product variety and grade.",
            "Size and weight specifications.",
            "Freshness and maturity requirements.",
            "Permitted quality tolerances.",
            "Sorting and grading requirements.",
            "Food safety and residue requirements.",
            "Product-specific storage conditions.",
          ],
        },

        {
          type: "heading",

          text: "Packaging Considerations",
        },

        {
          type: "list",

          items: [
            "Packaging material and type.",
            "Net weight per package.",
            "Ventilation and product protection.",
            "Labelling and identification requirements.",
            "Handling and transportation suitability.",
            "Destination-country packaging requirements.",
          ],
        },

        {
          type: "paragraph",

          text: "Specific certifications, inspection reports or quality guarantees must be expressly confirmed where required. General website information does not establish that any particular certification is held.",
        },
      ],
    },

    /* ====================================
       11. SHIPPING AND INCOTERMS
    ==================================== */

    {
      id: "terms-shipping-delivery",

      title: "Shipping, Delivery and Incoterms",

      content: [
        {
          type: "paragraph",

          text: "Shipment arrangements will depend on the product, destination, transportation method, applicable regulations and agreed commercial conditions.",
        },

        {
          type: "heading",

          text: "Potential Trade Terms",
        },

        {
          type: "list",

          items: [
            "FCA — Free Carrier.",
            "FOB — Free On Board.",
            "CFR — Cost and Freight.",
            "CIF — Cost, Insurance and Freight.",
            "CPT — Carriage Paid To.",
            "CIP — Carriage and Insurance Paid To.",
            "Other suitable and mutually agreed Incoterms rules.",
          ],
        },

        {
          type: "paragraph",

          text: "The selected Incoterms rule must be appropriate for the transportation method and should identify the named port or place and applicable edition, such as Incoterms 2020.",
        },

        {
          type: "paragraph",

          text: "Delivery obligations, allocation of transportation costs and transfer of risk will depend on the agreed trade terms and commercial agreement.",
        },

        {
          type: "paragraph",

          text: "Ownership transfer, payment obligations and remedies for contractual breaches must be addressed separately where necessary, as Incoterms rules do not determine all aspects of a commercial transaction.",
        },

        {
          type: "note",

          title: "Shipment Planning",

          text: "Shipment dates and transit estimates are subject to confirmed commercial arrangements, logistics availability and applicable contractual obligations.",
        },
      ],
    },

    /* ====================================
       12. EXPORT AND IMPORT COMPLIANCE
    ==================================== */

    {
      id: "terms-trade-compliance",

      title: "Export and Import Compliance",

      content: [
        {
          type: "paragraph",

          text: "International agricultural trade is subject to applicable export, import, customs, food safety and other regulatory requirements.",
        },

        {
          type: "heading",

          text: "Potential Regulatory Requirements",
        },

        {
          type: "list",

          items: [
            "Applicable business and export registrations.",
            "Product-specific export eligibility.",
            "Destination-country import permissions.",
            "Customs declarations and documentation.",
            "Phytosanitary certification, where required.",
            "Certificates of origin, where required.",
            "Food safety and quality documentation.",
            "Applicable duties, taxes and trade restrictions.",
            "Sanctions and other legally applicable trade controls.",
          ],
        },

        {
          type: "paragraph",

          text: "The responsibilities of exporters, importers and other participating parties must be established according to applicable law and the commercial agreement.",
        },

        {
          type: "paragraph",

          text: "Product-specific restrictions, including temporary export restrictions or changes in government policy, must be verified before confirming a transaction.",
        },

        {
          type: "note",

          title: "Regulatory Status",

          text: "References to registrations, licences and certificates describe potential trade requirements and do not constitute a representation that such approvals have already been obtained.",
        },
      ],
    },

    /* ====================================
       13. INSPECTION AND CLAIMS
    ==================================== */

    {
      id: "terms-inspection-claims",

      title: "Inspection, Claims and Rejections",

      content: [
        {
          type: "paragraph",

          text: "Fresh agricultural products are perishable and may require product-specific inspection, transportation and handling procedures.",
        },

        {
          type: "heading",

          text: "Commercial Inspection Arrangements",
        },

        {
          type: "list",

          items: [
            "Agreed inspection location and timing.",
            "Product sampling and assessment methods.",
            "Applicable quality specifications.",
            "Permitted quantity and quality tolerances.",
            "Relevant supporting documentation.",
            "Agreed claim notification procedures.",
            "Evidence requirements for reported damage or non-conformity.",
            "Applicable remedies and resolution procedures.",
          ],
        },

        {
          type: "paragraph",

          text: "Claims concerning product quality, quantity, damage or delivery should be handled according to the applicable commercial agreement and law.",
        },

        {
          type: "paragraph",

          text: "Claim deadlines, rejection conditions and remedies must be expressly agreed where appropriate. These website terms do not impose a universal rejection or refund policy for all export transactions.",
        },
      ],
    },

    /* ====================================
       14. FORCE MAJEURE
    ==================================== */

    {
      id: "terms-force-majeure",

      title: "Force Majeure",

      content: [
        {
          type: "paragraph",

          text: "Agricultural sourcing and international logistics may be affected by events beyond the reasonable control of the participating parties.",
        },

        {
          type: "list",

          items: [
            "Natural disasters and severe weather.",
            "Floods, droughts and exceptional crop failures.",
            "Government-imposed trade restrictions.",
            "War and significant civil disturbances.",
            "Port closures and major transportation disruptions.",
            "Public health emergencies.",
            "Other qualifying events beyond reasonable control.",
          ],
        },

        {
          type: "paragraph",

          text: "Whether an event qualifies as force majeure, and its effect on contractual obligations, will depend on the applicable commercial agreement and governing law.",
        },

        {
          type: "paragraph",

          text: "Relevant notification requirements, mitigation obligations, suspension periods and termination rights should be addressed in the commercial agreement.",
        },
      ],
    },

    /* ====================================
       15. INTELLECTUAL PROPERTY
    ==================================== */

    {
      id: "terms-intellectual-property",

      title: "Intellectual Property",

      content: [
        {
          type: "paragraph",

          text: "Website content may include brand elements, text, graphics, photographs, illustrations, software and other materials protected by applicable intellectual property laws.",
        },

        {
          type: "paragraph",

          text: "Such materials may be owned by the business or used under applicable licences, permissions or other lawful arrangements.",
        },

        {
          type: "heading",

          text: "Use of Website Content",
        },

        {
          type: "list",

          items: [
            "Website information may be viewed for legitimate informational and business enquiry purposes.",
            "Unauthorized commercial reproduction of protected materials is not permitted.",
            "Brand elements must not be used to misrepresent affiliation or authorization.",
            "Third-party materials remain subject to their applicable ownership and licence conditions.",
            "Applicable statutory exceptions and permitted uses remain unaffected.",
          ],
        },

        {
          type: "paragraph",

          text: "References to our brand name do not constitute a claim that a trademark registration has already been obtained.",
        },
      ],
    },

    /* ====================================
       16. DISCLAIMERS AND LIABILITY
    ==================================== */

    {
      id: "terms-liability",

      title: "Disclaimers and Limitation of Liability",

      content: [
        {
          type: "paragraph",

          text: "Website information is provided for general informational and business enquiry purposes and may require further verification before being relied upon for a commercial transaction.",
        },

        {
          type: "paragraph",

          text: "Reasonable efforts are intended to maintain accurate and relevant information. However, product details, market conditions, regulatory requirements and website functionality may change.",
        },

        {
          type: "heading",

          text: "Website Limitations",
        },

        {
          type: "list",

          items: [
            "Product information is subject to confirmation.",
            "Website availability may be interrupted by maintenance or technical issues.",
            "External websites are governed by their own terms.",
            "General website information is not a substitute for transaction-specific professional or regulatory advice.",
          ],
        },

        {
          type: "paragraph",

          text: "Any applicable limitation of liability must be interpreted in accordance with governing law and the relevant commercial agreement.",
        },

        {
          type: "paragraph",

          text: "Nothing in these terms is intended to exclude liability, statutory rights or remedies that cannot lawfully be excluded or restricted.",
        },
      ],
    },

    /* ====================================
       17. GOVERNING LAW
    ==================================== */

    {
      id: "terms-governing-law",

      title: "Governing Law and Dispute Resolution",

      content: [
        {
          type: "paragraph",

          text: `The proposed governing law for general website use is the applicable law of ${governingCountry}, subject to mandatory legal requirements and final legal review.`,
        },

        {
          type: "paragraph",

          text: `The proposed business location is in ${governingState}, ${governingCountry}. Appropriate jurisdiction and dispute resolution provisions will be confirmed after the legal entity and business arrangements are established.`,
        },

        {
          type: "heading",

          text: "Commercial Disputes",
        },

        {
          type: "paragraph",

          text: "International commercial agreements may contain separately negotiated provisions concerning governing law, competent courts, arbitration, mediation and other dispute resolution procedures.",
        },

        {
          type: "paragraph",

          text: "Where appropriate, the parties may seek to resolve disagreements through good-faith communication and mutually agreed procedures.",
        },

        {
          type: "note",

          title: "Jurisdiction Pending Confirmation",

          text: "No exclusive court jurisdiction or mandatory arbitration arrangement is established by this development draft.",
        },
      ],
    },

    /* ====================================
       18. AMENDMENTS AND CONTACT
    ==================================== */

    {
      id: "terms-contact",

      title: "Amendments and Contact Information",

      content: [
        {
          type: "paragraph",

          text: "These Terms and Conditions may be updated to reflect changes in website functionality, business operations, regulatory requirements and commercial practices.",
        },

        {
          type: "paragraph",

          text: "Changes to website terms do not automatically amend existing commercial agreements. Such agreements must be modified according to their applicable amendment provisions and law.",
        },

        {
          type: "paragraph",

          text: "Document versions, effective dates and last updated dates will be maintained as part of our legal document management process.",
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
              href: ROUTES.HOME,
            },
            {
              label: "Contact Us",
              href: ROUTES.CONTACT,
            },
          ],
        },

        {
          type: "note",

          title: "Document Status",

          text: "These Terms and Conditions remain a development draft until the business identity, operational procedures and applicable legal requirements have been reviewed and confirmed.",
        },
      ],
    },
  ],
};
