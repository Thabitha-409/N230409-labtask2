alert("Welcome to ThreadHub! ");
function contactUs() {
    alert("Thank you for visiting ThreadHub!");
    window.location.href = "mailto:Thabithadudi@email.com";
}
document.querySelector("footer p:last-child").innerHTML =
    "@ " + new Date().getFullYear() +
    " ThreadHub. All Rights Reserved.";