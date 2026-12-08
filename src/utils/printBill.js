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
          * { box-sizing: border-box; font-family: Arial, sans-serif; }
          body { margin: 0; padding: 32px; color: #1e293b; }
          .invoice { max-width: 720px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 28px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #2196f3; padding-bottom: 16px; margin-bottom: 20px; }
          .brand h1 { margin: 0 0 4px; font-size: 22px; color: #2196f3; }
          .brand p { margin: 0; font-size: 12px; color: #64748b; }
          .meta { text-align: right; font-size: 13px; line-height: 1.6; }
          .billing { display: flex; justify-content: space-between; gap: 20px; background: #f8fafc; padding: 14px; border-radius: 6px; margin-bottom: 20px; font-size: 13px; line-height: 1.5; }
          .billing h3 { margin: 0 0 6px; font-size: 13px; text-transform: uppercase; color: #475569; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }
          th, td { padding: 10px 8px; border-bottom: 1px solid #e2e8f0; text-align: left; }
          th { background: #f1f5f9; font-weight: 700; color: #334155; }
          .num { text-align: right; }
          .total-row { display: flex; justify-content: flex-end; }
          .total-box { width: 240px; font-size: 14px; }
          .total-line { display: flex; justify-content: space-between; padding: 6px 0; }
          .grand-total { border-top: 2px solid #1e293b; margin-top: 6px; padding-top: 8px; font-size: 17px; font-weight: 700; }
          .footer { margin-top: 28px; padding-top: 12px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12px; color: #64748b; }
          @media print {
            body { padding: 0; }
            .invoice { border: none; }
          }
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
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 500);
  };

  iframe.contentWindow.focus();
  iframe.contentWindow.onafterprint = cleanup;
  iframe.contentWindow.print();
};