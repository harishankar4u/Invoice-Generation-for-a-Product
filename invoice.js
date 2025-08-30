function getParams() {
  const params = new URLSearchParams(window.location.search);
  let obj = {};
  for (const [key, value] of params.entries()) {
    if (key === "products") {
      obj[key] = JSON.parse(decodeURIComponent(value));
    } else {
      obj[key] = value;
    }
  }
  return obj;
}

const data = getParams();

// Shipping & Delivery addresses
document.getElementById("shippingAddress").innerText = data.shippingAddress || "";
document.getElementById("deliveryAddress").innerText = data.deliveryAddress || "";

// Invoice Details
document.getElementById("invoiceDetails").innerHTML =
  `<strong>INVOICE NO.:</strong> ${data.invoiceNo}<br>
   <strong>INVOICE DATE:</strong> ${data.invoiceDate}<br>
   <strong>ORDER NO.:</strong> ${data.orderNo}<br>
   <strong>ORDER DATE:</strong> ${data.orderDate}<br>
   <strong>CHANNEL:</strong> ${data.channel}`;

// Shipping Details
document.getElementById("shippingDetails").innerHTML =
  `<strong>SHIPPED BY:</strong> ${data.shippedBy}<br>
   <strong>AWB NO.:</strong> ${data.awbNo}<br>
   <strong>PAYMENT METHOD:</strong> ${data.payment}`;

const tbody = document.querySelector("#productsTable tbody");

// Populate Products
data.products.forEach((p, i) => {
  const row = document.createElement("tr");
  row.innerHTML =
    `<td>${p.sno || i+1}</td>
     <td>${p.name}<br><span style="font-size:0.8em;color:#666;">SKU: ${p.sku}</span></td>
     <td>${p.hsn}</td>
     <td>${p.qty}</td>
     <td>${p.unitPrice}</td>
     <td>${p.discount}</td>
     <td>${p.taxable}</td>
     <td>${p.cgst}</td>
     <td>${p.sgst}</td>
     <td>${p.total}</td>`;
  tbody.appendChild(row);
});

document.getElementById("netTotal").innerText = "Rs. " + data.netTotal;

// Auto-generate PDF on load, fit to one page
window.onload = () => {
  const element = document.getElementById("invoice");
  html2pdf().from(element).set({
    margin: [5, 5, 5, 5],
    filename: (data.invoiceNo || "invoice") + ".pdf",
    html2canvas: { scale: 2 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  }).toPdf().get('pdf').then(function (pdf) {
    const totalPages = pdf.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(10);
      pdf.text(`Page ${i} of ${totalPages}`, pdf.internal.pageSize.getWidth() - 40, pdf.internal.pageSize.getHeight() - 10);
    }
  }).save();
};
