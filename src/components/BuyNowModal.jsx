import { useState } from "react";
import { printOrderBill } from "../utils/printBill";
import "./BuyNowModal.css";

const PAYMENT_LABELS = {
  card: "Credit / Debit Card",
  upi: "UPI",
  cod: "Cash on Delivery",
};

const BuyNowModal = ({
  items = [],
  isCartCheckout = false,
  profile,
  onClose,
  onPlaceOrder,
  onClearCart,
  onViewOrders,
  onTrackOrder,
}) => {
  const hasSavedProfile = Boolean(profile?.name && profile?.address);

  const [singleQuantity, setSingleQuantity] = useState(
    items[0]?.quantity || 1
  );
  const [customerName, setCustomerName] = useState(profile?.name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [address, setAddress] = useState(profile?.address || "");

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardName, setCardName] = useState(profile?.name || "");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");

  const [placedOrder, setPlacedOrder] = useState(null);

  if (!items || items.length === 0) return null;

  const isSingleBuyNow = !isCartCheckout && items.length === 1;

  const orderItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    img: item.img,
    price: Number(item.newPrice ?? item.price ?? 0),
    quantity: isSingleBuyNow ? singleQuantity : Number(item.quantity || 1),
  }));

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalUnits = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const displayName = hasSavedProfile ? profile.name : customerName;
  const displayPhone = hasSavedProfile ? profile.phone : phone;
  const displayAddress = hasSavedProfile ? profile.address : address;

  const handleCardNumberChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    const formatted =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCardExpiry(formatted);
  };

  const getPaymentSummary = () => {
    if (paymentMethod === "card") {
      const last4 = cardNumber.replace(/\s/g, "").slice(-4);
      return `Card ending in ${last4 || "****"}`;
    }
    if (paymentMethod === "upi") {
      return `UPI (${upiId})`;
    }
    return "Cash on Delivery";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = onPlaceOrder({
      items: orderItems,
      total,
      customerName: displayName || "Customer",
      phone: displayPhone || "",
      address: displayAddress,
      paymentMethod: getPaymentSummary(),
    });

    if (isCartCheckout) {
      onClearCart?.();
    }

    setPlacedOrder(newOrder);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose}>
          ✕
        </button>

        {placedOrder ? (
          <div className="order-success">
            <div className="order-check-badge">✓</div>
            <h2>Order Completed!</h2>
            <p className="order-id-text">
              Order ID: <strong>{placedOrder.id}</strong>
            </p>
            <p>
              Thank you, <strong>{placedOrder.customerName}</strong>! Your order
              for <strong>{totalUnits} item(s)</strong> (${placedOrder.total})
              will be delivered to <strong>{placedOrder.address}</strong>
              {placedOrder.phone ? ` (Phone: ${placedOrder.phone})` : ""}.
            </p>
            <p className="order-payment-info">
              Payment Method: <strong>{placedOrder.paymentMethod}</strong>
            </p>

            <div className="order-complete-actions">
              <button
                type="button"
                className="modal-submit"
                onClick={() => {
                  onClose();
                  onTrackOrder(placedOrder.id);
                }}
              >
                Track Your Order
              </button>
              <button
                type="button"
                className="modal-secondary-btn"
                onClick={() => printOrderBill(placedOrder)}
              >
                Print Bill
              </button>
              <button
                type="button"
                className="modal-secondary-btn"
                onClick={() => {
                  onClose();
                  onViewOrders();
                }}
              >
                View All Orders
              </button>
              <button
                type="button"
                className="modal-link-btn"
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2>
              {isCartCheckout
                ? `Checkout All (${totalUnits} items)`
                : "Express Checkout"}
            </h2>

            <div className="modal-products-list">
              {orderItems.map((item, idx) => (
                <div
                  className="modal-product"
                  key={`${item.id ?? item.title}-${idx}`}
                >
                  <img src={item.img} alt={item.title} />
                  <div className="modal-product-info">
                    <h4>{item.title}</h4>
                    <p>
                      ${item.price} × {item.quantity} ={" "}
                      <strong>${item.price * item.quantity}</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              {isSingleBuyNow && (
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    value={singleQuantity}
                    onChange={(e) =>
                      setSingleQuantity(Math.max(1, Number(e.target.value)))
                    }
                  />
                </label>
              )}

              {hasSavedProfile ? (
                <div className="saved-shipping-box">
                  <p>
                    <strong>Delivering to:</strong> {profile.name}
                  </p>
                  {profile.phone && (
                    <p>
                      <strong>Phone:</strong> {profile.phone}
                    </p>
                  )}
                  <p>
                    <strong>Address:</strong> {profile.address}
                  </p>
                </div>
              ) : (
                <>
                  <label>
                    Full Name
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </label>

                  <label>
                    Phone Number
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>

                  <label>
                    Shipping Address
                    <textarea
                      required
                      rows="2"
                      placeholder="Enter delivery address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </label>
                </>
              )}

              <div className="payment-section">
                <span className="payment-heading">Payment Method</span>
                <div className="payment-options">
                  {Object.entries(PAYMENT_LABELS).map(([key, label]) => (
                    <label
                      key={key}
                      className={`payment-option ${
                        paymentMethod === key ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={key}
                        checked={paymentMethod === key}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="payment-fields">
                    <label>
                      Cardholder Name
                      <input
                        type="text"
                        required
                        placeholder="Name on card"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </label>
                    <label>
                      Card Number
                      <input
                        type="text"
                        inputMode="numeric"
                        required
                        minLength={19}
                        maxLength={19}
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                      />
                    </label>
                    <div className="payment-row">
                      <label>
                        Expiry (MM/YY)
                        <input
                          type="text"
                          inputMode="numeric"
                          required
                          pattern="(0[1-9]|1[0-2])\/\d{2}"
                          maxLength={5}
                          placeholder="08/28"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                        />
                      </label>
                      <label>
                        CVV
                        <input
                          type="password"
                          inputMode="numeric"
                          required
                          pattern="\d{3,4}"
                          maxLength={4}
                          placeholder="123"
                          value={cardCvv}
                          onChange={(e) =>
                            setCardCvv(
                              e.target.value.replace(/\D/g, "").slice(0, 4)
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="payment-fields">
                    <label>
                      UPI ID
                      <input
                        type="text"
                        required
                        pattern="^[\w.\-]+@[\w.\-]+$"
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </label>
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <p className="payment-cod-note">
                    Pay with cash or UPI when your order arrives at your
                    doorstep.
                  </p>
                )}
              </div>

              <div className="modal-total">
                <span>Total ({totalUnits} items):</span>
                <strong>${total}</strong>
              </div>

              <button type="submit" className="modal-submit">
                {paymentMethod === "cod"
                  ? `Place Order ($${total})`
                  : `Pay $${total} & Place Order`}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BuyNowModal;