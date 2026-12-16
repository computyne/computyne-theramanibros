"use client";
import { useEffect } from "react";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";

export default function Enquiry({ config }) {
  useEffect(() => {
    const main = document.getElementById("extraction-main");
    function handle(event) {
      const button = event.target.closest?.(
        "button[data-quote-for='service-enquiry']",
      );
      const sample = event.target.closest?.("a[data-service-sample]");
      if (!main?.contains(button || sample)) return;
      const intent = button?.dataset.quoteIntent;
      if (Array.isArray(window.dataLayer))
        window.dataLayer.push({
          event: sample
            ? "data_extraction_sample_download"
            : "data_extraction_enquiry_click",
          placement: (button || sample).closest("section")?.id,
          ...(sample ? { file: sample.download } : {}),
          ...(intent ? { intent } : {}),
        });
    }
    main?.addEventListener("click", handle);
    return () => main?.removeEventListener("click", handle);
  }, []);
  return <ServiceQuoteForm id="service-enquiry" config={config} />;
}
