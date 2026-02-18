document.getElementById("add-money-btn").addEventListener("click", function () {
    //1 bank account get
    const bankAccount = getValueFromInput("add-money-bank")
    if (bankAccount == "Select A Bank") {
        alert("please select a bank");
        return;
    }
    //2 get bank account number
    const accno = getValueFromInput("add-money-number");
    if (accno.length != 11) {
        alert("invalid acc no");
        return;
    }
    //3 get adding amount
    const amount = getValueFromInput("add-money-amount");
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(amount);


    //4 verify pin
    const pin = getValueFromInput("add-money-pin");
    if (pin == "1234") {
        alert(`Add Money Success 
        from ${bankAccount} 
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
                Add Money Success 
                    ${bankAccount}
                    Bank
                    Account Number ${accno}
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