// // redux/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of { id, name, price, quantity, image }
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      if (!existingItem) {
        state.items.push({ ...newItem, quantity: 1 });
      } else {
        existingItem.quantity++;
      }
      state.totalAmount += newItem.price;
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalAmount -= existingItem.price * existingItem.quantity;
        state.items = state.items.filter(item => item.id !== id);
      }
    },
    updateQuantity: (state, action) => {
      const { id, amount } = action.payload; // amount can be +1 or -1
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity += amount;
        state.totalAmount += (item.price * amount);
      }
      // Remove item if quantity hits zero
      if (item.quantity <= 0) {
        state.items = state.items.filter(i => i.id !== id);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
    }
  }
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;



// import { createSlice } from '@reduxjs/toolkit';

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     items: [],
//     totalQuantity: 0,
//   },
//   reducers: {
//     addItem(state, action) {
//       const newItem = action.payload;
//       state.items.push(newItem);
//       state.totalQuantity++;
//     },
//     removeItem(state, action) {
//       const id = action.payload;
//       state.items = state.items.filter(item => item.id !== id);
//       state.totalQuantity--;
//     },
//   },
// });

// export const { addItem, removeItem } = cartSlice.actions;
// export default cartSlice.reducer;