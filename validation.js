const form = document.getElementById('CC-form');
form.addEventListener('submit', function(event) {
  event.preventDefault();
  const cust_name = document.getElementById('Customer-name').value;
  const coupon_code = document.getElementById('Coupon-Code').value;
  if(coupon_code=="") {
    alert("Please enter a coupon code.");
  }
  else if(coupon_code!="SAVE20") {
    alert("Invalid coupon code.");
  }
  else {
    alert("Coupon code applied successfully!");
  }
});