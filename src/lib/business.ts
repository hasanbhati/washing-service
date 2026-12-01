/** Contact facts from the business's Facebook Page (scraped 30 Nov 2026). */
export const business = {
  name: "Washing service",
  city: "Jelenia Góra",
  postalCode: "58-506",
  phones: [
    { display: "603 545 855", href: "tel:+48603545855" },
    { display: "794 990 703", href: "tel:+48794990703" },
  ],
  email: "washingservice@wp.pl",
  facebook: "https://www.facebook.com/profile.php?id=61576276970005",
  followers: 206,
} as const;

export const primaryPhone = business.phones[0];
