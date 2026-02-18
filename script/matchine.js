
// machine id -> input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}

//machine -> balance
function getBalance(){
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerHTML;
    return Number(balance);
}

//machine value -> set balance
function setBalance(value){
    const balanceElement = document.getElementById("balance");
    balanceElement.innerHTML = value;
}

//machine id > hide all > show specific id
function showOnly(id){
    const addMoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout");
    const history = document.getElementById("history");
    const transfer = document.getElementById("transfer");
    const bonus = document.getElementById("bonus");
    const payBill = document.getElementById("pay-bill");
    // all hide
    addMoney.classList.add("hidden");
    cashout.classList.add("hidden");
    history.classList.add("hidden");
    transfer.classList.add("hidden");
    bonus.classList.add("hidden");
    payBill.classList.add("hidden");
    //id wala element show koro
    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}