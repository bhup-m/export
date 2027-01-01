const whatsappNumber = (
  import.meta.env.VITE_WHATSAPP_NUMBER || ""
).replace(/\D/g, "");

export const contactDetails = {
  companyName: "Sharanga Exports",
  email: "exports@sharangaexports.com",
  website: "sharangaexports.com",
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsappNumber)
    ? whatsappNumber
    : "",

  location: {
    city: "Amalner",
    district: "Jalgaon",
    state: "Maharashtra",
    country: "India",
  },

  socialLinks: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL || "",
    instagram: import.meta.env.VITE_INSTAGRAM_URL || "",
    facebook: import.meta.env.VITE_FACEBOOK_URL || "",
  },
};

export const quantityUnits = [
  "Kilograms (KG)",
  "Metric Tons (MT)",
  "Boxes / Cartons",
  "20ft Container",
  "40ft Container",
  "Other",
];

export const enquiryTypes = [
  "Product Quotation",
  "Bulk Purchase",
  "Long-Term Supply Partnership",
  "Distribution Partnership",
  "General Business Enquiry",
];