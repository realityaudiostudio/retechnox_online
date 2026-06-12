import React from 'react';
import './order.css';

function Order() {
    const orders = {
        
    }
  return (
    <div className="order-wrapper">
      <div className="order-container">
        <button className="close-btn" aria-label="Close">&times;</button>
        
        <h2 className="header-title">ORDER STATUS</h2>

        <div className="timeline">
          {/* Order Received */}
          <div className="timeline-item">
            <div className="icon-wrapper">
              <div className="check-icon">&#10003;</div>
            </div>
            <div className="content">
                <h1>Classic Burger</h1>
              <h3>Order Received</h3>
            </div>
          </div>
        </div>


        {/* Placeholder for the bottom illustration */}
        <div className="illustration-area">
          <div className="city-bg"></div>
          <div className="illustration-elements">
             <span className="tree" role="img" aria-label="tree">🌳</span>
             <span className="truck" role="img" aria-label="truck">🛻</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Order;