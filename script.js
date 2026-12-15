
function validateForm() {
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let name = document.getElementById("name").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    sessionStorage.setItem("username", name);

    window.location.href = "confirmation.html";

    return false;
}
