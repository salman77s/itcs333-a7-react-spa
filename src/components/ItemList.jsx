import React from 'react';

export default function ItemList({ items, loading, error, onSelect, onRetry }) {
  if (loading) {
    return <p role="status">Loading items...</p>;
  }

  if (error) {
    return (
      <div role="alert">
        <p>Error: {error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id ?? item.name}>
          <button type="button" onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
