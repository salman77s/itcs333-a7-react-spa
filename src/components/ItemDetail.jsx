import React from 'react';

export default function ItemDetail({ item, onBack }) {
  if (!item) return null;

  const title = item.name ?? item.title ?? 'Item';

  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>
        Back to list
      </button>
      <h2>{title}</h2>
      {item.description && <p>{item.description}</p>}
      {item.price !== undefined && item.price !== null && (
        <p>Price: {item.price}</p>
      )}
      {item.category && <p>Category: {item.category}</p>}
      {item.id !== undefined && item.id !== null && (
        <p>ID: {item.id}</p>
      )}
    </section>
  );
}
