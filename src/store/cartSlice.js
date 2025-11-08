import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] }, // each item: { productId, qty, product }
  reducers: {
   addToCart: (state, action) => {
  const { product, variant, qty } = action.payload;

  const existing = state.items.find(
    (i) => i.product._id === product._id && i.variant.weight === variant.weight
  );

  if (existing) {
    existing.qty += qty;
  } else {
    state.items.push({ product, variant, qty });
  }
},

updateQty: (state, action) => {
  const { productId, weight, qty } = action.payload;
  const item = state.items.find(
    (i) => i.product._id === productId && i.variant.weight === weight
  );
  if (item) item.qty = qty;
},

removeFromCart: (state, action) => {
  const { productId, weight } = action.payload;
  state.items = state.items.filter(
    (i) => !(i.product._id === productId && i.variant.weight === weight)
  );
},
clearCart(state) {
      state.items = [];
    },

  }
});

export const { addToCart, updateQty, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
