let transactionSuccess = function() {
    console.log("Transaction Successful");
};

let withdraw = function(callback) {
    console.log("Processing...");
    callback();
};

withdraw(transactionSuccess);