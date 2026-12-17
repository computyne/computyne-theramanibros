// Keep the browser and the quote endpoint in agreement on sample enquiries.
export function requiresQuotePhone(sourcePage, intent) {
  const invoiceSample = sourcePage === "/invoice-processing-services" && intent === "sample";
  const validationSample = sourcePage === "/data-validation-services" && (intent === "pilot" || intent === "sample");
  return !(invoiceSample || validationSample);
}

export function validBusinessName(name) {
  return typeof name === "string" && name.trim().length > 0 &&
    name.length <= 160 && !/[\x00-\x1f\x7f]/.test(name);
}

export function validQuotePhone(phone, required) {
  if (!phone) return !required;
  const digits = phone.replace(/\D/g, "").length;
  return /^\+?[\d ().-]+$/.test(phone) && digits >= 7 && digits <= 15;
}

export function validQuoteEmail(email) {
  return email.length <= 254 && /^[^\s@<>,;:"\\()[\]\x00-\x1f]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}$/i.test(email);
}
