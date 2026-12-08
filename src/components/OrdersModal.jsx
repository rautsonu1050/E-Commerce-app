import { printOrderBill } from "../utils/printBill";
import "./OrdersModal.css";

const TRACKING_STEPS = [
  { label: "Order Placed", desc: "We have received your order." },
  { label: "Packed", desc: "Your items are packed and ready for dispatch." },
  { label: "Shipped", desc: "Your package is on the way to your city." },
  { label: "Out for Delivery", desc: "Courier is delivering your package today." },
  { label: "Delivered", desc: "Order delivered successfully." },
];

const OrdersModal = ({
  isOpen,
  onClose,
  orders = [],
  selectedOrderId,
  onSelectOrder,
  onAdvanceStatus,
}) => {
  if (!isOpen) return null;

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || null;

  return (
    <div className="orders-overlay" onClick={onClose}>
      <div className="orders-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="orders-close" onClick={onClose}>
          ✕
        </button>

        {activeOrder ? (
          <div className="order-detail-view">
            <button
              type="button"
              className="orders-back-btn"
              onClick={() => onSelectOrder(null)}
            >
              ← Back to All Orders
            </button>

            <div className="order-detail-header">
              <div>
                <h2>Order {activeOrder.id}</h2>
                <p className="order-date">Placed on {activeOrder.createdAt}</p>
              </div>
              <span className="order-status-pill">
                {TRACKING_STEPS[activeOrder.statusStep]?.label || "Order Placed"}
              </span>
            </div>

            <div className="track-timeline">
              <h3>Track Your Order</h3>
              <div className="track-steps">
                {TRACKING_STEPS.map((step, index) => {
                  const isCompleted = index < activeOrder.statusStep;
                  const isCurrent = index === activeOrder.statusStep;

                  return (
                    <div
                      key={step.label}
                      className={`track-step ${
                        isCompleted ? "completed" : ""
                      } ${isCurrent ? "current" : ""}`}
                    >
                      <div className="track-dot">
                        {isCompleted ||
                        (isCurrent &&
                          activeOrder.statusStep === TRACKING_STEPS.length - 1)
                          ? "✓"
                          : index + 1}
                      </div>
                      <div className="track-info">
                        <strong>{step.label}</strong>
                        <span>{step.desc}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {activeOrder.statusStep < TRACKING_STEPS.length - 1 && (
                <button
                  type="button"
                  className="advance-status-btn"
                  onClick={() => onAdvanceStatus(activeOrder.id)}
                >
                  Simulate Next Tracking Step
                </button>
              )}
            </div>

            <div className="order-items-box">
              <h3>Items</h3>
              {activeOrder.items.map((item, idx) => (
                <div
                  className="order-line-item"
                  key={`${item.id ?? idx}-${idx}`}
                >
                  <img src={item.img} alt={item.title} />
                  <div className="order-line-info">
                    <strong>{item.title}</strong>
                    <span>
                      Qty: {item.quantity} × ${item.price}
                    </span>
                  </div>
                  <strong>${item.quantity * item.price}</strong>
                </div>
              ))}
            </div>

            <div className="order-meta-box">
              <p>
                <strong>Deliver To:</strong> {activeOrder.customerName} —{" "}
                {activeOrder.address}
                {activeOrder.phone ? ` (${activeOrder.phone})` : ""}
              </p>
              <p>
                <strong>Payment:</strong> {activeOrder.paymentMethod}
              </p>
              <p className="order-meta-total">
                <strong>Total Paid:</strong>{" "}
                <strong>${activeOrder.total}</strong>
              </p>
            </div>

            <button
              type="button"
              className="print-bill-btn"
              onClick={() => printOrderBill(activeOrder)}
            >
              Print Bill / Invoice
            </button>
          </div>
        ) : (
          <div className="orders-list-view">
            <h2>My Orders ({orders.length})</h2>

            {orders.length === 0 ? (
              <p className="orders-empty">
                You have not placed any orders yet.
              </p>
            ) : (
              <div className="orders-list">
                {orders.map((order) => (
                  <div className="order-card" key={order.id}>
                    <div className="order-card-top">
                      <div>
                        <strong>{order.id}</strong>
                        <span className="order-card-date">
                          {order.createdAt}
                        </span>
                      </div>
                      <span className="order-status-pill">
                        {TRACKING_STEPS[order.statusStep]?.label ||
                          "Order Placed"}
                      </span>
                    </div>

                    <div className="order-card-preview">
                      {order.items[0] && (
                        <img
                          src={order.items[0].img}
                          alt={order.items[0].title}
                        />
                      )}
                      <div>
                        <p className="order-card-title">
                          {order.items[0]?.title}
                          {order.items.length > 1
                            ? ` + ${order.items.length - 1} more`
                            : ""}
                        </p>
                        <p className="order-card-sub">
                          Total: <strong>${order.total}</strong> •{" "}
                          {order.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <div className="order-card-actions">
                      <button
                        type="button"
                        className="order-print-btn"
                        onClick={() => printOrderBill(order)}
                      >
                        Print Bill
                      </button>
                      <button
                        type="button"
                        className="order-view-btn"
                        onClick={() => onSelectOrder(order.id)}
                      >
                        View & Track Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersModal;