function payWithPaystack(){
  var handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY, // Loaded from config.js
    email: document.getElementById("email").value,
    amount: 3000, // GHC 30.00 (Paystack uses pesewas, so 30 x 100 = 3000)
    currency: "GHS",
    ref: 'AGENT'+Math.floor((Math.random() * 1000000000) + 1),
    callback: function(response){
      // Redirect to success page
      window.location.href = "success.html";
    },
    onClose: function(){
      // Redirect to cancel page
      window.location.href = "cancel.html";
    }
  });
  handler.openIframe();
}
