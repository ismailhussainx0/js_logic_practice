const heading = document.querySelector('#title')

//classList.add()

// dynamically class add karne ke liye element.classList.add()
heading.classList.add('welcome');

//classList.remove()

// dynamically class remove karne ke liye element.classList.remove()
heading.classList.remove("welcome")


//classList.Toggle()

// TOGGLE DYNAMICALL class add or remove karne ke liye element.classList.toggle()
const btn = document.querySelector("#btn")
const text = document.querySelector("#text")

btn.addEventListener("click", function(){
    text.classList.toggle("text")
})


// attributes Manupulation

// getAttribute

// DEF it returns attribute value 

const input = document.querySelector("#input")
const placehodler = input.getAttribute("placeholder");
console.log(placehodler)

// SetAttribute 

// DEF it returns undefine because it only use for change attribute value

input.setAttribute("placeholder", "Enter User Name")

input.setAttribute("type", "password");


//removeAttribute

//DEF removeAttribute attribute ko remove karne ke liye use hota ha 

input.removeAttribute("placeholder");


// DOM TRAVERSAL

// Element.parentElement us html element ka parent deta ha aur us ka object refrence return karta ha 

