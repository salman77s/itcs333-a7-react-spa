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
      const list = Array.isArray(data) ? data : data?.items ?? [];
      setItems(list);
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
    const created = await createItem(payload);
    try {
      const data = await fetchItems();
      const list = Array.isArray(data) ? data : data?.items ?? [];
      const createdObj = created?.item ?? created;
      const exists =
        createdObj &&
        (createdObj.name || createdObj.id) &&
        list.some(
          (it) =>
            (createdObj.id !== undefined && it.id === createdObj.id) ||
            (createdObj.name && it.name === createdObj.name)
        );

      if (createdObj && !exists && (createdObj.name || payload.name)) {
        setItems([...list, { ...payload, ...createdObj }]);
      } else {
        setItems(list);
      }
    } catch {
      const fallbackItem =
        created && typeof created === 'object' ? { ...payload, ...created } : payload;
      setItems((prev) => [...prev, fallbackItem]);
    }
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
