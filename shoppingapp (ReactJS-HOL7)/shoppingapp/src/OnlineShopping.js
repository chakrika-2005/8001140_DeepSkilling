import React, { Component } from 'react';
import Cart from './Cart';

// OnlineShopping is a class component that creates an array of 5 Cart items
// and displays each item using props
class OnlineShopping extends Component {
  render() {
    // Array of 5 Cart objects
    const items = [
      new Cart('Laptop', 799.99),
      new Cart('Wireless Mouse', 29.99),
      new Cart('USB Keyboard', 49.99),
      new Cart('Monitor', 299.99),
      new Cart('Headphones', 89.99),
    ];

    return (
      <div>
        <h2>Online Shopping</h2>
        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {/* Loop through items and display each one */}
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.Itemname}</td>
                <td>{item.Price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default OnlineShopping;
