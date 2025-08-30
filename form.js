document.getElementById("invoiceForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  let query = new URLSearchParams();

  formData.forEach((value, key) => {
    if (key === "products") {
      query.append(key, encodeURIComponent(value));
    } else {
      query.append(key, value);
    }
  });

  window.location.href = "invoice.html?" + query.toString();
});
