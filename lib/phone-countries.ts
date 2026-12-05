import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";

const regionNames = new Intl.DisplayNames("en", { type: "region" });
const dialCodes = new Map<string, string>(getCountries().map((iso) => [iso, getCountryCallingCode(iso)]));
// These territories use another country's numbering plan.
dialCodes.set("EH", getCountryCallingCode("MA"));
dialCodes.set("PN", getCountryCallingCode("NZ"));

// Generate the labels and sort order on the server so they use one set of locale data.
export const phoneCountries = Array.from(dialCodes, ([iso, code]) => ({
  iso,
  name: regionNames.of(iso) ?? iso,
  dialCode: `+${code}`,
  flag: String.fromCodePoint(...Array.from(iso, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65)),
})).sort((a, b) => a.name.localeCompare(b.name, "en"));

export type PhoneCountry = (typeof phoneCountries)[number];
