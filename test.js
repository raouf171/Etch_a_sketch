let gridBtn = document.querySelector("#gridBtn");
let gridDiv = document.querySelector(".gridBtn");

let currentColor = "red";

let pickColorButtons = document.querySelectorAll(".colorPick button");
pickColorButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentColor = btn.style.backgroundColor;
  });
});

gridBtn.addEventListener("click", () => {
  let input_field = document.createElement("input");
  input_field.type = "number";
  gridDiv.appendChild(input_field);

  let submitBtn = document.createElement("button");
  submitBtn.innerHTML = "submit";
  submitBtn.classList.add("submitBtn");
  gridDiv.appendChild(submitBtn);

  submitBtn.addEventListener("click", () => {
    let inp = document.querySelector("input").value;
    if (inp.trim() !== "") {
      let box_nb = inp * inp;
      let box_width = 640 / inp;
      let box_height = 640 / inp;

      input_field.remove();
      submitBtn.remove();

      let old_boxes = document.querySelectorAll(".square");
      old_boxes.forEach(bax => bax.remove());

      let container = document.querySelector(".grid");
      for (let i = 1; i <= box_nb; i++) {
        let element = document.createElement("div");
        element.style.backgroundColor = "white";
        element.style.width = box_width + "px";
        element.style.height = box_height + "px";
        element.classList.add("square");
        element.addEventListener("mousemove", () => {
          element.style.backgroundColor = currentColor;
        });
        container.appendChild(element);
      }
    }
  });
});

let btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
  let squares = document.querySelectorAll(".square");
  squares.forEach(box => {
    box.style.backgroundColor = "white";
  });
});
