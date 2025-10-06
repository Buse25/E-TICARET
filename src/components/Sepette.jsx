import React from 'react';
import { useSelector } from 'react-redux';
import { selectCart, selectCartTotal } from '../redux/counterSlice'; // yolunu projene göre düzelt
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { changeQty, removeFromCart } from '../redux/counterSlice';


export default function Sepette() {
  const navigate = useNavigate();
  const cart = useSelector(selectCart);
  const total = useSelector(selectCartTotal);

  const dispatch = useDispatch();

// güvenli arttır/azalt
const inc = (id, current) => dispatch(changeQty({ id, qty: current + 1 }));
const dec = (id, current) => dispatch(changeQty({ id, qty: Math.max(0, current - 1) }));
const del = (id) => dispatch(removeFromCart(id));


  const fmt = (n) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' });

  if (!cart || cart.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Sepet</h2>
        <p>Sepetin şu an boş.</p>
        <button onClick={() => navigate('/')}>Alışverişe dön</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, maxWidth: 900, margin: '0 auto' }}>
      <h2>Sepet</h2>

      <div style={{ display: 'grid', gap: 12 }}>
        {cart.map(item => (
          <div
  key={item.id}
  style={{
    display: 'grid',
    gridTemplateColumns: '72px 1fr auto auto',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    border: '1px solid #eee',
    borderRadius: 12
  }}
>
  <img src={item.image} alt={item.title} style={{ width: 72, height: 72, objectFit: 'contain' }} />

  <div>
    <div style={{ fontWeight: 600 }}>{item.title}</div>
    <div style={{ opacity: 0.8 }}>{fmt(item.price)} / adet</div>
  </div>

  {/* Adet kontrolü */}
  <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'flex-end' }}>
    <button onClick={() => dec(item.id, item.qty)}>-</button>
    <span>Adet: {item.qty}</span>
    <button onClick={() => inc(item.id, item.qty)}>+</button>
    <button onClick={() => del(item.id)} style={{ marginLeft: 8 }}>Sil</button>
  </div>

  <div style={{ textAlign: 'right', fontWeight: 600 }}>
    {fmt(item.price * item.qty)}
  </div>
</div>

        ))}
      </div>

      <div
        style={{
          marginTop: 16,
          paddingTop: 12,
          borderTop: '2px dashed #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <button onClick={() => navigate('/')}>Alışverişe devam et</button>
        <div style={{ fontSize: 18, fontWeight: 700 }}>Toplam: {fmt(total)}</div>
      </div>
    </div>
  );
}
