
// practice
const paras = document.querySelectorAll("#para");
const button = document.querySelector("#button");

for(const para of paras){
    para.innerText = "Hello Student";
}

button.addEventListener("click", function(){
    paras[0].classList.toggle("active")
})

const inp = document.querySelector("#field")
const placehodler2 = inp.getAttribute("placeholder");
console.log(placehodler2)

inp.setAttribute("placeholder", "write your name");

inp.removeAttribute("required")
