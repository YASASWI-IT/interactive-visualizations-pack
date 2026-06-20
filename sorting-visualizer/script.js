const arrayContainer = document.getElementById("array");
const generateBtn = document.getElementById("generate");
const sortBtn = document.getElementById("sort");

let values = [];

function generateArray() {
    arrayContainer.innerHTML = "";
    values = [];

    for (let i = 0; i < 50; i++) {
        let value = Math.floor(Math.random() * 300) + 20;
        values.push(value);

        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;

        arrayContainer.appendChild(bar);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < values.length; i++) {

        for (let j = 0; j < values.length - i - 1; j++) {

            bars[j].style.background = "red";
            bars[j + 1].style.background = "red";

            await sleep(30);

            if (values[j] > values[j + 1]) {

                [values[j], values[j + 1]] = [values[j + 1], values[j]];

                bars[j].style.height = `${values[j]}px`;
                bars[j + 1].style.height = `${values[j + 1]}px`;
            }

            bars[j].style.background = "cyan";
            bars[j + 1].style.background = "cyan";
        }

        bars[values.length - i - 1].style.background = "lime";
    }
}

generateBtn.addEventListener("click", generateArray);
sortBtn.addEventListener("click", bubbleSort);

generateArray();