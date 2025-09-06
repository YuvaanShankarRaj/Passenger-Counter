// document.getElementById("value").innerText = 5;

let value = document.getElementById("value")
let prevText = document.getElementById("save-el")
let count = 0

function increment(){
    count =count +1
    value.textContent = count
}

function save(){
    let text = " " + count + " -"
    count = 0;
    value.textContent = 0
    prevText.textContent += text
}