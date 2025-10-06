// src/redux/counterSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  cart: [], 
};


const BASE_URL = 'https://fakestoreapi.com';

export const getAllProducts = createAsyncThunk('products/getAll', async () => {
  const { data } = await axios.get(`${BASE_URL}/products`);
  return data;
});
export const selectCartTotal = (state) =>
  state.product.cart.reduce((sum, i) => sum + i.price * i.qty, 0);


const counterSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  setSelectedProduct(state, action) {
    state.selectedProduct = action.payload;
  },
  addToCart(state, action) {
    // payload: { product, qty }
    const { product, qty = 1 } = action.payload;
    const exist = state.cart.find(i => i.id === product.id);
    if (exist) {
      exist.qty += qty;
    } else {
      // sepette tutacağımız minimal veri
      state.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty,
      });
    }
  },
  changeQty(state, action) {
    // payload: { id, qty }
    const { id, qty } = action.payload;
    const item = state.cart.find(i => i.id === id);
    if (item) item.qty = Math.max(0, qty);
    // 0 olanı istersen burada otomatik silebilirsin:
    state.cart = state.cart.filter(i => i.qty > 0);
  },
  removeFromCart(state, action) {
    // payload: id
    state.cart = state.cart.filter(i => i.id !== action.payload);
  },
  clearCart(state) {
    state.cart = [];
  },
},

  extraReducers: (builder) => {
    builder
      .addCase(getAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? 'İstek başarısız';
      });
  },
});


export default counterSlice.reducer;
export const selectCart = (state) => state.product.cart;
export const selectCartCount = (state) =>
  state.product.cart.reduce((sum, i) => sum + i.qty, 0);
export const { setSelectedProduct, addToCart, changeQty, removeFromCart, clearCart } = counterSlice.actions;


