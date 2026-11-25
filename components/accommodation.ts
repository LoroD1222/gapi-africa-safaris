export const accommodationOptions = ["Comfort", "Premium", "Luxury"] as const;

export const accommodationStyles = {
  Comfort: {
    summary: "Comfort selected — Mapito Lodge and Zanzcrown Hotel.",
    serengeti: {
      title: "Mapito Lodge",
      description: "GAPI’s budget-friendly Serengeti suggestion, subject to availability and confirmation in your personalized quote.",
      image: "/images/stay-comfort-serengeti.webp",
      imageAlt: "Thatched-roof tented cottages among trees at Ikoma, an example of a simple safari camp",
      imageCredit: "/image-credits.html#comfort-safari",
    },
    zanzibar: {
      title: "Zanzcrown Hotel",
      description: "GAPI’s budget-friendly Zanzibar suggestion, subject to availability and confirmation in your personalized quote.",
      image: "/images/stay-comfort-zanzibar.webp",
      imageAlt: "Small beach cottages and thatched parasols beneath Zanzibar palms",
      imageCredit: "",
    },
  },
  Premium: {
    summary: "Premium selected — Kubu Kubu Lodge and Nungwi / Kendwa.",
    serengeti: {
      title: "Kubu Kubu Lodge",
      description: "GAPI’s premium Serengeti suggestion, combining a comfortable safari setting with easy access to the surrounding plains.",
      image: "/images/stay-serengeti.webp",
      imageAlt: "Canvas safari lodge with a wooden veranda",
      imageCredit: "",
    },
    zanzibar: {
      title: "Nungwi / Kendwa",
      description: "GAPI’s premium Zanzibar suggestion, with a stay around the island’s popular Nungwi or Kendwa beach area.",
      image: "/images/stay-zanzibar.webp",
      imageAlt: "Zanzibar beach resort framed by palms",
      imageCredit: "",
    },
  },
  Luxury: {
    summary: "Luxury selected — Four Seasons Safari Lodge Serengeti and Zuri Zanzibar.",
    serengeti: {
      title: "Four Seasons Safari Lodge Serengeti",
      description: "GAPI’s luxury Serengeti suggestion, subject to availability, room category and confirmation in your personalized quote.",
      image: "/images/stay-luxury-serengeti.webp",
      imageAlt: "Infinity pool and loungers overlooking the landscape at a Serengeti safari lodge",
      imageCredit: "/image-credits.html#luxury-safari",
    },
    zanzibar: {
      title: "Zuri Zanzibar",
      description: "GAPI’s luxury Zanzibar suggestion, subject to availability, room category and confirmation in your personalized quote.",
      image: "/images/stay-luxury-zanzibar.webp",
      imageAlt: "Aerial view of beachfront villas, palm gardens and a pier in Zanzibar",
      imageCredit: "",
    },
  },
} as const;
