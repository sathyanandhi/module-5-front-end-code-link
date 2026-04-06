import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
// import productReducer from './slices/productSlice';
// import orderReducer from './slices/orderSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
      // products: productReducer,
    // orders: orderReducer,
  },
});