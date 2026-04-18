import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  { q: "Are your products safe for sensitive skin?", a: "Yes. All our products are dermatologist-tested, non-comedogenic, and free from common irritants like synthetic fragrances and harsh sulfates." },
  { q: "Do you ship internationally?", a: "Currently, we ship within India" },
  { q: "When will my pre-order ship?", a: "Pre-orders are scheduled to begin shipping in early Fall. We will keep you updated via email." },
  { q: "Is your packaging recyclable?", a: "Absolutely. We use 100% recyclable glass bottles and jars, and our outer packaging is made from post-consumer recycled paper." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <section id="faq" className="section-container faq-section">
      <div className="text-center mb-4">
        <h2>Frequently Asked Questions</h2>
      </div>
      <div className="faq-container">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="faq-item">
            <button className="faq-question" onClick={() => toggle(idx)}>
              <span>{faq.q}</span>
              {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            <div className={`faq-answer ${openIndex === idx ? 'open' : ''}`}>
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
