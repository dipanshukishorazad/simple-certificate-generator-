function generateCertificate() {
const name = document.getElementById("name").value;
const father = document.getElementById("father").value;
const content = document.getElementById("content").value;


document.getElementById("certText").innerHTML =
`This is to certify that <b>${name}</b>, son/daughter of <b>${father}</b>. <br><br>${content}`;


document.getElementById("certificate").style.display = "block";
}


// Background Upload
document.getElementById("bgUpload").addEventListener("change", function () {
const file = this.files[0];
const reader = new FileReader();
reader.onload = () => document.getElementById("bgImage").src = reader.result;
reader.readAsDataURL(file);
});


// Signature Upload
document.getElementById("signUpload").addEventListener("change", function () {
const file = this.files[0];
const reader = new FileReader();
reader.onload = () => document.getElementById("signImage").src = reader.result;
reader.readAsDataURL(file);
});


function printCertificate() {
window.print();
}