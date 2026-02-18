document.getElementById("pay-bill-btn").addEventListener("click", function () {
    //1 bank account get
    const payTo = getValueFromInput("pay-bill-bank")
    if (payTo == "Select Bill") {
        alert("please select a bank");
        return;
    }
    //2 get bank account number
    const billerAccNo = getValueFromInput("biller-accno");
    if (billerAccNo.length != 11) {
        alert("invalid biller acc no");
        return;
    }
    //3 get adding amount
    const amount = getValueFromInput("pay-bill-amount");
    const currentBalance = getBalance();
    const newBalance = currentBalance - Number(amount);


    //4 verify pin
    const pin = getValueFromInput("pay-bill-pin");
    if (pin == "1234") {
        alert(`${payTo} pay Success 
        to ${billerAccNo} 
        at ${new Date()}`);
        setBalance(newBalance);

        //1 history-container ke niye asbo
        const history = document.getElementById("history-container");
        //2 new div create korbo
        const newHistory = document.createElement("div");
        //3 new div innerHTML  add korbo
        newHistory.innerHTML =`
            <div class="transaction-card p-5 bg-base-100 rounded-md shadow-2xl flex gap-3 items-center">
                <div class="">
                    <img src="../assets/wallet 1.png" alt="">
                </div>
                <div class="">
                    ${payTo} pay Success 
                    to ${billerAccNo} 
                    Today ${ new Date()}
                </div>
            </div>
            `;
        //4 history container a newDiv  append korbo
        history.append(newHistory);
    }
    else {
        alert("invalid pin");
        return;
    }
});