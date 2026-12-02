// Experience styles
export const experiences = [
  {
    id: "classic",
    name: "Classic",
    price: 299,
    salePrice: 249, // $50 off when fall sale is active
    description: "Experience the feel of the classic movie theater set up and pair it with a beautiful sunset",
    image: "/verticalSunset.jpeg",
    includes: [
      "Theater Style Seating",
      "2 hour booking",
      "100 inch Projector setup with speaker",
      "Mexican Blankets",
      "Beach-friendly decor",
    ],
  },
  {
    id: "bali",
    name: "Bali",
    price: 399,
    salePrice: 349, // $50 off when fall sale is active
    description:
      "Transport to a tropical island with boho tones, and dreamy lighting.",
    image: "/bayview_behindLow.jpeg",
    includes: [
      "Upgraded Bali Decor",
      "Backdrop Seating",
      "100 inch Projector setup with speaker",
      "Large Low Table",
      "Boho pillows",
      "2 hour booking",
      "Hanging lights",
      "Sunset-ready scene",
    ],
  },
  {
    id: "picnic",
    name: "Picnic",
    price: 349,
    description: "An intimate elegant style picnic setup without the movie screen.",
    image: "/verticalPicnic.jpeg",
    includes: [
      "2 hour booking",
      "High quality and sustainably sourced decor",
      "Macrame pillows",
      "100 inch Projector setup with speaker",
      "Blankets, throws or rugs",
      "Low laying tables with place setting for each guest",
      "Portable Bluetooth speaker",
      "String Lights",
    ],
  },
  {
    id: "seasonal",
    name: "Seasonal",
    price: 499,
    originalPrice: 599,
    description: "Fall, Holiday, or Spring themes for a magical movie night.",
    image: "/fall_night_back.jpeg",
    includes: [
      "Seasonal decor",
      "2 hour booking",
      "100 inch Projector setup with speaker",
      "Themed props",
      "Matching tableware",
      "Pillows and Blankets",
      "Themed Lighting",
      "Themed HolidaySnacks",
    ],
  },
  
];

// Seasonal Options
export const seasonalOptions = [
{
  id: "halloween",
  name: "Pumpkin Spice and Everything Nice",
  price: 449,
  description:
    "Embrace the cozy vibes of autumn with our Fall Movie Night at the bay. The perfect way to enjoy the season with a movie under the stars.",
  image: "/fall_night_back.jpeg",
  includes: [
    "Pumpkin decor",
    "Rustic lanterns",
    "Warm autumn tones",
    "2 hour booking",
    "100 inch Projector setup with speaker",
    "Seasonal blankets",
    "Autumn-themed lighting",
  ],
},
{
  id: "valentines",
  name: "Love Under the Stars",
  price: 499,
  originalPrice: 599,
  description:
    "Celebrate love with a magical Seaside Cinema experience! ✨ Cozy blankets, glowing lanterns, 🍫 chocolate, and a picture-perfect movie night.",
  image: "/vday3.jpeg",
  includes: [
    "A Dozen Roses 🌹",
    "Romantic lighting",
    "Chocolates",
    "Sparkling Cider",
    "2 hour booking",
    "100 inch Projector setup with speaker",
    "Cozy blankets",
    "Mood lighting",
  ],
},
{
  id: "christmas",
  name: "Holiday Magic",
  price: 449,
  description:
  "Imagine this: your favorite holiday movie 🎥, the gentle sound of the bay 🌊, a blanket of stars overhead, and steaming cups of hot chocolate in hand 🍫☕. Gather your loved ones for a cozy, unforgettable evening of laughter, warmth, and holiday cheer! 🎁💫",
  image: "/holiday1.JPG",
  includes: [
    "Twinkling lights",
    "Christmas trees",
    "Cozy blankets",
    "2 hour booking",
    "100 inch Projector setup with speaker",
    "Holiday decor",
    "Seasonal lighting",
  ],
},
];

// Packages
export const packages = [
  {
    id: "birthday",
    name: "Birthday",
    price: 125,
    description: "Decor and flair to celebrate any age.",
    image: "/poolsBday5Large.jpeg",
    includes: [
      "8 inch round birthday cake",
      "Birthday signage",
      "Table and Untensils",
      "Custom Birthday Signage",
    ],
  },
  {
    id: "romance",
    name: "Romance",
    price: 125,
    description: "Candles, rose petals, cozy blankets, and love vibes.",
    image: "/vday3.jpeg",
    includes: [
      "Faux Roses",
      "Candles",
      "Mood lighting",
      "Blankets",
      "Sparkling Cider",
      "Tiki Torches x2",
      "Upgraded lighting",
    ],
  },
  {
    id: "proposal",
    name: "Proposal",
    price: 300,
    description: "Give your loved one a special memory they can look back on. Custom setup for the perfect 'Yes!' moment.",
    image: "/proposal1.jpeg",
    includes: [
      "Custom sign",
      "Proposal decor",
      "Professional Photographer",
      "A dozen Roses to keep",
      "Upgraded lighting",
      "Sparkling Cider",
      "Tiki Torches x2",
      "Upgraded lighting",
    ],
  },
  {
    id: "drive-in",
    name: "Drive-in",
    price: 149,
    description: "Popcorn, candy trays, retro film signs for a nostalgic feel.",
    image: "/verticalSunset.jpeg",
    includes: [
      "Popcorn",
      "Candy and Snack Tray",
      "Movie signs",
      "Classic Theater decor",
    ],
  },
  {
    id: "none",
    name: "No Package Selected",
    price: 0,
    description: "Just the base setup",
    image: "",
    includes: [],
  },
];

// Add-ons
export const addons = [
  {
    id: "blankets",
    name: "Blankets",
    description: "Add extra blankets for your group.",
    price: 20,
  },
  {
    id: "tiki-2",
    name: "Tiki Torches (2)",
    description: "Two tiki torches for added ambiance.",
    price: 40,
  },
  {
    id: "tiki-4",
    name: "Tiki Torches (4)",
    description: "Four tiki torches to light up your space.",
    price: 75,
  },
  {
    id: "tiki-8",
    name: "Tiki Torches (8)",
    description: "Eight tiki torches for a dramatic beach glow.",
    price: 100,
  },
  {
    id: "charcuterie-sm",
    name: "Charcuterie Board Sm (2–4 people)",
    description: "Gluten-free and veggie options available.",
    price: 50,
  },
  {
    id: "charcuterie-med",
    name: "Charcuterie Board Med (5–10 people)",
    description: "A larger gourmet board for medium-sized groups.",
    price: 100,
  },
  {
    id: "charcuterie-lg",
    name: "Charcuterie Board Lg (10–20 people)",
    description: "Perfect for larger gatherings or celebrations.",
    price: 200,
  },
  {
    id: "fire-pit",
    name: "Table Top Fire Pit",
    description: "Cozy up with a warm table top fire pit.",
    price: 50,
  },
  {
    id: "fire-pit-marshmallow",
    name: "Add on Smores kit for fire pit!",
    description: "Cozy up with a warm table top fire pit.",
    price: 50,
  },
  {
    id: "custom-signage",
    name: "Custom Signage",
    description: "Custom signage for your event.",
    price: 50,
  },

  {
    id: "photographer",
    name: "Photographer",
    description: "Price varies based on photographer's current rates.",
    price: 0, // Set to 0 since it's handled separately
  },

];

// Crack Pop popcorn bag sizes
export const crackPopOptions = [
  {
    id: "crack-pop-og",
    name: "The OG",
    description: "Crack Pop popcorn for 1–2 people.",
    price: 10,
  },
  {
    id: "crack-pop-habit",
    name: "The Habit",
    description: "Crack Pop popcorn for 3–5 people.",
    price: 14,
  },
  {
    id: "crack-pop-enabler",
    name: "The Enabler",
    description: "Crack Pop popcorn party size (21 oz).",
    price: 24,
  },
];

// Utility Functions
export function calculateTotal(
  selectedExperience: string,
  selectedPackage: string,
  selectedAddons: string[],
  guestCount: number = 2,
  tableCount: number = 0,
  extraHalfHours: number = 0,
  isFallSaleEnabled: boolean = false,
  crackPopQuantities: Record<string, number> = {}
): number {
  const experiencePrice = getExperienceDisplayPrice(
    selectedExperience,
    isFallSaleEnabled
  );
  const packagePrice =
    packages.find((p) => p.id === selectedPackage)?.price || 0;
  const addonsPrice = selectedAddons
    .map((id) => {
      const addon = addons.find((a) => a.id === id);
      return addon?.price || 0;
    })
    .reduce((sum, val) => sum + val, 0);

  // Calculate guest pricing: base price includes 2 guests, each additional guest is $50
  const additionalGuests = Math.max(0, guestCount - 2);
  const guestPricing = additionalGuests * 50;

  const tablePricing = Math.max(0, tableCount) * 20;
  const extraTimePricing = Math.max(0, extraHalfHours) * 50;
  const crackPopPricing = crackPopOptions.reduce((sum, option) => {
    const quantity = Math.max(0, crackPopQuantities[option.id] || 0);
    return sum + quantity * option.price;
  }, 0);

  return (
    experiencePrice +
    packagePrice +
    addonsPrice +
    guestPricing +
    tablePricing +
    extraTimePricing +
    crackPopPricing
  );
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(0)}`;
}

export function getPackageById(id: string) {
  return packages.find((pkg) => pkg.id === id);
}

export function getExperienceById(id: string) {
  return experiences.find((exp) => exp.id === id);
}

export function getSeasonalById(id: string) {
  return seasonalOptions.find((seasonal) => seasonal.id === id);
}

export function getAddonById(id: string) {
  return addons.find((addon) => addon.id === id);
}

export function getCrackPopOptionById(id: string) {
  return crackPopOptions.find((option) => option.id === id);
}

const FALL_SALE_EXPERIENCE_IDS = new Set(["classic", "bali"]);

export function isFallSaleExperience(experienceId?: string): boolean {
  return Boolean(experienceId && FALL_SALE_EXPERIENCE_IDS.has(experienceId));
}

export function getExperienceRegularPrice(experienceId: string): number {
  return experiences.find((exp) => exp.id === experienceId)?.price || 0;
}

export function getExperienceDisplayPrice(
  experienceId: string,
  isFallSaleEnabled: boolean
): number {
  const experience = experiences.find((exp) => exp.id === experienceId);
  if (!experience) {
    return 0;
  }

  if (
    isFallSaleEnabled &&
    isFallSaleExperience(experienceId) &&
    typeof experience.salePrice === "number"
  ) {
    return experience.salePrice;
  }

  return experience.price;
}
