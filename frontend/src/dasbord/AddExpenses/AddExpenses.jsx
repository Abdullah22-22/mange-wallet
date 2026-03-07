import React from 'react';
import './addExpenses.css'; 
import expenseData from './addExpenses.json'; 

const AddExpenses = () => {
  const { 
    merchantName, 
    amount, 
    currency, 
    occurredAt, 
    category, 
    description, 
    necessity, 
    direction,
    tags 
  } = expenseData;

  const formattedDate = new Date(occurredAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="expense-card">
      <div className="card-header">
        <div>
          <h3 className="merchant-name">{merchantName}</h3>
          <span className="category-tag">{category}</span>
        </div>
        <div className={`amount ${direction === 'OUT' ? 'negative' : 'positive'}`}>
          {direction === 'OUT' ? '-' : '+'}{amount.toFixed(2)} {currency}
        </div>
      </div>

      <p className="description">{description}</p>

      <div className="card-footer">
        <span className="date">{formattedDate}</span>
        <div className="badge-group">
          <span className={`necessity-badge ${necessity}`}>{necessity}</span>
          {tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddExpenses; 