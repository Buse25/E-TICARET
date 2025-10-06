// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import {
//   incrementQty,
//   decrementQty,
//   removeFromCart,
//   clearCart,
//   selectCartTotal,
// } from '../redux/cartSlice';
// import { Link } from 'react-router-dom';

// export default function CartPage() {
//   const dispatch = useDispatch();
//   const items = useSelector((s) => s.cart.items);
//   const total = useSelector(selectCartTotal);

//   if (!items || items.length === 0) {
//     return (
//       <div style={{ padding: 16 }}>
//         <h2>Sepet</h2>
//         <p>Sepetiniz boş.</p>
//         <Link to="/">Alışverişe devam et</Link>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>
//       <h2>Sepet</h2>
//       {items.map((it) => (
//         <div
//           key={it.id}
//           style={{
//             display: 'grid',
//             gridTemplateColumns: '80px 1fr auto auto auto',
//             gap: 12,
//             alignItems: 'center',
//             padding: '8px 0',
//             borderBottom: '1px solid #eee',
//           }}
//         >
//           <img src={it.image} alt={it.title} style={{ width: 70, height: 70, objectFit: 'contain' }} />
//           <div>
//             <div style={{ fontWeight: 600 }}>{it.title}</div>
//             <div style={{ opacity: 0.7 }}>{it.price} TL</div>
//           </div>

//           <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
//             <button onClick={() => dispatch(decrementQty(it.id))}>-</button>
//             <span>{it.qty}</span>
//             <button onClick={() => dispatch(incrementQty(it.id))}>+</button>
//           </div>

//           <div style={{ fontWeight: 600 }}>{(it.qty * it.price).toFixed(2)} TL</div>

//           <button onClick={() => dispatch(removeFromCart(it.id))}>Kaldır</button>
//         </div>
//       ))}

//       <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
//         <button onClick={() => dispatch(clearCart())}>Sepeti Temizle</button>
//         <div style={{ fontSize: 18, fontWeight: 700 }}>Toplam: {total.toFixed(2)} TL</div>
//       </div>
//     </div>
//   );
// }
