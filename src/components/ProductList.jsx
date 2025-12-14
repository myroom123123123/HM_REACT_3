import React, { useState } from 'react';
import OrderForm from './OrderForm';
import '../App.css';

const initialProducts = [
  { id: 1, name: 'Товар 1', price: 100 },
  { id: 2, name: 'Товар 2', price: 250 },
  { id: 3, name: 'Товар 3', price: 400 },
  { id: 4, name: 'Товар 4', price: 150 },
  { id: 5, name: 'Товар 5', price: 300 },
];

export default function ProductList() {

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // Фільтрація
  const filteredProducts = initialProducts.filter(product => {
    const min = minPrice === '' ? 0 : parseFloat(minPrice);
    const max = maxPrice === '' ? Infinity : parseFloat(maxPrice);
    return product.price >= min && product.price <= max;
  });

  // Сортування
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'asc') return a.price - b.price;
    return b.price - a.price;
  });

  // Пагінація
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );


  const handleReset = () => {
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('asc');
    setItemsPerPage(5);
    setCurrentPage(1);
  };

  return (
    <div>
      <h2>Список товарів</h2>
      <div style={{ marginBottom: 16 }}>
        <label>
          Мін. ціна:
          <input
            type="number"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
            style={{ marginRight: 8, width: 90 }}
          />
        </label>
        <label style={{ marginLeft: 12 }}>
          Макс. ціна:
          <input
            type="number"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            style={{ marginRight: 8, width: 90 }}
          />
        </label>
        <button onClick={handleReset} style={{ marginLeft: 12 }}>Скинути фільтри</button>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label>
          Сортування:
          <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="asc">За зростанням</option>
            <option value="desc">За спаданням</option>
          </select>
        </label>
        <label style={{ marginLeft: 16 }}>
          Товарів на сторінці:
          <select value={itemsPerPage} onChange={e => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} style={{ marginLeft: 8 }}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </label>
      </div>
      <ul>
        {paginatedProducts.length === 0 ? (
          <li>Немає товарів у цьому діапазоні</li>
        ) : (
          paginatedProducts.map(product => (
            <li key={product.id}>
              {product.name} — {product.price} грн
            </li>
          ))
        )}
      </ul>
      {totalPages > 1 && (
        <div style={{ marginTop: 16 }}>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`pagination-btn${currentPage === i + 1 ? ' active' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Форма замовлення */}
      <OrderForm />
    </div>
  );
}
