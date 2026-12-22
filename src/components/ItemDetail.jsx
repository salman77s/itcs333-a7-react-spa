import React from 'react';

export default function ItemDetail({ item, onBack }) {
  if (!item) return null;

  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>
        Back to list
      </button>
      <h2>{item.name}</h2>
      {item.description && <p>{item.description}</p>}
      <dl>
        {Object.entries(item).map(([key, value]) => {
          if (key === 'name' || key === 'description') return null;
          return (
            <React.Fragment key={key}>
              <dt>{key}</dt>
              <dd>{String(value)}</dd>
            </React.Fragment>
          );
        })}
      </dl>
    </section>
  );
}
