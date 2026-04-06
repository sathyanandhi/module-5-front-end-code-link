// // components/Cart.jsx
// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { addItem, removeItem, updateQuantity, clearCart } from '../redux/slices/cartSlice';

// const Cart = () => {
//   const dispatch = useDispatch();
  
//   // Extract data from the 'cart' slice defined in store.js
//   const { items, totalAmount } = useSelector((state) => state.cart);

//   if (items.length === 0) {
//     return (
//       <div className="p-10 text-center border rounded-lg shadow-sm">
//         <h2 className="text-xl font-semibold">Your cart is empty</h2>
//         <button className="mt-4 text-blue-600 hover:underline">Continue Shopping</button>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-xl">
//       <h2 className="text-2xl font-bold border-b pb-4 mb-4">Shopping Cart</h2>
      
//       <div className="space-y-6">
//         {items.map((item) => (
//           <div key={item.id} className="flex justify-between items-center border-b pb-4">
//             <div className="flex-1">
//               <h4 className="text-lg font-medium">{item.name}</h4>
//               <p className="text-gray-500">${item.price.toFixed(2)} each</p>
//             </div>
            
//             <div className="flex items-center gap-4">
//               {/* Quantity Controls */}
//               <div className="flex items-center border rounded">
//                 <button 
//                   className="px-3 py-1 hover:bg-gray-100"
//                   onClick={() => dispatch(updateQuantity({ id: item.id, qty: Math.max(1, item.quantity - 1) }))}
//                 >
//                   -
//                 </button>
//                 <span className="px-3 font-semibold">{item.quantity}</span>
//                 <button 
//                   className="px-3 py-1 hover:bg-gray-100"
//                   onClick={() => dispatch(updateQuantity({ id: item.id, qty: item.quantity + 1 }))}
//                 >
//                   +
//                 </button>
//               </div>

//               {/* Remove Button */}
//               <button 
//                 className="text-red-500 hover:text-red-700 font-medium"
//                 onClick={() => dispatch(removeItem(item.id))}
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Summary Footer */}
//       <div className="mt-8 pt-6 border-t">
//         <div className="flex justify-between items-center text-xl font-bold">
//           <span>Total Amount:</span>
//           <span className="text-green-600">${totalAmount.toFixed(2)}</span>
//         </div>
        
//         <div className="mt-6 flex flex-col sm:flex-row gap-4">
//           <button 
//             className="flex-1 py-3 px-6 border border-red-500 text-red-500 rounded-lg hover:bg-red-50"
//             onClick={() => dispatch(clearCart())}
//           >
//             Clear Cart
//           </button>
//           <button className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">
//             Proceed to Checkout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;





// pages/Cart.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="container mt-5">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          // This is where the 'item' prop is passed to fix your error
          <CartItem key={item._id} item={item} />
        ))
      )}
    </div>
  );
};

export default Cart;