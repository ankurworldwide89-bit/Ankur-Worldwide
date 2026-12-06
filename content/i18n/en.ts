// English: the source text. Every other language file must have exactly the same keys (TypeScript checks this).
// Headlines are split in two: `a` is plain, `b` is the gold italic part that follows it.
// Rule for every language: confirmed facts and commitments only. Do not add claims while translating.
const en = {
  meta: {
    title: "Incense Sticks and Dhoop Exporter, India — Ankur Worldwide",
    description:
      "Wholesale incense sticks (agarbatti) and dhoop from Gujarat, India: more than 30 fragrances, export packs, shipped worldwide to importers and distributors.",
  },
  // Search titles and descriptions for product pages, keyed by product address.
  productMeta: {
    "incense-sticks": {
      title: "Wholesale Incense Sticks (Agarbatti) from India",
      description:
        "Agarbatti exporter from Gujarat, India: more than 30 fragrances, 15 g to 400 g packs and 19 inch long sticks, for importers and distributors. HS 3307.41.",
    },
    dhoop: {
      title: "Dhoop Cups and Dhoop Sticks Exporter, India",
      description:
        "Bamboo-free dhoop cups and dhoop sticks from Gujarat, India, for export: boxes of 12 cups and 100 g jars in Kasturi, Sandal, Guggal and more. Ask for a quote.",
    },
  } as Record<string, { title: string; description: string }>,
  region: "Gujarat, India",
  hours: "Open 24 hours, every day, for orders and inquiries",
  nav: {
    products: "Products",
    about: "About",
    group: "Group",
    compliance: "Compliance",
    contact: "Contact",
    blog: "Blog",
    inquire: "Send an inquiry",
    menu: "Menu",
    skip: "Skip to content",
    language: "Language",
    home: "Home",
    whatsapp: "Chat on WhatsApp",
  },
  footer: {
    tagline: { a: "One shop counter. Four generations.", b: "Now the world." },
    explore: "Explore",
    reach: "Reach us",
    privacy: "Privacy",
    terms: "Terms",
  },
  roles: { exporter: "Exporter", maker: "Manufacturer and Exporter" },
  home: {
    eyebrow: "Import · Export",
    h: { a: "From one shop counter to", b: "the world." },
    intro:
      "A Gujarat family that has traded for more than fifty years. Ankur Worldwide is its fourth generation, exporting incense sticks made in Gujarat to buyers everywhere.",
    story: "Our story",
    ticker: ["Incense sticks", "Dhoop", "Exporter", "Gujarat, India", "Four generations", "Made to your specification", "Shipping worldwide"],
    facts: [
      { big: "50+", small: "years", line: "The family behind the name has traded in Gujarat for more than fifty years." },
      { big: "4th", small: "generation", line: "Ankur Worldwide is the family's fourth generation, taking the name abroad." },
      { big: "Made", small: "in Gujarat", line: "Our incense is made for us by a manufacturing partner in Bagasara, the family's home town." },
      { big: "World", small: "wide", line: "We take inquiries from every country and ship to your destination port." },
    ],
    product: {
      eyebrow: "What we export",
      h: { a: "Incense sticks,", b: "made in Gujarat." },
      bullets: [
        "Fragrance, stick size and packaging to your specification",
        "Packed for export and for your market's shelves",
        "More than thirty fragrances, from 15 g packs to 400 g",
      ],
      view: "View the product",
      all: "All products",
      imports: "Import categories will be announced.",
    },
    range: { eyebrow: "What we export", h: { a: "Made in Gujarat,", b: "packed for your market." }, p: "Fragrance, stick size and packaging to your specification. We list a product only when we are ready to supply it.", view: "View the product" },
    map: { eyebrow: "Where we ship", h: { a: "One town in Gujarat.", b: "Every port." }, p: "We accept inquiries from every country and ship to your destination port. Shipping terms are agreed in your quotation.", origin: "Bagasara, Gujarat", note: "Lines show example routes, not a list of customers." },
    anatomy: { eyebrow: "Inside an incense stick", h: { a: "Open it up.", b: "See how it works." } },
    why: {
      eyebrow: "Why buyers choose us",
      h: { a: "Four reasons,", b: "no slogans." },
      items: [
        { name: "Close to the source", line: "Our incense is made for us in Bagasara, the family's own town, not bought through a chain of traders." },
        { name: "Built for your market", line: "Fragrance, stick size and packaging are quoted to your specification, not picked from a fixed list." },
        { name: "Everything in writing", line: "Price, specification and delivery terms are confirmed in a written quotation before production starts." },
        { name: "A name with a history", line: "Behind the company stands a family that has kept one shop trading for more than fifty years." },
      ],
    },
    heritage: {
      eyebrow: "Our story",
      h: { a: "One shop counter. Four generations.", b: "Now the world." },
      p: "The Ankur name began at Ankur Novelty Store in Bagasara, Gujarat. The shop is still open. Ankur Worldwide is the same family's new venture in international trade.",
      cta: "Read the four chapters",
    },
    compliance: { eyebrow: "Compliance", h: { a: "Check us", b: "yourself." }, cta: "How to verify these numbers" },
    process: {
      eyebrow: "How an order works",
      h: { a: "Five steps,", b: "in writing." },
      steps: [
        { name: "Inquiry", line: "Tell us the product, the quantity and the destination country." },
        { name: "Sample", line: "We send samples so you can check quality before you commit." },
        { name: "Quote", line: "You receive a written price, specification and delivery terms." },
        { name: "Production", line: "Your order is made and packed to the agreed specification." },
        { name: "Shipment", line: "We dispatch with the export documents your customs need." },
      ],
    },
    faq: {
      eyebrow: "Questions buyers ask",
      h: { a: "Straight", b: "answers." },
      items: [
        { q: "What do you export?", a: "Incense sticks (agarbatti) and dhoop, made for us by a manufacturing partner in Bagasara, Gujarat. More products will be listed as each one is ready to supply." },
        { q: "Can you match my fragrance, size and packaging?", a: "Yes, tell us what your market needs. We quote fragrances, stick sizes and packaging to each buyer's specification." },
        { q: "Can I see samples first?", a: "Yes. Samples come before the quotation is final, so you can judge the quality before you commit to an order." },
        { q: "What is the minimum order?", a: "It depends on the product and the packaging you choose. We confirm it in writing with your quotation." },
        { q: "Which countries do you ship to?", a: "We accept inquiries from every country. Shipping terms are agreed with you in the quotation." },
        { q: "Is Ankur Worldwide a new company?", a: "Yes. Ankur Worldwide is a new venture in import and export. The family behind it has traded in Gujarat for more than fifty years, and its original shop is still open today." },
        { q: "How can I verify the company?", a: "See our Compliance page, or tick \"send me your registration documents\" on the inquiry form. We share copies by email with verified buyers." },
      ],
    },
    cta: { h: { a: "Tell us what your", b: "market needs." }, p: "Product, quantity and destination country are enough to start." },
  },
  anatomy: {
    open: "Click the stick to open it",
    close: "Click to close",
    ariaOpen: "Take the incense stick apart to see its layers",
    ariaClose: "Put the incense stick back together",
    inside: "Inside",
    parts: [
      { name: "Bamboo core", text: "A thin bamboo splint runs the full length. Its bare end is the handle that sits in the holder." },
      { name: "Base paste", text: "Charcoal and wood powder bound with jigat, a natural bark gum, rolled around the bamboo. This is what burns slowly and evenly." },
      { name: "Fragrance layer", text: "Aromatic powders and perfume oils on the outside. Heat from the ember releases the scent." },
      { name: "Ember", text: "The lit tip. It travels down the stick, burning the paste and carrying the fragrance into the air." },
    ],
  },
  productsPage: {
    title: "Incense Sticks and Dhoop for Export",
    description:
      "Agarbatti and dhoop made in Gujarat, India, for export: more than 30 fragrances in pouches, zipper packs, boxes and jars. Ask for a quote.",
    h: { a: "What we", b: "export." },
    intro: "We list a product only when we are ready to supply it. The catalogue will grow.",
    more: {
      h: "More products are on the way.",
      p: "Looking for something that is not listed? Tell us, and we will say honestly whether we can supply it.",
      cta: "Ask us",
    },
    imports: {
      eyebrow: "Imports",
      h: { a: "Import categories", b: "to be announced." },
      p: "Ankur Worldwide trades in both directions. Overseas suppliers are welcome to introduce themselves through the inquiry form.",
    },
  },
  product: {
    india: "India",
    labels: {
      product: "Product",
      suppliedBy: "Supplied by",
      madeBy: "Made by",
      origin: "Origin",
      packaging: "Packaging",
      moq: "Minimum order",
      hs: "HS code",
      privateLabel: "Private label",
      available: "Available",
      notAvailable: "Not available",
      shipsTo: "Ships to",
      worldwide: "Worldwide",
    },
    inquire: "Inquire about this product",
    requestDocs: "Request documents",
    range: {
      eyebrow: "The range",
      h: { a: "Every pack,", b: "every fragrance." },
      note: "Fragrance names are those used by our manufacturing partner. Private-label and custom packs are quoted on request.",
    },
  },
  // Product text in this language, keyed by product address. English is read from content/products instead.
  products: {} as Record<
    string,
    {
      name: string;
      summary: string;
      description: string[];
      madeBy: string;
      origin: string;
      specs: { k: string; v: string }[];
      packaging: string[];
      moq: string;
      range: { name: string; pack: string }[];
    }
  >,
  about: {
    title: "About Us",
    description: "Four generations of a Gujarat trading family, from Ankur Novelty Store in Bagasara to Ankur Worldwide.",
    eyebrow: "About us",
    h: { a: "Four generations.", b: "One name." },
    intro: "The family's trading history is more than fifty years long. Ankur Worldwide is its newest chapter.",
    // Every sentence must stay true: no dates, names or events that were not supplied by the family.
    chapters: [
      { title: "The counter", body: "The Ankur name began behind a single shop counter: Ankur Novelty Store, in the town of Bagasara, Gujarat." },
      { title: "The handover", body: "The trade passed from one generation of the family to the next, and then again. The name on the shop stayed the same." },
      { title: "Fifty years on", body: "More than fifty years later, Ankur Novelty Store is still open and still trading in Bagasara." },
      { title: "The world", body: "Ankur Worldwide is the family's fourth generation, led by Mufaddal Akil Kapadiya. It is a new venture in import and export, beginning with incense sticks made for it in Bagasara and exported to buyers abroad." },
    ],
    cta: { a: "The next chapter", b: "is with you." },
  },
  group: {
    title: "Group Concern",
    description: "Ankur Novelty Store, Bagasara, Gujarat: the family shop where the Ankur name began.",
    eyebrow: "Group concern",
    h: { a: "Where the name", b: "began." },
    place: "Bagasara, Gujarat, India",
    p1: "The family shop where the Ankur name began. It has traded for more than fifty years and is open today.",
    p2: "Ankur Worldwide is a separate, new venture by the same family. The store is its origin, not its export record.",
    twoEyebrow: "One family, two businesses",
    twoH: { a: "The shop stays.", b: "The name travels." },
    twoP: "More than fifty years of keeping one counter open is the habit Ankur Worldwide brings to export: turn up, keep your word, stay.",
    cta: "Read our story",
  },
  compliance: {
    title: "Certifications and Compliance",
    description: "How to verify Ankur Worldwide's registrations and request company documents.",
    eyebrow: "Certifications and compliance",
    h: { a: "Do not take", b: "our word for it." },
    intro: "A buyer should be able to check a supplier independently. Here is what we are and how to verify it.",
    business: {
      eyebrow: "The business",
      h: { a: "Who you are", b: "dealing with." },
      tradingName: "Trading name",
      legalForm: "Legal form",
      legalFormValue: "Partnership firm",
      signatory: "Authorised signatory",
      address: "Registered address",
    },
    regs: {
      eyebrow: "Registrations",
      h: { a: "Numbers you", b: "can check." },
      verify: "Verify on the government portal",
      newTab: "(opens in a new tab)",
      iec: "Importer Exporter Code (IEC)",
      iecHow: "On the DGFT website choose Services, then View Any IEC. Enter the IEC and the firm name ANKUR WORLDWIDE.",
    },
    promises: {
      eyebrow: "How we work",
      h: { a: "Three promises", b: "to every buyer." },
      items: [
        { name: "Verify, don't trust", line: "Every registration number we publish links to the official government portal, so you can check it without asking us." },
        { name: "Documents on request", line: "Copies of registrations go by email to verified buyers. We never post scans online, where they are copied for fraud." },
        { name: "Written terms", line: "Specification, price and delivery are fixed in a written quotation before any production begins." },
      ],
    },
    docs: {
      eyebrow: "Documents",
      h: { a: "Copies", b: "on request." },
      p1: "We do not publish scans of licences or certificates. Published scans are routinely copied and used for fraud.",
      p2: "If you are evaluating us as a supplier, ask for documents with your inquiry. We send copies by email to verified buyers.",
    },
  },
  contact: {
    title: "Contact Us",
    description: "Send an inquiry to Ankur Worldwide: product, quantity and destination country.",
    eyebrow: "Contact us",
    h: { a: "Send", b: "an inquiry." },
    intro: "Tell us the product, the quantity and the destination country. We reply by email.",
    formTitle: "Your requirement",
    direct: "Or reach us directly",
    email: "Email",
    phone: "Phone",
    hours: "Hours",
    location: "Location",
    careers: "Careers: write to",
  },
  form: {
    name: "Your name",
    company: "Company",
    email: "Email",
    phone: "Phone or WhatsApp (optional)",
    country: "Destination country",
    product: "Product",
    select: "Select",
    other: "Other",
    quantity: "Quantity",
    quantityPh: "For example: one 20-foot container",
    message: "Message (optional)",
    docs: "Please also send me your company registration documents.",
    consent: "I agree that Ankur Worldwide may use these details to reply to my inquiry, as described in the",
    privacy: "Privacy Policy",
    send: "Send inquiry",
    sending: "Sending…",
    thanksH: "Thank you. Your inquiry is with us.",
    thanksP: "We reply by email.",
    verify: "Please complete the verification below, then send again.",
    limited: "Too many inquiries from your network. Please try again in an hour, or email us.",
    error: "Something went wrong and your inquiry was not sent. Please try again, or email us.",
  },
  notFound: {
    eyebrow: "Page not found",
    h: { a: "This page", b: "does not exist." },
    intro: "The address may be mistyped, or the page may have moved.",
    back: "Back to the home page",
  },
};

export default en;
export type Dict = typeof en;
