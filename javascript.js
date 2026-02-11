const container = document.querySelector(".container");
const button = document.querySelector(".gridbutton");
const clear = document.querySelector(".clearbutton");

let drawing = true;
let currentColor = "blue";

function createGrid(size){

  
  
  container.innerHTML = " "

  for(let i = 0; i < size * size; i++){
      const square = document.createElement("div");
     

      const squareSize = 500 / size;
      square.style.height = squareSize +  "px";
      square.style.width = squareSize + "px";
      square.classList.add("grid-square");

       container.appendChild(square);
  }


  const squares = document.querySelectorAll('.grid-square');


  squares.forEach(square => {

    square.addEventListener('mouseover', () => {

      if(drawing === false) return;
     
      

      if(currentColor ==  "rainbow"){
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);

      square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      }
      else{
        square.style.backgroundColor = currentColor;
      }
    });
  });
}
button.addEventListener("click", () => {

    let input = prompt("Set the size of the grid: ")

    let size = parseInt(input);

    if(size > 0 && size <= 100){
      createGrid(size)
    }
    else{
      alert("Needs to be between 1 and 100");
    }
})
createGrid(16);



clear.addEventListener("click", () =>{
  const squares = document.querySelectorAll(".grid-square")
  squares.forEach(square => {
    square.style.backgroundColor = "white";
  })

})

const redcolor = document.querySelector(".Red");

redcolor.addEventListener("click", () => {
  currentColor = "red";
})

const greencolor = document.querySelector(".Green");
greencolor.addEventListener("click", () =>{
  currentColor = 'green';
}) 

const bluecolor = document.querySelector(".Blue");
  bluecolor.addEventListener("click", () =>{
    currentColor = "blue";

})



const rgb = document.querySelector(".Rgb");
  rgb.addEventListener("click", () =>{
    currentColor = "rainbow";

  })


window.addEventListener("keydown", (e) => {
  if(e.key === "Control"){
    drawing = false;
    document.body.style.cursor = "not-allowed"
  }
})

window.addEventListener("keyup", (e) => {
  if(e.key === "Control" ){
    drawing = true;
    document.body.style.cursor = "default";
  }
})