

let inp =document.querySelector("input").value ; 

let box_nb = inp*inp ; 
let box_width = (document.querySelector(".container").style.width.value) / inp ;
let box_height = (document.querySelector(".container").style.height.value) / inp ;


let old_boxes = document.querySelectorAll(".square") ; 
old_boxes.forEach(bax => {
  bax.delete() ;
  
});






let container = document.querySelector(".grid") ;
let i = 1 ; 
for (i=1 ; i<=box_nb;i++) {

  let element =document.createElement("div") ; 
  element.classList.add("square") ; 
  //add the change color 
  element.addEventListener("mousemove" , ()=> {

  element.style.backgroundColor ="red" ; 
  })
  container.appendChild(element) ;
}