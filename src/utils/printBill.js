import billCss from "./printBill.css?inline";
const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const printOrderBill = (order) => {
  if (!order) return;

  const rowsHtml = (order.items || [])
    .map((item, index) => {
      const qty = Number(item.quantity || 1);
      const price = Number(item.price || 0);
      const lineTotal = qty * price;

      return `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHtml(item.title)}</td>
          <td class="num">${qty}</td>
          <td class="num">$${price.toFixed(2)}</td>
          <td class="num">$${lineTotal.toFixed(2)}</td>
        </tr>
      `;
    })
    .join("");

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Invoice - ${escapeHtml(order.id)}</title>
        <style>
          ${billCss}
        </style>
      </head>
      <body>
        <div class="invoice">
          <div class="header">
            <div class="brand">
              <h1>E-Commerce Store</h1>
              <p>Tax Invoice / Order Receipt</p>
            </div>
            <div class="meta">
              <div><strong>Order ID:</strong> ${escapeHtml(order.id)}</div>
              <div><strong>Date:</strong> ${escapeHtml(order.createdAt)}</div>
            </div>
          </div>

          <div class="billing">
            <div>
              <h3>Billed &amp; Shipped To</h3>
              <div><strong>${escapeHtml(order.customerName || "Customer")}</strong></div>
              <div>${escapeHtml(order.address || "")}</div>
              ${order.phone ? `<div>Phone: ${escapeHtml(order.phone)}</div>` : ""}
            </div>
            <div>
              <h3>Payment Details</h3>
              <div><strong>Method:</strong> ${escapeHtml(order.paymentMethod || "N/A")}</div>
              <div><strong>Status:</strong> Paid / Confirmed</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th class="num">Qty</th>
                <th class="num">Price</th>
                <th class="num">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <div class="total-row">
            <div class="total-box">
              <div class="total-line">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div class="total-line grand-total">
                <span>Grand Total</span>
                <span>$${Number(order.total || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div class="footer">
            Thank you for shopping with us!
          </div>
        </div>
      </body>
    </html>
  `;

 
const iframe = document.createElement("iframe");

iframe.style.position = "fixed";
iframe.style.right = "0";
iframe.style.bottom = "0";
iframe.style.width = "0";
iframe.style.height = "0";
iframe.style.border = "0";
iframe.style.visibility = "hidden";

document.body.appendChild(iframe);

const printWindow = iframe.contentWindow;

if (!printWindow) {
  iframe.remove();
  return;
}

const doc = printWindow.document;

doc.open();
doc.write(html);
doc.close();

// Remove iframe after printing
let cleanupTimer;

const cleanup = () => {
  clearTimeout(cleanupTimer);

  if (iframe.parentNode) {
    iframe.parentNode.removeChild(iframe);
  }
};

// Listen for print completion
printWindow.onafterprint = cleanup;

// Fallback cleanup if afterprint does not fire
cleanupTimer = setTimeout(cleanup, 60000);

// Open print dialog
printWindow.focus();
printWindow.print();
};