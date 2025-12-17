
const cubo = document.getElementById("key")

document.addEventListener('keydown', function (event) {
    if (event.key === 'a') {
cubo.style.backgroundColor = "pink" 
    } else if (event.key === 's') {
cubo.style.backgroundColor = "orange"
    } else if (event.key === 'd') {
cubo.style.backgroundColor = "lightblue"
    } else {
console.log ("holi funciona")
    }
    })