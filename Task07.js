let paymentSuccess = function() {
    console.log("Payment Successful");
};

let makePayment = function(callback) {
    console.log("Payment Processing...");
    callback();
};

makePayment(paymentSuccess);