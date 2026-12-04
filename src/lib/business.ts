/** Placeholder business and contact details — replace with live details before launch. */
export const business = {
  name: "W Company",
  city: "Jelenia Góra",
  postalCode: "00-000",
  phones: [
    { display: "000 000 000", href: "tel:+48000000000" },
    { display: "000 000 001", href: "tel:+48000000001" },
  ],
  email: "kontakt@example.com",
} as const;

export const primaryPhone = business.phones[0];
