"use client";

import { useEffect, useState } from "react";
import faqs from "@/../content/faqs.json";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

export default function FaqList() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const faqId = window.location.hash.slice(1);
    if (!faqId.startsWith("faq-")) return;

    const faq = document.getElementById(faqId);
    if (faq instanceof HTMLDetailsElement) faq.open = true;
  }, []);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleFaqs = faqs.faqs
    .map((faq, index) => ({ ...faq, index }))
    .filter((faq) =>
      `${faq.category} ${faq.question} ${faq.answer}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  const categories = [...new Set(visibleFaqs.map((faq) => faq.category))];

  return (
    <section className="content-section faq-section" data-scrollline-section>
      <ScrollLineSegment />
      <div className="content-heading">
        <p className="eyebrow">Common questions</p>
        <h2>Answers for families</h2>
      </div>
      <div className="faq-section-content">
        <label className="faq-search">
          <span>Search questions</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try fees, placement or boarding"
          />
        </label>
        <p className="faq-result-count" aria-live="polite">
          {visibleFaqs.length} {visibleFaqs.length === 1 ? "answer" : "answers"}
        </p>
        {visibleFaqs.length ? (
          categories.map((category) => (
            <section className="faq-group" key={category}>
              <h3>{category}</h3>
              <div className="faq-list">
                {visibleFaqs
                  .filter((faq) => faq.category === category)
                  .map((faq) => (
                    <details className="faq-item" id={`faq-${faq.index + 1}`} key={faq.question}>
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
              </div>
            </section>
          ))
        ) : (
          <p className="faq-empty">No answers match that search. Try a different term or contact the school.</p>
        )}
      </div>
    </section>
  );
}
