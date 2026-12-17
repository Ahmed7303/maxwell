/**
 * Company details shown in the footer and on the Contact page.
 * TODO: replace every value marked TODO with real data.
 */
export const site = {
  company: 'SIA "MAXWELL MANAGEMENT"',
  emails: {
    info: "info@mmngmt.lv",
    support: "support@mmngmt.lv",
  },
  phones: [
    // TODO: real phone numbers
    { display: "+371 XX XXX XXX", href: "tel:+371XXXXXXXX" },
    { display: "+XXX XX XXX XXX", href: "tel:+XXXXXXXXXXXX" },
  ],
  address: {
    lines: ["MARUPES nov., Marupe, Malinu iela 13-1,", "LV-2167, LATVIA."],
    mapQuery: "Malinu iela 13, Marupe, LV-2167, Latvia",
  },
  // TODO: registration number, VAT number and office hours
  registrationNo: "XXXXXXXXXXX",
  vatNo: "LVXXXXXXXXXXX",
  hours: "09:00 – 18:00",
};

/**
 * Contact form delivery.
 *
 * Recommended: Web3Forms (https://web3forms.com) — free, no server needed.
 * 1. Get an access key for info@mmngmt.lv on web3forms.com.
 * 2. Put it into `accessKey` below.
 * While `accessKey` is empty, the form opens the visitor's mail app
 * with a ready-made letter to `fallbackEmail` instead.
 *
 * Formspree also works: set `endpoint` to "https://formspree.io/f/<form-id>"
 * and `accessKey` to any non-empty string (it is ignored by Formspree).
 */
export const contactForm = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "", // TODO: Web3Forms access key
  fallbackEmail: site.emails.info,
};
