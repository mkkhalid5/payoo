document.getElementById("cashout-btn").addEventListener("click",function(){
    //1 get the agent number & validation
    const cashoutNumber = getValueFromInput("cashout-number")
    if(cashoutNumber.length !=11){
        alert("invalid agent number");
        return;
    }

    //2 get the amount , validate , covert to number
    const cashoutAmount = getValueFromInput("cashout-amount");

    //3 get the current balance , validate , covert to number
    const currentBalance = getBalance();

    //4 calculate new balance
    const newBalance = currentBalance - Number(cashoutAmount);

    if(newBalance < 0){
        alert("Invalid Amount");
        return;
    }

    //5 get the pin verify
    const pin = getValueFromInput("cashout-pin");
    if(pin === "1234"){
        //5.1 true:: show an alert > set Balance
        alert("Cashout successfull");
        setBalance(newBalance);
        //1 history-container ke niye asbo
        const history = document.getElementById("history-container");
        //2 new div create korbo
        const newHistory = document.createElement("div");
        //3 new div innerHTML  add korbo
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100 rounded-md shadow-2xl">
            Taka ${cashoutAmount} Success Cashout to ${cashoutNumber} , at ${new Date()}
        </div>
        `;
        //4 history container a newDiv  append korbo
        history.append(newHistory);
    }
    else{
        //5.2 true:: show an error alert > return
        alert("invalid pin");
        return;
    }
    
})