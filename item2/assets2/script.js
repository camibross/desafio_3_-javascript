
const cubo1 = document.getElementById("elem1")
const cubo2 = document.getElementById("elem2")
const cubo3 = document.getElementById("elem3")
const cubo4 = document.getElementById("elem4")

const colorClick = " black "; 

cubo1.addEventListener("click", function() { 
    cubo1.style.backgroundColor = colorClick;
});

cubo2.addEventListener("click", function() { 
    cubo2.style.backgroundColor = colorClick;
});

cubo3.addEventListener("click", function() { 
    cubo3.style.backgroundColor = colorClick;
});

cubo4.addEventListener("click", function() { 
    cubo4.style.backgroundColor = colorClick;
});

