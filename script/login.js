document.getElementById("login-btn").addEventListener("click", function(){
    //1. get the mobile numberninput
    const numberInput = document.getElementById("numberInput");
    const contactNumber = numberInput.value;
    console.log(contactNumber);
    //2. get the pin
    const pinInput = document.getElementById("pinInput");
    const pinNumber = pinInput.value;
    console.log(pinNumber);
    //3. match pin & mobile number
    if(contactNumber === "01234567890" && pinNumber === "1234"){
        //3.1 true:::>> alert homepage
        alert("Login Successfull");

        window.location.assign("/home.html");
    }
    else{
        //3.2 flase::>> alert return
        alert("login failed")
        return;
    }
    
    
})