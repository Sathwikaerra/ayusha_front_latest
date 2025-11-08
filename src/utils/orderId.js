export function generateOrderId() {
  // e.g. ORD-20251106-5G7H2 (date + random)
  const date = new Date().toISOString().slice(0,10).replace(/-/g,"");
  const rnd = Math.random().toString(36).slice(2,7).toUpperCase();
  return `ORD-${date}-${rnd}`;
}