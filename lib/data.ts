// ===== All site content that may later come from a database =====
// Trucks, models, towns and FAQs. Edit here; every page updates.

export type Quick = [string, string][];
export interface Truck { cat: "eicher" | "tata" | "more"; name: string; slug?: string; image: string; badge?: string; desc: string; quick: Quick }
export interface Category { id: Truck["cat"]; name: string; sub: string; image: string }
export interface ModelPage { slug: string; name: string; short: string; brand: "Eicher" | "Tata"; img: string; cat: string; gvw: string; best: string; lead: string; suits: string[]; check: string[] }
export interface CityPage { slug: string; name: string; h1: string; title: string; desc: string; intro: string; why: [string, string][]; faq: [string, string][] }
export type Faq = [string, string][];

export const CATEGORIES: Category[] = [
  { id: "eicher", name: "Eicher Trucks", sub: "10.75 · 10.59 · 11.10", image: "/assets/hero/eicher-1110-wide.webp" },
  { id: "tata", name: "Tata Trucks", sub: "407 · LPT 709", image: "/assets/eicher/tata-407.webp" },
  { id: "more", name: "More Eicher Models", sub: "Pro series on request", image: "/assets/eicher/pro-2059xp.webp" },
];

export const TRUCKS: Truck[] = [
  {
    "cat": "eicher",
    "name": "Eicher 10.75",
    "slug": "used-eicher-10-75",
    "image": "/assets/eicher/eicher-1075.webp",
    "badge": "Top Seller",
    "desc": "The all-rounder. More power and load than the 10.59 for city and nearby-town trips. Strong resale value and parts available everywhere.",
    "quick": [
      [
        "~7.5 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "City & town",
        "Best for"
      ]
    ]
  },
  {
    "cat": "eicher",
    "name": "Eicher 10.59",
    "slug": "used-eicher-10-59",
    "image": "/assets/eicher/eicher-1059.webp",
    "desc": "Light, easy-to-drive truck for local goods, kirana, vegetables and market loads. Low price to buy, low cost to run, and every mechanic knows it.",
    "quick": [
      [
        "~6 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Local",
        "Best for"
      ]
    ]
  },
  {
    "cat": "eicher",
    "name": "Eicher 11.10",
    "slug": "used-eicher-11-10",
    "image": "/assets/eicher/eicher-1110.webp",
    "badge": "Popular",
    "desc": "Bigger body and a strong engine for heavier loads and longer routes. A proven earner for transporters moving goods between cities.",
    "quick": [
      [
        "~11 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Intercity",
        "Best for"
      ]
    ]
  },
  {
    "cat": "tata",
    "name": "Tata 407",
    "slug": "used-tata-407",
    "image": "/assets/eicher/tata-407.webp",
    "badge": "Top Seller",
    "desc": "India's favourite small truck. Tough, simple and cheap to maintain, perfect for local delivery, shifting and daily market runs.",
    "quick": [
      [
        "~4.5 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Local",
        "Best for"
      ]
    ]
  },
  {
    "cat": "tata",
    "name": "Tata LPT 709",
    "slug": "used-tata-lpt-709",
    "image": "/assets/eicher/tata-lpt-709.webp",
    "desc": "Reliable medium truck for regular goods transport. Good load space, strong chassis and easy servicing at any Tata workshop.",
    "quick": [
      [
        "~7.5 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Regional",
        "Best for"
      ]
    ]
  },
  {
    "cat": "more",
    "name": "Eicher Pro 2059XP",
    "image": "/assets/eicher/pro-2059xp.webp",
    "desc": "Newer-generation light truck for FMCG, e-commerce and agri loads, with great mileage. Available on request.",
    "quick": [
      [
        "~5.9 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Distribution",
        "Best for"
      ]
    ]
  },
  {
    "cat": "more",
    "name": "Eicher Pro 3015",
    "image": "/assets/photos/eicher-orange.webp",
    "desc": "Medium truck with a comfortable cabin for long-distance runs and higher payloads. Available on request.",
    "quick": [
      [
        "~15 T",
        "GVW class"
      ],
      [
        "Diesel",
        "Fuel"
      ],
      [
        "Intercity",
        "Best for"
      ]
    ]
  }
];

/** Main trucks shown first on the home page */
export const FEATURED = ["Eicher 10.75", "Eicher 10.59", "Eicher 11.10", "Tata 407", "Tata LPT 709"];

export const MODELS: ModelPage[] = [
  {
    "slug": "used-eicher-10-75",
    "name": "Eicher 10.75",
    "short": "The all-rounder for city and nearby-town trips. Strong resale value.",
    "brand": "Eicher",
    "img": "/assets/eicher/eicher-1075.webp",
    "cat": "eicher",
    "gvw": "~7.5 T",
    "best": "City & nearby towns",
    "lead": "The Eicher 10.75 is one of the most popular light commercial trucks in Gujarat. A good second-hand 10.75 gives you a strong, reliable earner for far less than a new truck.",
    "suits": [
      "Transporters moving market goods, FMCG and parcels between towns",
      "Traders and wholesalers who need more load than a small truck",
      "Buyers who want strong resale value later"
    ],
    "check": [
      "Engine smoke, oil leaks and starting when cold",
      "Clutch, gearbox shifting and propeller shaft",
      "Chassis cracks or welding, leaf springs and axles",
      "Tyre life, brakes and the condition of the load body"
    ]
  },
  {
    "slug": "used-eicher-10-59",
    "name": "Eicher 10.59",
    "short": "Light and easy to drive. Low cost to buy and run for local loads.",
    "brand": "Eicher",
    "img": "/assets/eicher/eicher-1059.webp",
    "cat": "eicher",
    "gvw": "~6 T",
    "best": "Local goods",
    "lead": "The Eicher 10.59 is a light, easy-to-drive truck that is cheap to buy and cheap to run. A smart first truck for a new transport or delivery business.",
    "suits": [
      "First-time truck owners starting a business",
      "Local delivery of kirana, vegetables and farm goods",
      "Short city and village routes"
    ],
    "check": [
      "Engine condition and smoke",
      "Clutch and gearbox wear",
      "Chassis and spring condition",
      "Tyres, brakes and body rust"
    ]
  },
  {
    "slug": "used-eicher-11-10",
    "name": "Eicher 11.10",
    "short": "Bigger body and strong engine for heavier loads and longer routes.",
    "brand": "Eicher",
    "img": "/assets/eicher/eicher-1110.webp",
    "cat": "eicher",
    "gvw": "~11 T",
    "best": "Intercity loads",
    "lead": "The Eicher 11.10 has a bigger body and stronger engine for heavier loads and longer routes. A proven earner for transporters running between cities.",
    "suits": [
      "Intercity goods transport",
      "Heavier loads such as building material and bulk goods",
      "Fleet owners adding a medium truck"
    ],
    "check": [
      "Engine power, smoke and turbo condition",
      "Gearbox, differential and propeller shaft",
      "Chassis, axles and suspension for heavy use",
      "Tyres, brakes and air system"
    ]
  },
  {
    "slug": "used-tata-407",
    "name": "Tata 407",
    "short": "Tough, simple small truck for local delivery and daily market runs.",
    "brand": "Tata",
    "img": "/assets/eicher/tata-407.webp",
    "cat": "tata",
    "gvw": "~4.5 T",
    "best": "Local delivery",
    "lead": "The Tata 407 is India's favourite small truck: tough, simple and cheap to maintain, with parts and mechanics available everywhere.",
    "suits": [
      "Local delivery and shifting work",
      "Daily market runs and small traders",
      "Buyers who want low running and repair cost"
    ],
    "check": [
      "Engine smoke and oil consumption",
      "Clutch, gearbox and steering play",
      "Chassis, springs and body rust",
      "Tyres, brakes and electricals"
    ]
  },
  {
    "slug": "used-tata-lpt-709",
    "name": "Tata LPT 709",
    "short": "Reliable medium truck for regular goods transport.",
    "brand": "Tata",
    "img": "/assets/eicher/tata-lpt-709.webp",
    "cat": "tata",
    "gvw": "~7.5 T",
    "best": "Regional goods",
    "lead": "The Tata LPT 709 is a reliable medium truck for regular goods transport, with good load space, a strong chassis and easy servicing at any Tata workshop.",
    "suits": [
      "Regular regional goods transport",
      "Parcel, FMCG and agri loads",
      "Buyers who want a dependable workhorse"
    ],
    "check": [
      "Engine condition and smoke",
      "Gearbox and clutch",
      "Chassis, springs and axles",
      "Tyres, brakes and load body"
    ]
  }
];

export const CITIES: CityPage[] = [
  {
    "slug": "used-eicher-trucks-kheda",
    "name": "Kheda",
    "h1": "Used Eicher & Tata Trucks in Kheda",
    "title": "Used Eicher Trucks in Kheda | Second-Hand Eicher & Tata Dealer",
    "desc": "Second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks for sale in Kheda at our yard in Ratanpur. Checked trucks, clean papers, RC transfer and used truck finance. Call 78019 33232.",
    "intro": "Our yard is right here in <b>Ratanpur, Kheda</b>. Come and see good second-hand Eicher and Tata trucks in person, take a test drive and drive home with clean papers.",
    "why": [
      [
        "Local and easy to reach",
        "For buyers in Kheda town and nearby villages, our yard is just a short drive away. Drop in during working hours or call ahead and we keep the trucks ready."
      ],
      [
        "Trucks for local work",
        "Eicher 10.59 and Tata 407 suit local goods, farm produce and market runs. Eicher 10.75 and 11.10 suit bigger loads to nearby towns and cities."
      ],
      [
        "Papers handled for you",
        "We help with RC transfer, insurance and NOC so the truck is legally yours without many trips to the RTO."
      ]
    ],
    "faq": [
      [
        "Where is your used truck yard in Kheda?",
        "Our yard is in Ratanpur, Kheda, Gujarat. Use the Google Maps link on this page for directions, or call Imran Vahora on 78019 33232."
      ],
      [
        "Can I test drive a used Eicher in Kheda?",
        "Yes. You can inspect the truck, bring your own mechanic and take a test drive at our yard before you decide."
      ],
      [
        "Do you give finance on used trucks in Kheda?",
        "Yes. We help arrange used truck finance through banks and finance companies, with a low down payment for eligible buyers."
      ]
    ]
  },
  {
    "slug": "used-eicher-trucks-nadiad",
    "name": "Nadiad",
    "h1": "Used Eicher & Tata Trucks for Nadiad Buyers",
    "title": "Used Eicher Trucks near Nadiad | Zam Zam Auto Consult",
    "desc": "Looking for a used Eicher truck near Nadiad? Zam Zam Auto Consult in Ratanpur, Kheda sells checked second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks. Clean papers, fair price, easy finance.",
    "intro": "Transporters and traders from <b>Nadiad</b> buy good second-hand Eicher and Tata trucks from our yard in <b>Ratanpur, Kheda</b>, close by in the same district.",
    "why": [
      [
        "Close to Nadiad",
        "Our yard is in the same Kheda district, so it is a short trip from Nadiad to see, check and test drive the truck yourself."
      ],
      [
        "Right truck for the job",
        "Tata 407 and Eicher 10.59 for city delivery and shifting, Eicher 10.75 for regular market loads, Eicher 11.10 and Tata LPT 709 for bigger intercity work."
      ],
      [
        "Photos before you travel",
        "WhatsApp us from Nadiad and we send photos, year, kilometres and price first, so you only come for a truck you like."
      ]
    ],
    "faq": [
      [
        "Do you sell used Eicher trucks to buyers in Nadiad?",
        "Yes. Many of our buyers are from Nadiad and nearby towns. Our yard in Ratanpur, Kheda is a short drive away."
      ],
      [
        "Can you do the RC transfer for a Nadiad buyer?",
        "Yes. We help with the ownership transfer, insurance and NOC paperwork for buyers from Nadiad."
      ],
      [
        "Which used truck is best for local work in Nadiad?",
        "For city delivery a Tata 407 or Eicher 10.59 is a good choice. For heavier loads, look at the Eicher 10.75 or 11.10. Tell us your work and we will suggest the right one."
      ]
    ]
  },
  {
    "slug": "used-eicher-trucks-anand",
    "name": "Anand",
    "h1": "Used Eicher & Tata Trucks for Anand Buyers",
    "title": "Used Eicher Trucks near Anand | Zam Zam Auto Consult",
    "desc": "Second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks for buyers in Anand. Checked condition, clean papers, RC transfer and used truck finance from Zam Zam Auto Consult, Ratanpur, Kheda.",
    "intro": "Buyers from <b>Anand</b> and nearby towns choose our yard in <b>Ratanpur, Kheda</b> for good second-hand Eicher and Tata trucks at a fair price.",
    "why": [
      [
        "Trucks for farm and dairy goods",
        "Eicher 10.59, 10.75 and Tata 407 are popular for moving milk products, vegetables, fodder and farm goods around Anand."
      ],
      [
        "Honest condition report",
        "We tell you the real condition, year, kilometres and number of previous owners of each truck before you pay."
      ],
      [
        "Easy finance",
        "We help arrange finance on used trucks for buyers from Anand, with simple paperwork."
      ]
    ],
    "faq": [
      [
        "Do you sell second-hand trucks to buyers in Anand?",
        "Yes. We sell to buyers from Anand and all of central Gujarat. WhatsApp us first and we send photos and prices."
      ],
      [
        "Which used truck is good for dairy and farm transport in Anand?",
        "The Eicher 10.59, Eicher 10.75 and Tata 407 are popular for farm and dairy goods. Tell us your load and route and we will suggest the right one."
      ],
      [
        "Can I bring my own mechanic to check the truck?",
        "Yes. You are welcome to bring your mechanic and take a test drive at our yard in Ratanpur, Kheda."
      ]
    ]
  },
  {
    "slug": "used-eicher-trucks-ahmedabad",
    "name": "Ahmedabad",
    "h1": "Used Eicher & Tata Trucks for Ahmedabad Buyers",
    "title": "Used Eicher Trucks for Ahmedabad Buyers | Zam Zam Auto Consult",
    "desc": "Buying a used Eicher truck in Ahmedabad? Zam Zam Auto Consult in Ratanpur, Kheda sells checked second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks with clean papers, fair price and easy finance.",
    "intro": "Transporters, delivery businesses and fleet owners from <b>Ahmedabad</b> come to our yard in <b>Ratanpur, Kheda</b> for good second-hand Eicher and Tata trucks at a fair price.",
    "why": [
      [
        "Worth the short drive",
        "Our yard is an easy drive from Ahmedabad. Buyers come for honest prices and trucks they can check and test drive in person."
      ],
      [
        "Trucks for city logistics",
        "Tata 407 and Eicher 10.59 for city delivery and e-commerce, Eicher 10.75 and Tata LPT 709 for regular goods, Eicher 11.10 for intercity loads."
      ],
      [
        "See it on WhatsApp first",
        "Send us your need from Ahmedabad and we share photos, year, kilometres and price, so your trip is never wasted."
      ]
    ],
    "faq": [
      [
        "Do you sell used Eicher trucks to Ahmedabad buyers?",
        "Yes. We sell to buyers across Gujarat, including Ahmedabad. Our yard in Ratanpur, Kheda is an easy drive from the city."
      ],
      [
        "Can you transfer the RC to my Ahmedabad address?",
        "Yes. We help with the RC transfer, insurance and NOC paperwork for buyers from Ahmedabad."
      ],
      [
        "Can I see the truck before travelling from Ahmedabad?",
        "Yes. WhatsApp Imran Vahora on 78019 33232 and we send photos, year, kilometres and price first."
      ]
    ]
  },
  {
    "slug": "used-eicher-trucks-gujarat",
    "name": "Gujarat",
    "h1": "Used Eicher & Tata Truck Dealer for All of Gujarat",
    "title": "Used Eicher Truck Dealer in Gujarat | Zam Zam Auto Consult, Kheda",
    "desc": "Second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks for buyers across Gujarat: Ahmedabad, Vadodara, Anand, Nadiad, Surat, Rajkot, Mehsana and more. Checked trucks, RC transfer and finance from Zam Zam Auto Consult, Kheda.",
    "intro": "Buyers from <b>all over Gujarat</b> come to our yard in <b>Ratanpur, Kheda</b>, right in central Gujarat, for good second-hand Eicher and Tata trucks at a fair price.",
    "why": [
      [
        "Central location",
        "Kheda sits between Ahmedabad and Vadodara, so our yard is easy to reach from most of Gujarat."
      ],
      [
        "Photos and price on WhatsApp first",
        "Wherever you are in Gujarat, we send photos, year, kilometres and price before you travel."
      ],
      [
        "Papers for any Gujarat RTO",
        "We help with RC transfer, insurance and NOC paperwork for buyers from any district in Gujarat."
      ]
    ],
    "faq": [
      [
        "Do you sell used Eicher trucks all over Gujarat?",
        "Yes. Buyers come from Ahmedabad, Vadodara, Anand, Nadiad, Surat, Rajkot, Mehsana, Gandhinagar and across Gujarat to our yard in Ratanpur, Kheda."
      ],
      [
        "Are you an authorised Eicher dealer?",
        "No. Zam Zam Auto Consult is an independent dealer of second-hand (pre-owned) Eicher and Tata trucks. We do not sell new trucks."
      ],
      [
        "How do I buy if I live far from Kheda?",
        "WhatsApp Imran Vahora on 78019 33232. We send photos, year, kilometres and price first, and you visit only when you like a truck."
      ]
    ]
  }
];

/** FAQs; answers may contain simple HTML (links, bold) */
export const HOME_FAQ: Faq = [
  [
    "Are your trucks new or used?",
    "We sell pre-owned (second-hand) Eicher and Tata trucks. Each truck is checked before we offer it, and we tell you its real condition, year and kilometres up front."
  ],
  [
    "Are your trucks first-owner or new?",
    "No. All our trucks are second-hand (pre-owned). They are not new and not first-owner: each truck has been owned and used before, sometimes by more than one owner. We tell you the year, kilometres, number of previous owners and condition of every truck before you buy."
  ],
  [
    "How do I know the truck is in good condition?",
    "We check the engine, gearbox, chassis, brakes, tyres and body before selling. You can also inspect the truck yourself, bring your own mechanic and take a test drive at our yard in Ratanpur, Kheda before you decide."
  ],
  [
    "Do you handle the RC transfer and papers?",
    "Yes. We verify the RC, insurance, fitness, permit and any loan NOC, and we complete the ownership transfer for you. You don't need to visit the RTO again and again."
  ],
  [
    "Can I get finance on a used truck?",
    "Yes. We work with banks and NBFCs that finance used commercial vehicles, with a low down payment and flexible tenure. Tell us your budget and we'll suggest what works."
  ],
  [
    "How is the price decided?",
    "On the truck's model, year, kilometres, condition and current market value. You get one clear price with no hidden charges added later."
  ],
  [
    "Which models do you usually have?",
    "Mainly Eicher 10.59, Eicher 10.75, Eicher 11.10, Tata 407 and Tata LPT 709. We can also find newer Eicher Pro models on request. Stock changes every week, so WhatsApp us to know what's available today."
  ],
  [
    "Which documents do I need to buy?",
    "Usually ID and address proof, PAN and photos. For finance, also bank statements and income proof. We'll tell you exactly what's needed for your case."
  ],
  [
    "Can you find a specific model for me?",
    "Yes. If the truck you want is not in stock, tell us the model, year and budget. We'll look for one and call you when we find a good one."
  ],
  [
    "Do you sell used Eicher trucks to buyers in Ahmedabad?",
    "Yes. We sell to buyers across Gujarat, including Ahmedabad, Nadiad, Anand and Vadodara. Our yard in Ratanpur, Kheda is an easy drive from Ahmedabad. WhatsApp us first and we'll share photos and prices so you only come for the right truck."
  ],
  [
    "Where can I find a good used Eicher truck near me in Kheda?",
    "At Zam Zam Auto Consult in Ratanpur, Kheda. We mainly deal in second-hand Eicher 10.75, 10.59 and 11.10 and Tata 407 and LPT 709 trucks. Call Imran Vahora on 78019 33232 to know what's in stock today."
  ]
];

export const GUIDE_FAQ: Faq = [
  [
    "Is it better to buy a used Eicher or a new one?",
    "A good second-hand Eicher earns almost the same as a new one, for a lot less money. Your EMI is lower and you start earning sooner. The key is buying a checked truck with clean papers."
  ],
  [
    "Which documents are needed to transfer a used truck?",
    "The RC, valid insurance, fitness and permit (where needed), PUC, the loan NOC and Form 35 if the truck had a loan, and ownership transfer forms (Form 29 and Form 30) signed by the seller. We prepare and check these for you."
  ],
  [
    "How many previous owners is too many?",
    "It depends on the truck. A well-maintained truck with two owners can be better than a neglected one with one. We always show you the RC and tell you the real history."
  ],
  [
    "Can I get a loan for a pre-owned Eicher truck?",
    "Yes. Banks and finance companies give loans on used commercial vehicles. We help you with the application and paperwork."
  ]
];

export const modelFaq = (name: string): Faq => [
  [`How much does a used ${name} cost?`, `The price of a second-hand ${name} depends on its year, kilometres, condition and number of previous owners. WhatsApp Imran Vahora on 78019 33232 for the trucks in stock today with photos and prices.`],
  [`Is a used ${name} first-owner?`, `No. Every ${name} we sell is second-hand and not first-owner. We show you the RC with the number of previous owners before you buy.`],
  [`Can I get finance on a used ${name}?`, "Yes. We help arrange used truck finance through banks and finance companies, with a low down payment for eligible buyers."],
  [`Where can I see a used ${name}?`, "At our yard in Ratanpur, Kheda, Gujarat. Buyers come from Kheda, Nadiad, Anand, Ahmedabad and across Gujarat. You can inspect and test drive before buying."],
];
