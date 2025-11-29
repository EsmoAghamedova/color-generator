// const searchInput = document.getElementById("searchColor")
// searchInput.addEventListener("input",  (e) => {
//     fetch(`https://colormagic.app/api/palette/search?q=${e.target.value}`)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("error");
//             }
//             return response.json();
//         })
//         .then(data => console.log(data))
//         .catch(error => console.log(error));
// });

const generateBtn = document.getElementById("generate-btn")

async function getRandomColor() {

    try {
        for (let i = 0; i < 4; i++) {
            let R = Math.trunc(Math.random() * (255));
            let G = Math.trunc(Math.random() * (255));
            let B = Math.trunc(Math.random() * (255));

            const response = await fetch(`https://www.thecolorapi.com/id?rgb=rgb(${R},${G},${B})`);
            const data = await response.json();
            console.log(data.name.value);

            const colorRGB = data.rgb.value
            const colorName = data.name.value

            const rectangles = document.getElementsByClassName("rectangle")
            const Name = document.getElementsByClassName("color-name")

            rectangles[i].style.backgroundColor = colorRGB
            Name[i].innerText = colorName

            const colorHEX = data.hex.value
            const hexCode = document.getElementsByClassName("copy")
            hexCode[i].addEventListener("click", () => {
                navigator.clipboard.writeText(colorHEX);
                alert(`Copied the color code: ${colorHEX}`);
            })
        }
    } catch (error) {
        alert(`Something went wrong: ${error}`);
    }

}

generateBtn.addEventListener("click", getRandomColor)
