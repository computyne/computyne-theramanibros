// Run with node scripts/check-enquiries.mjs. Both email providers are intercepted.
import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import { sendEnquiry, visitorDetails } from "../src/libs/enquiry.js";

const form = {
  name: "Test Customer", email: "customer@example.org", phone: "+1 202 555 0116",
  businessName: "O’Connor & Co.", requirement: "Request a pilot", intent: "pilot",
  service: "Property Data Collection Services", selection: "Parcel records",
  button: "Start a pilot", sourcePage: "/property-data-collection-services?ignore=true#form",
  projectDescription: "Please review our sample.\nThen send a quote.",
};
const request = new Headers({
  "x-forwarded-for": "192.0.2.55, 203.0.113.7", "x-vercel-ip-country": "US",
});

test("website enquiries", async t => {
  const sent = [];
  const transport = t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async mail => { sent.push(mail); return { accepted: [mail.to] }; },
  }));
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    sent.push(JSON.parse(options.body));
    return { ok: true };
  });
  const original = process.env;
  process.env = {
    ...original, RESEND_API_KEY: "", SMTP_HOST: "smtp.invalid", SMTP_PORT: "587",
    SMTP_USER: "sender@example.org", SMTP_PASS: "test", MAIL_TO: "wrong@example.org",
  };
  t.after(() => { process.env = original; });

  await t.test("mandatory fields and spam trap stop mail before transport", async () => {
    for (const key of ["name", "email", "businessName", "phone", "projectDescription", "sourcePage"]) {
      assert.equal((await sendEnquiry({ ...form, [key]: "" }, request)).status, 400, key);
    }
    for (const changes of [
      {businessName:"  "}, {businessName:"a".repeat(161)}, {businessName:"Test\nFake field"},
      {email:"x@example.org\nBcc: x@example.org"}, {sourcePage:"//unrelated.invalid"},
    ]) {
      assert.equal((await sendEnquiry({...form, ...changes}, request)).status, 400);
    }
    assert.equal((await sendEnquiry({ ...form, website: "spam" }, request)).status, 200);
    assert.equal(transport.mock.callCount(), 0);
    assert.equal(sent.length, 0);
  });
  await t.test("quote to the team with customer reply address and server metadata", async () => {
    assert.equal((await sendEnquiry({ ...form, ip:"198.51.100.1", ipCountry:"GB" }, request)).status, 200);
    const mail = sent.pop();
    assert.equal(mail.to, "info@computyne.com");
    assert.equal(mail.replyTo, form.email);
    for (const value of [form.name, form.phone, form.email, form.projectDescription, form.requirement,
      form.service, form.selection, form.button, "Business name: " + form.businessName, "United States (US)", "203.0.113.7",
      "https://www.computyne.com/property-data-collection-services"]) assert.ok(mail.text.includes(value), value);
    assert.doesNotMatch(mail.text, /198\.51\.100\.1|ignore=true|#form|192\.0\.2\.55/);
  });
  await t.test("invoice samples keep their optional phone exception", async () => {
    assert.equal((await sendEnquiry({...form, sourcePage:"/invoice-processing-services", phone:"", intent:"sample"}, request)).status, 200);
    assert.equal(sent.length, 1);
    sent.pop();
  });
  await t.test("validation samples allow a blank phone, quotes and consultations require one", async () => {
    const sample = {...form, sourcePage:"/data-validation-services", phone:""};
    for (const intent of ["pilot", "sample"]) {
      assert.equal((await sendEnquiry({...sample, intent}, request)).status, 200);
      assert.match(sent.pop().text, /Phone: Not provided/);
    }
    for (const intent of ["quote", "consult", "contact"]) {
      assert.equal((await sendEnquiry({...sample, intent}, request)).status, 400);
    }
    assert.equal((await sendEnquiry({...sample, phone:"invalid"}, request)).status, 400);
    assert.equal(sent.length, 0);
  });
  await t.test("contact enquiry preserves source page and form URL with Resend", async () => {
    process.env.RESEND_API_KEY = "test";
    process.env.QUOTE_FROM_EMAIL = "sender@example.org";
    const headers = new Headers({
      host: "localhost:3000", referer: "http://localhost:3000/contact-us?private=yes",
      "cf-connecting-ip": "2001:db8::1", "cf-ipcountry": "IN",
    });
    const result = await sendEnquiry({ ...form, intent:"contact", originPage:"/blog/news#ref", requirement:"Send an enquiry" }, headers);
    assert.equal(result.status, 200);
    const mail = sent.pop();
    assert.deepEqual(mail.to, ["info@computyne.com"]);
    assert.equal(mail.reply_to, form.email);
    assert.match(mail.subject, /Contact Us/);
    assert.ok(mail.text.includes("Business name: " + form.businessName));
    assert.match(mail.text, /Enquiry page: https:\/\/www.computyne.com\/blog\/news\nForm page: https:\/\/www.computyne.com\/contact-us\n/);
    assert.match(mail.text, /2001:db8::1/);
    assert.match(mail.text, /India \(IN\)/);
    assert.doesNotMatch(mail.text, /private=yes|#ref/);
  });
  await t.test("a business enquiry works without a country or a location header", async () => {
    const result = await sendEnquiry({...form, businessName:"  商店  ", country:"CA"}, new Headers());
    assert.equal(result.status, 200);
    const mail = sent.pop();
    assert.match(mail.text, /Business name: 商店\n/);
    assert.match(mail.text, /IP country \(provider\): Unavailable/);
    assert.doesNotMatch(mail.text, /Canada/);
  });
  await t.test("missing or invalid network data is marked unavailable", () => {
    assert.deepEqual(visitorDetails(new Headers({"x-forwarded-for":"unknown", "cf-ipcountry":"XX"})), {ip:"Unavailable", location:"Unavailable"});
    assert.equal(visitorDetails(new Headers({"x-real-ip":"::ffff:203.0.113.8"})).ip, "203.0.113.8");
  });
});
