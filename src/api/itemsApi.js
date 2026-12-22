export async function fetchItems() {
  const response = await fetch('/api/items');
  if (!response.ok) {
    throw new Error(`Failed to fetch items (${response.status})`);
  }
  return response.json();
}

export async function createItem(payload) {
  const response = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Failed to create item (${response.status})`);
  }
  return response.json();
}
