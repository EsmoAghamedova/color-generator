const generateBtn = document.getElementById("generate-btn")

async function getRandomColor() {
    try{
        for (let i = 0; i < 4; i++) {
            let R = Math.trunc(Math.random() * (255));
            let G = Math.trunc(Math.random() * (255));
            let B = Math.trunc(Math.random() * (255));

            const response = await fetch(`https://www.thecolorapi.com/id?rgb=rgb(${R},${G},${B})`);
            const data  = await response.json();
            console.log(data.name.value);

            const colorRGB = data.rgb.value

            const rectangles = document.getElementsByClassName("rectangle")

            rectangles[i].style.backgroundColor = colorRGB

        }
    } catch (error) {
        alert(`Something went wrong: ${error}`);
    }
}

generateBtn.addEventListener("click", getRandomColor)
