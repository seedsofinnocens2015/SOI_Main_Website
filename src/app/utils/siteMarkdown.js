export const AGENT_LINK_HEADER =
  '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"';

export function prefersMarkdown(acceptHeader) {
  if (!acceptHeader || typeof acceptHeader !== 'string') return false;

  const entries = acceptHeader.split(',');
  let markdownQ = -1;
  let htmlQ = -1;

  for (const raw of entries) {
    const parts = raw.trim().split(';');
    const mediaType = (parts[0] || '').trim().toLowerCase();
    let q = 1.0;

    for (let i = 1; i < parts.length; i += 1) {
      const param = parts[i].trim().toLowerCase();
      if (param.startsWith('q=')) {
        const parsed = parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }

    if (mediaType === 'text/markdown') {
      markdownQ = Math.max(markdownQ, q);
    } else if (mediaType === 'text/html' || mediaType === 'application/xhtml+xml') {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

export const HOMEPAGE_MARKDOWN = `# Seeds of Innocens IVF

**Your Journey to Parenthood Starts Here.** Care that goes beyond pregnancy.

Seeds of Innocens IVF is one of Asia's leading fertility hospital chains, founded in 2015 by Dr. Gauri Agarwal and Dr. Rajat Arora. We operate over 35 centres across 8+ states in India as well as international centres including Oman, and feature a laboratory collaborated with the Department of Reproductive Sciences, University of Gent, Belgium.

## Key Outcomes

- **21,000+** Healthy Babies Delivered
- **35+** IVF Centres
- **78%** Reported Success Rate
- **30+** Dedicated Fertility Specialists

## Contact & Appointments

- **Phone:** [+91-9810350512](tel:+919810350512)
- **Email:** [info@seedsofinnocence.com](mailto:info@seedsofinnocence.com)
- **Hours:** Monday - Sunday, 9:00 AM - 7:00 PM IST
- **Flagship HQ Address:** 3, opposite Aurobindo College, MMTC Colony, Malviya Nagar, New Delhi, Delhi 110017, India
- **Book Appointment:** [https://www.seedsofinnocens.com/contact/book-appointment/](https://www.seedsofinnocens.com/contact/book-appointment/)
- **Request a Call Back:** [https://www.seedsofinnocens.com/contact/call-back-form/](https://www.seedsofinnocens.com/contact/call-back-form/)
- **Centre Locator:** [https://www.seedsofinnocens.com/contact/centre-locator/](https://www.seedsofinnocens.com/contact/centre-locator/)

## Fertility Treatments

- [IUI, IVF & ICSI](https://www.seedsofinnocens.com/fertility-treatments/ivf/) — Core assisted reproductive technology and in-vitro fertilization.
- [Genetic Testing (PGT-A, PGT-M, PGT-SR)](https://www.seedsofinnocens.com/genetic-testing-screening/genetic-testing/) — Chromosomal and inherited condition screening for embryos.
- [Blastocyst Transfer](https://www.seedsofinnocens.com/fertility-treatments/blastocyst-transfer/) — Day 5–6 embryo culture and transfer.
- [Cryopreservation (Egg, Sperm & Embryos)](https://www.seedsofinnocens.com/ivf-procedures-preservation/cryopreservation/) — Fertility preservation for future use.
- [PRP & Ovarian Rejuvenation](https://www.seedsofinnocens.com/ivf-procedures-preservation/prp/) — Non-surgical ovarian rejuvenation therapy.
- [TESA / PESA](https://www.seedsofinnocens.com/male-infertility-treatments/tesa-pesa/) — Surgical sperm retrieval for male infertility.
- [Donor Program](https://www.seedsofinnocens.com/ivf-procedures-preservation/donor-program/) — Donor egg, sperm, and embryo options.
- [Surrogacy](https://www.seedsofinnocens.com/ivf-procedures-preservation/surrogacy/) — Ethical, medically guided surrogacy support.
- [Genetic Counselling](https://www.seedsofinnocens.com/genetic-testing-screening/genetic-factors/) — Understanding and managing genetic risks in family planning.
- [Laparoscopy & Hysteroscopy](https://www.seedsofinnocens.com/surgeries/hysteroscopy/) — Minimally invasive diagnostic and corrective surgery.

## Locations

- **Delhi:** [Malviya Nagar](https://www.seedsofinnocens.com/delhi/best-ivf-centre-in-malviyanagar/), [Janakpuri](https://www.seedsofinnocens.com/delhi/best-ivf-centre-in-janakpuri/), [Pitampura](https://www.seedsofinnocens.com/delhi/best-ivf-centre-in-pitampura/)
- **Uttar Pradesh:** [Ghaziabad](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-ghaziabad/), [Lucknow](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-lucknow/), [Kanpur](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-kanpur/), [Agra](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-agra/), [Gorakhpur](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-gorakhpur/), [Meerut](https://www.seedsofinnocens.com/uttar-pradesh/best-ivf-centre-in-meerut/)
- **Haryana:** [Gurugram](https://www.seedsofinnocens.com/haryana/best-ivf-centre-in-gurugram/), [Faridabad](https://www.seedsofinnocens.com/haryana/best-ivf-centre-in-faridabad/)
- **Bihar:** [Patna](https://www.seedsofinnocens.com/bihar/best-ivf-centre-in-patna/), [Muzaffarpur](https://www.seedsofinnocens.com/bihar/best-ivf-centre-in-muzaffarpur/)
- **Jharkhand:** [Ranchi](https://www.seedsofinnocens.com/jharkhand/best-ivf-centre-in-ranchi/), [Dhanbad](https://www.seedsofinnocens.com/jharkhand/best-ivf-centre-in-dhanbad/), [Bokaro](https://www.seedsofinnocens.com/jharkhand/best-ivf-centre-in-bokaro/)
- **Kerala:** [Kochi](https://www.seedsofinnocens.com/kerala/best-ivf-centre-in-kochi/), [Kasaragod](https://www.seedsofinnocens.com/kerala/best-ivf-centre-in-kasaragod/)
- **Other States:** [Guwahati, Assam](https://www.seedsofinnocens.com/assam/best-ivf-centre-in-guwahati/), [Haldwani, Uttarakhand](https://www.seedsofinnocens.com/uttarakhand/best-ivf-centre-in-haldwani/), [Kolkata, West Bengal](https://www.seedsofinnocens.com/west-bengal/best-ivf-centre-in-kolkata/), [Jammu](https://www.seedsofinnocens.com/jammu-kashmir/best-ivf-centre-in-jammu/), [Srinagar](https://www.seedsofinnocens.com/jammu-kashmir/best-ivf-centre-in-srinagar/)
- **International:** [Mabela, Muscat, Oman](https://www.seedsofinnocens.com/best-ivf-centre-in-mabela-muscat/)

## Frequently Asked Questions & Resources

- [Female FAQs](https://www.seedsofinnocens.com/female-faqs/)
- [Male FAQs](https://www.seedsofinnocens.com/male-faqs/)
- [Genetic FAQs](https://www.seedsofinnocens.com/genetic-faqs/)
- [Learning FAQs](https://www.seedsofinnocens.com/learning-faqs/)
- [Fertility Calculators](https://www.seedsofinnocens.com/resources/fertility-calculator/)
- [IVF Cost Guide](https://www.seedsofinnocens.com/cost/)
- [Our Doctors](https://www.seedsofinnocens.com/ivf-doctors/)
- [Latest Blogs](https://www.seedsofinnocens.com/blogs/)
- [Training Academy](https://www.seedsofinnocens.com/training-academy/)

## Agent Discovery

- Site index for LLMs: [https://www.seedsofinnocens.com/llms.txt](https://www.seedsofinnocens.com/llms.txt)
- MCP Server Card: [https://www.seedsofinnocens.com/.well-known/mcp/server-card.json](https://www.seedsofinnocens.com/.well-known/mcp/server-card.json)
- MCP Endpoint: [https://www.seedsofinnocens.com/api/mcp/](https://www.seedsofinnocens.com/api/mcp/)
- Sitemap: [https://www.seedsofinnocens.com/sitemap.xml](https://www.seedsofinnocens.com/sitemap.xml)
`;
