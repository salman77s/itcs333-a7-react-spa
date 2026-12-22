import React, { useCallback, useEffect, useState } from 'react';
import { createItem, fetchItems } from './api/itemsApi';
import AddItemForm from './components/AddItemForm';
import ItemDetail from './components/ItemDetail';
import ItemList from './components/ItemList';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchItems();
      setItems(Array.isArray(data) ? data : data.items ?? []);
    } catch (err) {
      setError(err.message || 'Error loading items');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleAddItem(payload) {
    await createItem(payload);
    await loadItems();
  }

  return (
    <main>
      <h1>Items SPA</h1>

      {selectedItem ? (
        <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
      ) : (
        <>
          <AddItemForm onAdd={handleAddItem} />
          <ItemList
            items={items}
            loading={loading}
            error={error}
            onSelect={setSelectedItem}
            onRetry={loadItems}
          />
        </>
      )}
    </main>
  );
}

