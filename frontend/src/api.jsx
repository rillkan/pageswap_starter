const BASE_URL = 'http://localhost:3000';

export async function fetchBooks() {
  const res = await fetch(`${BASE_URL}/api/books`);
  if (!res.ok) {
    throw new Error(`Could not load books (${res.status})`);
  }
  return res.json();
}

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Login failed');
  }
  return data;
}

export async function postBook(token, book) {
  const res = await fetch(`${BASE_URL}/api/books`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(book),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not list book');
  }
  return data;
}
