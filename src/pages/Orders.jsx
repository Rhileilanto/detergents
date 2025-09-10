import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Orders = () => {
  const { orders } = useContext(CartContext);

  const handlePrint = (order) => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Order Receipt</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { color: #c06c36; }
            .order-details { margin-top: 15px; }
            .order-details ul { list-style: none; padding: 0; }
            .order-details li { margin: 5px 0; }
            .total { font-weight: bold; margin-top: 10px; }
            .footer { margin-top: 20px; font-size: 0.9rem; color: #555; }
          </style>
        </head>
        <body>
          <h2>🧼 CleanFresh - Order Receipt</h2>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Date:</strong> ${order.date}</p>
          <p><strong>Customer:</strong> ${order.customer.name} (${order.customer.phone})</p>
          <p><strong>Address:</strong> ${order.customer.address}</p>

          <div class="order-details">
            <h3>Items</h3>
            <ul>
              ${order.items
                .map(
                  (item) =>
                    `<li>${item.name} × ${item.qty} = KSh ${
                      item.qty * item.price
                    }</li>`
                )
                .join("")}
            </ul>
            <p class="total">Total: KSh ${order.total}</p>
          </div>

          <div class="footer">
            <p>Thank you for shopping with CleanFresh 🧼</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleExportCSV = () => {
    if (orders.length === 0) {
      alert("No orders to export");
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Order ID,Date,Customer Name,Phone,Address,Item,Quantity,Price (KSh),Total per Item (KSh),Order Total (KSh)\n";

    orders.forEach((order) => {
      order.items.forEach((item) => {
        csvContent += `"${order.id}","${order.date}","${order.customer.name}","${order.customer.phone}","${order.customer.address}","${item.name}","${item.qty}","${item.price}","${item.qty * item.price}","${order.total}"\n`;
      });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="orders-page">
      <h2>My Orders</h2>

      {orders.length > 0 && (
        <button className="btn export-btn" onClick={handleExportCSV}>
          Export All Orders (CSV)
        </button>
      )}

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <h3>Order #{order.id}</h3>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Customer:</strong> {order.customer.name} ({order.customer.phone})</p>
              <p><strong>Address:</strong> {order.customer.address}</p>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.qty} = KSh {item.qty * item.price}
                  </li>
                ))}
              </ul>
              <h4>Total: KSh {order.total}</h4>
              <button className="btn" onClick={() => handlePrint(order)}>
                Print Receipt
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
