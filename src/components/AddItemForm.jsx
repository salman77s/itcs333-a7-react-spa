import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setValidationError('Name is required.');
      return;
    }

    setValidationError('');
    setSubmitting(true);

    try {
      await onAdd({
        name: trimmed,
        ...(description.trim() ? { description: description.trim() } : {}),
      });
      setName('');
      setDescription('');
    } catch (err) {
      setValidationError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="item-description">Description</label>
        <input
          id="item-description"
          name="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {validationError && <p role="alert">{validationError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}
