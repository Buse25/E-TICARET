# React Mini E-Commerce (Sepet Akışı)

Kısa özet: Ürün kartından **Sepete Ekle** → Header’daki sepet rozetinde adet artar → sepete tıklayınca **/cart** sayfasında ürünler (resim, ad, fiyat, adet) ve **toplam** görünür. Adet **(+/−)** ve **Sil** çalışır.

## 🚀 Kullanılan Teknolojiler
- React Component
- React useState, useEffect
- Redux Toolkit
- Axios
- React Icons / MUI Badge
- ESLint

## 🧭 Temel Özellikler
- `addToCart`, `changeQty`, `removeFromCart`, `clearCart`
- Selector’lar: `selectCart`, `selectCartCount`, `selectCartTotal`
- Header’da sepet rozeti, ikona tıkla → `/cart`
- Sepet sayfası: liste, satır toplamı, **genel toplam**

## 📂 Yapı (özet)
```
src/
components/ Header.jsx, Product.jsx, ProductList.jsx
pages/ Home.jsx, Sepette.jsx
redux/ counterSlice.js
config/ RouterConfig.jsx
App.js
docs/
home.png
cart.png
```
<img width="1278" height="827" alt="Ekran görüntüsü 2025-10-06 212037" src="https://github.com/user-attachments/assets/bf721294-4c16-4dcc-a490-5204f6627a8d" />

<img width="1219" height="723" alt="Ekran görüntüsü 2025-10-06 212045" src="https://github.com/user-attachments/assets/2b84276b-ff8a-404c-a67f-83854afac143" />

