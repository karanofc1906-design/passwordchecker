
let password = document.getElementById("password");

let message = document.getElementById("message");

let strength = document.getElementById("strength");

// Check password
password.addEventListener("input", function() {

    let value = password.value;

    if (value.length == 0) {

        message.innerHTML = "Enter your password";
        strength.style.width = "0%";

    }

    else if (value.length < 5) {

        message.innerHTML = "Weak Password";
        message.style.color = "red";

        strength.style.width = "30%";
        strength.style.backgroundColor = "red";

    }

    else if (value.length < 8) {

        message.innerHTML = "Medium Password";
        message.style.color = "orange";

        strength.style.width = "60%";
        strength.style.backgroundColor = "orange";

    }

    else {

        message.innerHTML = "Strong Password";
        message.style.color = "green";

        strength.style.width = "100%";
        strength.style.backgroundColor = "green";

    }

});

// Show password
function showPassword() {

    if (password.type == "password") {

        password.type = "text";

    }

    else {

        password.type = "password";

    }

}
