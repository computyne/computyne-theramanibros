// Short labels identify the current article without repeating a long headline in the breadcrumb.
const articles = {
  "outsourcing-budget-checklist": ["2027 outsourcing budget", null, "science", "check"],
  "freight-invoice-audit-before-carrier-contract-renewal": ["Carrier contract renewal", null, "truck", "invoice"],
  "back-office-outsourcing-sop-documentation-offshore-teams": ["Back office outsourcing", null, "document", "team"],
  "virtual-assistants-and-ai-tools-lean-leadership-teams": ["Virtual assistants and AI", null, "assistant", "check"],
  "time-recruiters-waste-on-cv-formatting": ["CV formatting time", "How Much Time Do Recruiters Spend Formatting CVs?", "team", "clock"],
  "manage-ecommerce-product-catalog": ["Managing large product catalogues", "How to Manage 10,000+ Ecommerce Products Accurately", "cart", "check"],
  "freight-invoice-audit-checklist": ["Freight invoice audit checklist", "Freight Invoice Audit Checklist for 12 Billing Errors", "truck", "research"],
  "invoice-processing-outsourcing-month-end-close": ["Month-end invoice processing", "Invoice Processing Outsourcing for Month-End Close", "invoice", "assistant"],
  "ecommerce-invoice-processing": ["Ecommerce invoice processing", "How to Process High Volumes of Ecommerce Invoices", "cart", "invoice"],
  "finance-and-accounting-bpo-benefits": ["Finance and accounting BPO", "Why SMEs Choose Finance and Accounting BPO in 2026", "science", "invoice"],
  "bulk-invoice-validation-guide": ["Bulk invoice validation", "Bulk Invoice Validation Guide for Enterprise AP Teams", "invoice", "check"],
  "resume-formatting-services-guide": ["Global resume formatting", "Resume Formatting Standards for the UK, US, UAE and APAC", "document", "review"],
  "best-virtual-assistant-services-businesses-2026": ["Virtual assistant comparison", "Best Virtual Assistant Services for Businesses in 2026", "assistant", "team"],
  "best-resume-processing-services-bulk-volumes": ["Bulk resume processing", "Best Bulk Resume Processing Services Compared for 2026", "team", "list"],
  "why-startups-hire-virtual-assistants": ["Virtual assistants for startups", "Why Startup Founders Hire Virtual Assistants in 2026", "assistant", "clock"],
  "how-invoice-validation-works": ["How invoice validation works", "How Invoice Validation Prevents AP Errors and Fraud", "invoice", "review"],
  "data-entry-outsourcing-what-businesses-should-know": ["Choosing a data entry partner", "How to Choose a Data Entry Outsourcing Partner", "entry", "team"],
  "real-estate-data-collection-due-diligence": ["Real estate due diligence", "Real Estate Data Collection for Faster Due Diligence", "house", "research"],
  "consent-gap-ai-data-enrichment-services-2026": ["AI data enrichment and consent", "AI Data Enrichment and the Consent Gap in 2026", "entry", "lock"],
  "what-is-a-prompt-engineer-and-why-hire-one": ["Hiring a prompt engineer", "What Is a Prompt Engineer and Why Hire One?", "prompt", "spark"],
  "human-oversight-in-automated-invoice-processing": ["Human review of invoices", "How Human Review Catches AI Invoice Validation Errors", "invoice", "team"],
  "how-to-cleanse-data-in-excel": ["Data cleansing in Excel", "How to Cleanse Data in Excel in 8 Steps", "entry", "check"],
  "human-in-the-loop-real-estate-data-entry": ["Human review of property data", "Human-in-the-Loop AI for Real Estate Data Entry", "house", "team"],
  "ai-ocr-invoice-processing-automation-2026": ["AI and OCR for invoices", "AI and OCR for Invoice Data Entry in 2026", "invoice", "spark"],
  "what-is-resume-parsing-a-beginners-guide": ["Resume parsing", "What Is Resume Parsing? A Beginner’s Guide", "team", "entry"],
  "pre-vs-post-freight-audit-cost-savings": ["Pre-audit vs post-audit", "Freight Pre-Audit vs Post-Audit Cost Savings", "truck", "clock"],
  "outsource-vs-inhouse-freight-audit-roi-comparison": ["Freight audit ROI", "Outsourced vs In-House Freight Audit ROI Comparison", "truck", "science"],
  "real-estate-data-collection-use-cases-and-sources": ["Property data sources", "Real Estate Data Collection Sources and 7 Use Cases", "house", "entry"],
  "outsource-real-estate-data-entry": ["Real estate data entry ROI", "The ROI of Outsourced Real Estate Data Entry", "house", "science"],
};

export function articleDetails(item) {
  const [label, title, icon, badge] = articles[item.slug] || [item.title, item.meta?.metaTitle, "document", "check"];
  const description = item.slug === "time-recruiters-waste-on-cv-formatting"
    ? "Estimate how much time and money UK and Australian recruiters spend formatting CVs, and compare in-house work with outsourced support."
    : item.meta?.metaDescription;
  return {
    label, title: title || item.meta?.metaTitle || item.title, icon, badge,
    description: description && description.length <= 154 ? description : item.answerSummary || description || item.subtitle || item.title,
    author: (item.author || "Computyne Editorial").replace(/^By:\s*/i, ""),
    summary: item.answerSummary || item.subtitle || description,
  };
}

export function plain(nodes) {
  return (nodes || []).map(n => {
    if (typeof n === "string") return n;
    if (["svg", "img"].includes(n.tag)) return "";
    const text = plain(n.children);
    return ["a", "span", "b", "i", "em", "strong", "code"].includes(n.tag) ? text : " " + text + " ";
  }).join("").replace(/\s+/g, " ");
}

export function articleOutline(content) {
  const headings = [];
  function visit(nodes) {
    for (const node of nodes) {
      if (typeof node === "string") continue;
      if (node.attrs["data-blog-calculator"] === "cv") {
        headings.push({id: "calculate-your-own-cv-formatting-cost", label: "Calculate your own CV formatting cost"});
      } else if (["h2", "h3"].includes(node.tag) && node.attrs.id) {
        headings.push({id: node.attrs.id, label: plain(node.children).trim(), level: node.tag});
      } else visit(node.children);
    }
  }
  visit(content.body);
  const shortOutline = headings.filter(h => h.level === "h2").length <= 3;
  const sections = headings.filter(h => h.label && (shortOutline || h.level !== "h3") && !/ravinder-singh|table-of-contents/.test(h.id));
  const wordCount = plain(content.body).trim().split(/\s+/).filter(Boolean).length;
  return {sections, wordCount, minutes: Math.max(1, Math.ceil(wordCount / 200))};
}

// Local decoration for the legacy card groups. The content renderer accepts SVG nodes.
const cardSymbols = {
  "cards hid": [
    "M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm0 4v5l4 2",
    "M4 4h11v12H4zM8 8h4m-4 4h3m8-4h1v13H9v-1",
    "M12 3 2 20h20L12 3Zm0 6v5m0 3h.01",
    "M3 7h12m-9 5h15l-4-4m4 4-4 4M3 17h9",
    "M3 7h16v10H3zM22 10v4M6 10v4",
  ],
  "cards svc": [
    "M3 4h18v16H3zM3 9h18M9 9v11m6-8v5m-3-2.5h6",
    "M4 13 14 3l7 7-10 10H7l-5-5zM8 9l7 7M9 20h12",
    "M4 4h10v16H4zM7 9h4m-4 4h3m8-7v8m-4-4h8",
    "M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4",
    "M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8h.01",
    "M3 5h12m-4-4 4 4-4 4M21 19H9m4-4-4 4 4 4M3 12h18",
    "M3 4h3l2 11h11l2-8H7M10 19h.1m7 0h.1M10 10h7",
    "M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5zM8 11l3 3 5-5",
  ],
};

function cardIcon(path) {
  return {
    tag:"span", attrs:{class:"post-symbol", "aria-hidden":"true"}, children:[{
      tag:"svg",
      attrs:{viewbox:"0 0 24 24", width:23, height:23, fill:"none", stroke:"currentColor",
        "stroke-width":1.7, "stroke-linecap":"round", "stroke-linejoin":"round"},
      children:[{tag:"path", attrs:{d:path}, children:[]}]
    }]
  };
}

const factSymbols = {
  "Best for:": "M3 20v-2a6 6 0 0 1 12 0v2M9 4a3.5 3.5 0 1 0 .01 7A3.5 3.5 0 0 0 9 4M16 5a3 3 0 0 1 0 6m1 3q4 1 4 6",
  "Pricing:": "M3 4h9l9 9-8 8L3 11zM8 7a1 1 0 1 0 .01 2A1 1 0 0 0 8 7",
  "Accuracy:": "M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5zM8 11l3 3 5-5",
  "Turnaround:": "M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm0 4v5l4 2",
  "Onboarding:": "M4 5h16v16H4zM8 3v5m8-5v5M4 11h16m-12 5 3 2 5-5",
  "Solution:": "M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9ZM8 12l3 3 5-6",
};

// A run of bold labels and values forms a comparison. Leave ordinary emphasis alone.
function comparisonFacts(children) {
  const facts = [];
  for (const child of children) {
    const text = child.children?.length === 1 && child.children[0];
    if ((child.tag === "strong" || child.tag === "b") && typeof text === "string" && text.trim().endsWith(":")) {
      facts.push({label:text.trim(), value:[]});
    } else if (child.tag === "em" && typeof text === "string" && text.startsWith("Solution:")) {
      facts.push({label:"Solution:", value:[text.slice("Solution:".length)]});
    } else if (facts.length) {
      facts.at(-1).value.push(child);
    } else if (typeof child !== "string" || child.trim()) {
      return null;
    }
  }
  if (facts.length < 2 || facts.some(f => !f.value.length)) return null;
  return facts.map(({label, value}) => {
    const symbol = factSymbols[label] || "M4 4h16v16H4zM8 9h8m-8 6h5";
    return {tag:"div", attrs:{class:"post-fact"}, children:[
      {tag:"strong", attrs:{role:"term"}, children:[cardIcon(symbol),label]},
      {tag:"div", attrs:{role:"definition"}, children:prepareBody(value)}
    ]};
  });
}

// Only compact short, independent items. Lists with paragraphs, nested lists or
// custom layouts keep their original structure and reading order.
function isCompactList(node) {
  const items = node.children;
  return (!node.attrs.class || ["ticks","chips"].includes(node.attrs.class)) &&
    items.length >= 5 && items.every(item => item.tag === "li" &&
      item.children.every(part => typeof part === "string" || ["a","strong","em","span","b"].includes(part.tag)) &&
      plain(item.children).trim().length <= 82);
}

function processDiagram(alt) {
  const [sequence, ...details] = alt.split(/\s+\d+\.\s+/);
  const steps = details.map(detail => detail.match(/^([^:]+):\s+(.+)$/));
  if (!steps.length || steps.some(step => !step)) {
    return {tag:"p", attrs:{}, children:[alt]};
  }
  // The catalogue diagram includes an editorial takeaway after the last step.
  const [last, note] = steps.at(-1)[2].split(/ (?=The important point is that catalog management)/);
  const items = steps.map(([,title,description], index) => ({
    tag:"li", attrs:{}, children:[
      {tag:"strong", attrs:{}, children:[title]},
      {tag:"span", attrs:{}, children:[index === steps.length - 1 ? last : description]}
    ]
  }));
  const children = [{tag:"ol", attrs:{class:"post-workflow", "aria-label":sequence}, children:items}];
  if (note) children.push({tag:"p", attrs:{class:"post-process-note"}, children:[note]});
  return {tag:"div", attrs:{class:"post-process"}, children};
}

export function prepareBody(nodes) {
  return nodes.map(node => {
    if (typeof node === "string") return node;
    const {tag, attrs} = node;
    if (tag === "ul") {
      const children = prepareBody(node.children);
      const labelled = !attrs.class && children.length >= 3 &&
        children.every(li => li.children?.[0]?.tag === "strong");
      const layout = labelled ? "post-points" : isCompactList(node) ? "post-compact-list" : "";
      const className = [attrs.class, layout].filter(Boolean).join(" ");
      return {...node, attrs:className ? {...attrs, class:className} : attrs, children};
    }
    if (tag === "p" || tag === "li") {
      const facts = comparisonFacts(node.children);
      if (facts) {
        const className = [attrs.class, "post-facts"].filter(Boolean).join(" ");
        return {tag:tag === "li" ? "li" : "div", attrs:{...attrs, class:className}, children:facts};
      }
    }
    if (tag === "table") {
      const columns = node.children.find(n => n.tag === "tbody")?.children[0]?.children.length;
      const children = prepareBody(node.children).map(group => {
        if (group.tag !== "thead") return group;
        const rows = group.children.map(row => {
          const cells = row.children.map(cell => ({...cell, attrs:{...cell.attrs, scope:"col"}}));
          // A table with a row-label column can omit its empty corner in the source.
          if (cells.length === columns - 1) cells.unshift({tag:"td", attrs:{}, children:[]});
          return {...row, children:cells};
        });
        return {...group, children:rows};
      });
      const headers = children.find(child => child.tag === "thead")?.children[0]?.children;
      if (columns === 2 && headers?.length === 2) {
        const isCost = /cost|price|rate/i.test(plain(headers[1].children));
        const className = [attrs.class, isCost ? "post-costs" : "post-pairs"].filter(Boolean).join(" ");
        return {...node, attrs:{...attrs, class:className}, children};
      }
      return {...node, children};
    }
    const symbols = cardSymbols[attrs.class];
    if (symbols) {
      const children = prepareBody(node.children).map((card, i) =>
        symbols[i] ? {...card, children:[cardIcon(symbols[i]), ...card.children]} : card);
      return {...node, children};
    }
    // Use the embedded diagram's text alternative for a responsive, selectable workflow.
    if (tag === "img" && attrs.src?.startsWith("data:")) {
      return processDiagram(attrs.alt);
    }
    if (tag === "a" && attrs.href?.startsWith("/") && attrs.href.length > 1 && attrs.href.endsWith("/")) {
      return {...node, attrs:{...attrs, href:attrs.href.slice(0,-1)}};
    }
    return {...node, children:prepareBody(node.children)};
  });
}
