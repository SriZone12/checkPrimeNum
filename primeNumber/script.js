// const primeNumber = document.getElementById("PNum");
const checkBtn = document.getElementById("CheckBtn");
const display = document.getElementById("Display");

let num;

checkBtn.onclick = () => {
 
    num = Number(num);

    display.innerText = ""; 

    for (let i = 2; i < 101; i++) {
        prime = true;

        for (let j = 2; j < i; j++) {
            if (i % j == 0) {
                prime = false;
                break;
            }
        }

        if (prime) {
            display.innerText += `${i}\n`;
        }
    }
};
