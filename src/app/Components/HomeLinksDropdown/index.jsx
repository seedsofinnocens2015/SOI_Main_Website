'use client';

import React, { useState } from 'react';
import Link from 'next/link';

/**
 * Shared expandable accordion link list used for homepage SEO dropdowns.
 */
const HomeLinksDropdown = ({
  titleAccent,
  titleRest,
  items,
  sectionClassName = 'cs_cost_dropdown_section pt-2 pb-2',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={sectionClassName}>
      <div className="container">
        <div
          className="cs_cost_accordion_header d-flex justify-content-between align-items-center cursor-pointer pb-3"
          onClick={() => setIsOpen(!isOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
          aria-expanded={isOpen}
          style={{
            borderBottom: '1px solid #e5e7eb',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <h2
            className="cs_service_main_title mb-0"
            style={{
              fontSize: 'clamp(20px, 2.5vw, 12px)',
              letterSpacing: '0.8px',
              fontWeight: '700',
              fontFamily: 'var(--heading-font, sans-serif)',
              textTransform: 'uppercase',
            }}
          >
            <span className="cs_service_main_title_span">{titleAccent}</span> {titleRest}
          </h2>

          <span
            className="cs_cost_toggle_icon"
            style={{
              color: '#df3655',
              fontSize: '28px',
              fontWeight: '700',
              lineHeight: '1',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              transition: 'transform 0.2s ease',
            }}
          >
            {isOpen ? '-' : '+'}
          </span>
        </div>

        {isOpen && (
          <div className="cs_cost_box_container">
            <div className="cs_cost_links_wrapper">
              {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                  <span key={item.key} className="cs_cost_link_item">
                    <Link href={item.href} className="cs_cost_city_link">
                      {item.label}
                    </Link>
                    {!isLast && (
                      <span className="cs_cost_separator" aria-hidden="true">
                        |
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeLinksDropdown;
