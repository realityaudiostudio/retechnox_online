import { useEffect, useState } from "react";
import axios from "axios";
import "./order.css";

function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/orders")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="order-wrapper">
      <div className="order-container">
        <button className="close-btn">&times;</button>

        <h2 className="header-title">ORDER STATUS</h2>

        <div className="timeline">
          {orders.map((order) => (
            <div className="timeline-item" key={order._id}>
              <div className="icon-wrapper">
                <div className="check-icon">&#10003;</div>
              </div>

              <div className="content">
                <h1>{order.name}</h1>
                <h3>{order.status}</h3>
                <p>Quantity: {order.qty}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="illustration-area">
          <div className="city-bg"></div>
          <div className="illustration-elements">
            <span className="tree">🌳</span>
            <span className="truck">🛻</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Order;