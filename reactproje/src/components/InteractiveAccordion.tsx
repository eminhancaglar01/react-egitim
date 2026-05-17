import React, { useState } from 'react';
import type { AccordionProps } from '../types';

const InteractiveAccordion: React.FC<AccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="accordion-container">
      <h3 className="accordion-main-title">Sıkça Sorulan Sorular</h3>
      {items.map((item) => (
        <div key={item.id} className="accordion-item">
          <button
            className="accordion-header"
            onClick={() => toggleAccordion(item.id)}
            type="button"
          >
            {item.title}
            <span>{openId === item.id ? 'Kapat' : 'Aç'}</span>
          </button>
          {openId === item.id && (
            <div className="accordion-content">
              <p>{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default InteractiveAccordion;
