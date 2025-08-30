//creating the qauqres inside the contaienr 
let container = document.querySelector(".grid") ;
let i = 1 ; 
for (i=1 ; i<=256;i++) {

  let element =document.createElement("div") ; 
  element.classList.add("square") ; 
  //add the change color 
  element.addEventListener("mousemove" , ()=> {

  element.style.backgroundColor ="red" ; 
  })
  container.appendChild(element) ;
}


//reset button 
let btn = document.querySelector("button") ; 
btn.addEventListener("click",()=>{
  let square = document.querySelectorAll(".square") ; 

 square.forEach(box => {
  box.style.backgroundColor="white" ; 
  
 });})
