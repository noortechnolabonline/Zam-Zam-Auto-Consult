// ===== Business details used across the whole site =====
export const SITE = {
  url: "https://www.zamzam-autoconsult.online",
  name: "Zam Zam Auto Consult",
  altNames: ["ZamZam Auto Consult", "Zamzam Autoconsult", "Zam Zam Autoconsult", "ZamZam Autoconsult Kheda", "Zam Zam Auto Consult Kheda"],
  owner: "Imran Majidbhai Vahora",
  address: { street: "Ratanpur", locality: "Kheda", region: "Gujarat", postalCode: "387570", country: "IN", text: "Ratanpur, Kheda, Gujarat 387570" },
  hours: "Mon – Sat, 9 AM – 7 PM",
  mapUrl: "https://maps.google.com/?q=Ratanpur,+Kheda,+Gujarat,+India",
  mapEmbed: "https://maps.google.com/maps?q=Ratanpur,%20Kheda,%20Gujarat,%20India&z=14&output=embed",
  ogImage: "/assets/og-image.jpg",
  areas: ["Kheda", "Nadiad", "Anand", "Ahmedabad", "Vadodara", "Matar", "Mahemdabad", "Petlad", "Borsad", "Kapadvanj", "Dholka", "Gandhinagar"],
} as const;

export const PHONES = {
  imran: { name: "Imran Vahora", display: "+91 78019 33232", short: "78019 33232", tel: "tel:+917801933232", schema: "+91-78019-33232" },
  majid: { name: "Abdul Majid Vahora", display: "+91 80005 47010", short: "80005 47010", tel: "tel:+918000547010", schema: "+91-80005-47010" },
} as const;

export const WHATSAPP_NUMBER = "917801933232";
export const wa = (text?: string) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
/** English home and Gujarati page point to each other for Google */
export const HOME_LANGS = { "en-IN": "/", "gu-IN": "/gu", "x-default": "/" };
export const abs = (path: string) => SITE.url + (path === "/" ? "/" : path);
