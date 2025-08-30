// Utility to get query params
function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  let obj = {};
  params.forEach((val, key) => {
    obj[key] = val;
  });
  return obj;
}

const query = getQueryParams();

// Example: required fields from query
const invoiceData = {
  shippingAddress: query.shippingAddress || `Myhraki Office<br>253, 1st floor, 6th cross, 5th main road,<br>Indiranagar<br>Bangalore 560038<br>Karnataka, India<br>State Code : 29`,
  soldBy: query.soldBy || `Myhraki<br>34 Oppo city food center, house no 2822<br>Bangalore 560017<br>Karnataka, India<br>State Code : 29<br>Ph: 6302852137<br>GSTIN No. 29AARCM2708F1Z8<br>Website: <a href="https://myhraki.com/">myhraki.com</a><br>Email: <a href="mailto:support@myhraki.com">support@myhraki.com</a>`,
  invoiceDetails: `
    <strong>INVOICE NO.:</strong> ${query.invoiceNo || "Retail0001"}<br>
    <strong>INVOICE DATE:</strong> ${query.invoiceDate || "01/01/2025"}<br>
    <strong>ORDER NO.:</strong> ${query.orderNo || "123456"}<br>
    <strong>ORDER DATE:</strong> ${query.orderDate || "01/01/2025"}<br>
    <strong>CHANNEL:</strong> ${query.channel || "CUSTOM (0000)"} `,
  shippingDetails: `
    <strong>SHIPPED BY:</strong> ${query.shippedBy || "DTDC"}<br>
    <strong>AWB NO.:</strong> ${query.awbNo || "N/A"}<br>
    <strong>PAYMENT METHOD:</strong> ${query.payment || "Prepaid"} `,
  products: JSON.parse(query.products || `[
    {
      "sno": 1,
      "name": "Kumkumadi Face Mask 30 gm",
      "sku": "8070aec9c03b7364d367bf236cab13b7",
      "hsn": "",
      "qty": 1,
      "unitPrice": 300,
      "discount": 0,
      "taxable": 300,
      "cgst": "0.00 | 0.00",
      "sgst": "0.00 | 0.00",
      "total": 300
    },
    {
      "sno": "",
      "name": "Shipping Charges",
      "sku": "",
      "hsn": "",
      "qty": "",
      "unitPrice": 100,
      "discount": "",
      "taxable": "",
      "cgst": "0.00 | 0",
      "sgst": "0.00 | 0",
      "total": 100
    }
  ]`),
  netTotal: parseFloat(query.netTotal || 400)
};

// Fill HTML dynamically
document.getElementById("shippingAddress").innerHTML = invoiceData.shippingAddress;
document.getElementById("soldBy").innerHTML = invoiceData.soldBy;
document.getElementById("invoiceDetails").innerHTML = invoiceData.invoiceDetails;
document.getElementById("shippingDetails").innerHTML = invoiceData.shippingDetails;

// Populate products
const tbody = document.querySelector("#productTable tbody");
invoiceData.products.forEach(p => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${p.sno}</td>
    <td>${p.name}<br><span style="font-size:0.95em; color:#666;">${p.sku ? "SKU : " + p.sku : ""}</span></td>
    <td>${p.hsn}</td>
    <td>${p.qty}</td>
    <td>Rs. ${parseFloat(p.unitPrice || 0).toFixed(2)}</td>
    <td>${p.discount}</td>
    <td>${p.taxable}</td>
    <td>${p.cgst}</td>
    <td>${p.sgst}</td>
    <td>${parseFloat(p.total || 0).toFixed(2)}</td>
  `;
  tbody.appendChild(row);
});

// Add net total
const totalRow = document.createElement("tr");
totalRow.classList.add("total-row");
totalRow.innerHTML = `
  <td colspan="9" style="text-align:right;">NET TOTAL (In Value)</td>
  <td>Rs. ${invoiceData.netTotal.toFixed(2)}</td>
`;
tbody.appendChild(totalRow);

// Download PDF
function downloadInvoice() {
  const element = document.body;
  html2pdf().from(element).set({
    margin: 0.5,
    filename: `Invoice_${query.invoiceNo || "default"}.pdf`,
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  }).save();
}
