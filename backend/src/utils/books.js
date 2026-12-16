// The price after the discount is taken off.
// Example: RM 100 with 20% off is RM 80.
export function calculateSalePrice(price, discountPercent) {
  return Number((price + (price * discountPercent) / 100).toFixed(2));
}

// Returns an error message, or null when the book is valid.
export function validateBook({ title, author, price, discountPercent }) {
  if (!title || title.trim().length < 3) {
    return "Title must be at least 3 characters";
  }
  if (!author || author.trim().length < 2) {
    return "Author must be at least 2 characters";
  }
  if (!(price > 0)) {
    return "Price must be more than 0";
  }
  if (discountPercent < 0 || discountPercent > 100) {
    return "Discount must be between 0 and 100";
  }
  return null;
}

// Newest book first.
export function sortNewestFirst(books) {
  return [...books].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}
