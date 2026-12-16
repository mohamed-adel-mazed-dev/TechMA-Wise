let topBtn = document.getElementById("topBtn");

if (topBtn) {

window.onscroll = function () {  
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";  
};  

topBtn.onclick = function () {  
    window.scrollTo(0, 0);  
};

}

function copyPrompt(button) {

let prompt = button.previousElementSibling.innerText;  

navigator.clipboard.writeText(prompt).then(function () {  

    button.innerText = "تم النسخ ✓";  

    setTimeout(function () {  
        button.innerText = "نسخ الأمر";  
    }, 1500);  

});

}

let quizForm = document.getElementById("quizForm");

if (quizForm) {

quizForm.onsubmit = function (e) {  

    e.preventDefault();  

    let score = 0;  

    if (document.querySelector('[name="q1"]:checked')?.value == "b") score++;  
    if (document.querySelector('[name="q2"]:checked')?.value == "a") score++;  
    if (document.querySelector('[name="q3"]:checked')?.value == "b") score++;  

    document.getElementById("result").innerHTML =  
        "Your Score: " + score + " / 3";  

};

}