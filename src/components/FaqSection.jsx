import { useState } from 'react';

export default function FaqSection({ items }) {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="faq-section container">
      <h2 className="section-title">Pytania o Gry (FAQ)</h2>
      <div className="accordion">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`accordion-item ${isOpen ? 'active' : ''}`}
            >
              <button
                type="button"
                className="accordion-header"
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="icon">+</span>
              </button>
              <div className="accordion-content">
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}