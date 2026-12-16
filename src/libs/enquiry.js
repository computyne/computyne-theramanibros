import { isIP } from "node:net";
import { countries } from "./enquiryCountries.js";
import { requiresQuotePhone, validBusinessName, validQuoteEmail, validQuotePhone } from "./quoteRules.js";
import { quoteMailer } from "./quoteMail.js";

const site = "https://www.computyne.com";
const clean = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
const line = (value, max) => clean(value, max).replace(/[\u0000-\u001f\u007f]+/g, " ");
const invalid = { status: 400, error: "Please complete all required fields with valid details." };

function pagePath(value) {
  const path = line(value, 500);
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return "";
  return new URL(path, site).pathname;
}

function referringPage(headers) {
  const ref = headers.get("referer");
  if (!ref || !URL.canParse(ref)) return "";
  const url = new URL(ref);
  return url.host === headers.get("host") ? pagePath(url.pathname) : "";
}

function country(value) {
  const code = clean(value, 3).toUpperCase();
  return Object.hasOwn(countries, code) ? countries[code] + " (" + code + ")" : "";
}

function address(value) {
  const ip = value?.trim();
  if (!ip || !isIP(ip)) return "";
  return ip.replace(/^::ffff:(?=\d+\.)/i, "");
}

// Informational only. The public edge must overwrite client-supplied forwarding
// headers. Take the nearest forwarded address on a single-proxy deployment.
export function visitorDetails(headers) {
  const forwarded = headers.get("x-forwarded-for")?.split(",").at(-1);
  const ip = address(headers.get("cf-connecting-ip")) || address(forwarded)
    || address(headers.get("x-real-ip"));
  const location = country(headers.get("x-vercel-ip-country")) || country(headers.get("cf-ipcountry"))
    || country(headers.get("cloudfront-viewer-country")) || country(headers.get("x-country-code"));
  return { ip: ip || "Unavailable", location: location || "Unavailable" };
}

export async function sendEnquiry(body, headers, { legacyContact = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return invalid;
  if (clean(body.website, 200)) return { status: 200 };

  const name = line(body.name, 100);
  const email = clean(body.email, 255).toLowerCase();
  const phone = clean(body.phone, 30);
  const message = clean(body.projectDescription, 5000);
  const service = line(body.service, 240);
  const requirement = line(body.requirement, 400);
  const intent = line(body.intent, 50);
  const formPage = referringPage(headers) || pagePath(body.sourcePage) || (legacyContact ? "/contact-us" : "");
  const origin = pagePath(body.originPage) || formPage;
  if (name.length < 2 || !validQuoteEmail(email) || !validBusinessName(body.businessName) || !formPage ||
      !validQuotePhone(phone, requiresQuotePhone(formPage, intent)) ||
      (!legacyContact && (!intent || requirement.length < 3)) ||
      message.length < 10) return invalid;

  const { ip, location } = visitorDetails(headers);
  const form = legacyContact || formPage === "/contact-us" ? "Contact Us" : "Project enquiry";
  const caseStudy = line(body.caseStudy, 240);
  const article = line(body.article, 240);
  const selection = line(body.selection, 240);
  const button = line(body.button, 150);
  const text = [
    form, "",
    "Name: " + name, "Email: " + email, "Phone: " + (phone || "Not provided"),
    "Business name: " + body.businessName.trim(),
    "", "Enquiry type: " + intent,
    ...(service ? ["Service: " + service] : []),
    ...(selection ? ["Selected option: " + selection] : []),
    ...(requirement ? [(legacyContact ? "Subject: " : "Requirement: ") + requirement] : []),
    ...(caseStudy ? ["Case study: " + caseStudy] : []),
    ...(article ? ["Article: " + article] : []),
    ...(button ? ["Button: " + button] : []),
    "Enquiry page: " + site + origin,
    "Form page: " + site + formPage,
    "IP address: " + ip, "IP country (provider): " + location,
    "Submitted: " + new Date().toISOString(),
    "", "Message", message,
  ].join("\n");

  try {
    const send = quoteMailer();
    if (!send) return { status: 503, error: "The enquiry form is temporarily unavailable." };
    await send({ replyTo: email, subject: [form, service, requirement, name].filter(Boolean).join(" – "), text });
    return { status: 200 };
  } catch {
    // Never log customer fields, provider credentials or mail response bodies.
    console.error("Enquiry delivery failed.");
    return { status: 502, error: "We couldn't send your request. Please try again shortly." };
  }
}
