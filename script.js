var email = document.querySelector(".input-group #email")
var pass = document.querySelector(".input-group #password")
var form = document.querySelector("#loginForm") 
form.addEventListener("submit",function(dets){
    dets.preventDefault()
    document.querySelector("#emailError").innerHTML=""
    document.querySelector("#passwordError").innerHTML=""
    const emailRegix = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    const passwordRegix = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    let emailans = emailRegix.test(email.value)
    let passwordans = passwordRegix.test(pass.value)
    isValid = true
    if(!emailans){
        document.querySelector("#emailError").innerHTML="email is incorrect"
        document.querySelector("#emailError").style.display="initial"
        isValid=false
    }
    if(!passwordans){
         document.querySelector("#passwordError").innerHTML="password is incorrect"
        document.querySelector("#passwordError").style.display="initial"
        isValid=false

    }
    if(isValid){
        document.querySelector("button").innerHTML="submited"
    }
})