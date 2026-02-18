document.getElementById("get-bonus-btn").addEventListener("click",function(){
    //get bonus coupon
    const coupon = getValueFromInput("coupon-no");
    console.log("coupon")
    if(coupon !== "1111"){
        alert("invalid coupon");
        return;
    }
    const bonusAmount = 5000;
    const currentBalance = getBalance();
    const newBalance = currentBalance + bonusAmount;
    setBalance(newBalance);
    alert("🎉 Bonus added successfully!");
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
                    Bonus ${bonusAmount} Taka Added,
                    Today ${ new Date()}
                </div>
            </div>
            `;
        //4 history container a newDiv  append korbo
        history.append(newHistory);
});