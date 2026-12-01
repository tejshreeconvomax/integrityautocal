export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "ol"; items: readonly string[] }
  | { type: "pull"; text: string };

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  read: string;
  excerpt: string;
  author: string;
  cover: string;
  blocks: readonly PostBlock[];
  highlights?: readonly string[];
  // Live / coming soon
  live: boolean;
};

export const posts: readonly Post[] = [
  {
    slug: "how-long-does-ceramic-coating-last",
    title: "How Long Does Ceramic Coating Last?",
    category: "Ceramic Coating",
    date: "September 16, 2026",
    read: "6 min read",
    excerpt:
      "Learn what affects ceramic coating durability, how coastal exposure can affect maintenance, and when to ask for an inspection.",
    author: "Integrity Auto Cal",
    cover:
      "/bmw-hero.webp",
    live: true,
    highlights: [
      "Different products have different expected service lives.",
      "Preparation and maintenance affect performance.",
      "Changes in water behavior can be a reason to inspect and clean the surface."
    ],
    blocks: [
      {
        "type": "p",
        "text": "Ceramic coating durability varies. The product, surface preparation, driving conditions, and maintenance all influence how long a coating performs. Ask your installer about the expected service life and care requirements for the specific product used on your vehicle."
      },
      {
        "type": "h2",
        "text": "What affects coating durability?"
      },
      {
        "type": "p",
        "text": "Product and application. Ceramic coatings differ in their formulation and application requirements. Follow the product-specific guidance provided with your service."
      },
      {
        "type": "p",
        "text": "Surface preparation. The vehicle’s surfaces need to be prepared for the coating being applied. The amount of cleaning and polishing required depends on their condition."
      },
      {
        "type": "p",
        "text": "Exposure and maintenance. Sun, road film, salt air, and washing methods can affect the coating and the appearance of the vehicle. Regular care helps keep contaminants from building up."
      },
      {
        "type": "h2",
        "text": "Does coastal exposure matter?"
      },
      {
        "type": "p",
        "text": "Vehicles used near the coast may be exposed to salt air and moisture as well as sunlight and road contaminants. Wash the vehicle regularly using methods recommended for its coating, and remove bird droppings and other contaminants promptly."
      },
      {
        "type": "h2",
        "text": "How can I tell whether a coating needs attention?"
      },
      {
        "type": "p",
        "text": "Water behavior can change when a surface is dirty or contaminated, so reduced beading does not automatically mean the coating has failed. If washing does not restore the expected behavior, ask a professional to inspect the surface."
      },
      {
        "type": "h2",
        "text": "Can I make a coating last longer?"
      },
      {
        "type": "p",
        "text": "Follow the care instructions for the product used, use suitable wash products, and avoid abrasive cleaning methods. Ask your installer when a maintenance inspection is appropriate."
      },
      {
        "type": "h2",
        "text": "Discuss Your Vehicle"
      },
      {
        "type": "p",
        "text": "Have questions about a coating or its condition? Contact Integrity Auto Salon to discuss your vehicle and care options."
      }
    ],
  },

  {
    slug: "ceramic-coating-vs-wax-vs-ppf",
    title: "Ceramic Coating vs. Wax vs. Paint Protection Film",
    category: "Comparison",
    date: "June 16, 2026",
    read: "5 min read",
    excerpt:
      "Compare wax, ceramic coating, and paint protection film to understand their benefits, limitations, and maintenance needs.",
    author: "Integrity Auto Cal",
    cover:
      "/paint-detail.webp",
    live: true,
    highlights: [
      "Wax offers temporary protection and requires regular reapplication.",
      "Ceramic coating can enhance gloss and make cleaning easier.",
      "Paint protection film is a physical film used for added impact protection."
    ],
    blocks: [
      {
        "type": "p",
        "text": "Wax, ceramic coating, and paint protection film can all help care for a vehicle’s finish, but they serve different purposes. The right choice depends on your budget, the protection you want, and how you use your vehicle."
      },
      {
        "type": "h2",
        "text": "Wax"
      },
      {
        "type": "p",
        "text": "Wax adds gloss and a temporary protective layer. It generally requires more frequent reapplication than a ceramic coating. How long it lasts depends on the product and conditions."
      },
      {
        "type": "p",
        "text": "Consider wax if you want a relatively simple way to enhance appearance and are comfortable maintaining it regularly."
      },
      {
        "type": "h2",
        "text": "Ceramic coating"
      },
      {
        "type": "p",
        "text": "Ceramic coating adds a protective layer that can enhance gloss, encourage water to bead, and make cleaning easier. It does not make paint scratch-proof, and regular washing is still necessary."
      },
      {
        "type": "p",
        "text": "Consider ceramic coating if you want longer-term surface protection and easier routine maintenance."
      },
      {
        "type": "h2",
        "text": "Paint protection film"
      },
      {
        "type": "p",
        "text": "Paint protection film, often called PPF, is a physical film applied to selected painted surfaces. It is commonly used where drivers want added protection against road debris and minor impacts."
      },
      {
        "type": "p",
        "text": "Consider PPF if protection against chips and road debris is a priority."
      },
      {
        "type": "h2",
        "text": "Can these products be combined?"
      },
      {
        "type": "p",
        "text": "Some owners use film on selected areas and a coating on other surfaces. Product compatibility and installation requirements should be confirmed with the providers involved."
      },
      {
        "type": "h2",
        "text": "Which option is right for you?"
      },
      {
        "type": "p",
        "text": "Consider the areas you want to protect, the conditions your vehicle faces, your maintenance preferences, and your budget. Ask for a clear explanation of preparation, coverage, aftercare, and pricing before choosing a service."
      },
      {
        "type": "h2",
        "text": "Discuss Ceramic Coating"
      },
      {
        "type": "p",
        "text": "If you’re considering ceramic coating, contact Integrity Auto Salon to discuss your vehicle and request a quote."
      }
    ],
  },

  {
    slug: "5-signs-your-car-needs-paint-correction",
    title: "5 Signs Your Car May Benefit From Paint Correction",
    category: "Paint Correction",
    date: "June 16, 2026",
    read: "8 min read",
    excerpt:
      "Learn how to recognize swirls, dullness, water spots, and other paint concerns that may benefit from a professional assessment.",
    author: "Integrity Auto Cal",
    cover:
      "/black-corvette.webp",
    live: true,
    highlights: [
      "Swirls and dullness can have different causes.",
      "Water spots and scratches vary in severity.",
      "An assessment can determine whether polishing is appropriate."
    ],
    blocks: [
      {
        "type": "p",
        "text": "Paint correction uses machine polishing to reduce the appearance of suitable imperfections in a vehicle’s finish. It cannot repair every type of damage, so an assessment is the best way to understand what can be improved safely."
      },
      {
        "type": "h2",
        "text": "1. Swirl marks are visible in bright light"
      },
      {
        "type": "p",
        "text": "Fine circular marks can become noticeable in direct sunlight or under strong lighting. They may result from washing, drying, or other contact with the finish. Depending on their depth and the condition of the paint, polishing may reduce their appearance."
      },
      {
        "type": "h2",
        "text": "2. The finish looks dull"
      },
      {
        "type": "p",
        "text": "A dull appearance can have several causes, including surface contamination or oxidation. Cleaning and inspection help determine whether polishing is appropriate and what improvement is possible."
      },
      {
        "type": "h2",
        "text": "3. Water spots remain after washing"
      },
      {
        "type": "p",
        "text": "Mineral deposits can leave visible marks on the finish. Some may be removed with appropriate cleaning; others may have etched the surface and require further assessment. Results depend on their severity."
      },
      {
        "type": "h2",
        "text": "4. Scratches are visible in the paint"
      },
      {
        "type": "p",
        "text": "Light scratches may be improved through polishing, while deeper scratches can require a different repair. A scratch that catches a fingernail may be too deep to polish away completely, but touch alone cannot establish its depth."
      },
      {
        "type": "h2",
        "text": "5. You’re considering a ceramic coating"
      },
      {
        "type": "p",
        "text": "A coating is applied over the prepared surface, so this is a useful time to decide whether you want to improve visible imperfections first. The level of correction should reflect the vehicle’s condition, your goals, and the agreed quote."
      },
      {
        "type": "h2",
        "text": "Ask for a Paint Assessment"
      },
      {
        "type": "p",
        "text": "If you’re unsure what your vehicle needs, contact Integrity Auto Salon. We can discuss the finish, your goals, and the available paint correction options."
      }
    ],
  },

  // Teaser-only entries (not yet migrated — show as "coming soon" in the listing)
  {
    slug: "how-to-wash-ceramic-coated-car",
    title: "How to Wash a Ceramic-Coated Car",
    category: "Aftercare",
    date: "August 2026",
    read: "5 min read",
    excerpt:
      "Learn the basics of washing a coated vehicle and following its care instructions.",
    author: "Integrity Auto Cal",
    cover:
      "/interior-detail.webp",
    live: false,
    blocks: [],
  },
  {
    slug: "salt-air-sun-coastal-la-paint-protection",
    title: "Protecting Your Vehicle From Sun and Coastal Exposure",
    category: "Protection",
    date: "August 2026",
    read: "6 min read",
    excerpt:
      "Explore practical ways to care for a vehicle exposed to sun, salt air, and everyday contaminants.",
    author: "Integrity Auto Cal",
    cover:
      "/silver-corvette.webp",
    live: false,
    blocks: [],
  },
  {
    slug: "best-ceramic-coating-in-redondo-beach",
    title: "Choosing a Ceramic Coating Provider",
    category: "Ceramic Coating",
    date: "July 2026",
    read: "4 min read",
    excerpt:
      "Learn which questions to ask about preparation, product choice, aftercare, and your quote.",
    author: "Integrity Auto Cal",
    cover:
      "/bmw-hood.webp",
    live: false,
    blocks: [],
  },
];

export const livePosts = posts.filter((p) => p.live);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
