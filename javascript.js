const container = document.querySelector(".container");
const gomb = document.querySelector(".gridbutton");
const clear = document.querySelector(".clearbutton");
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
     
      square.style.backgroundColor = 'blue';
    });
  });
}
gomb.addEventListener("click", () => {

    let bemenet = prompt("Set the size of the grid: ")

    let size = parseInt(bemenet);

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
