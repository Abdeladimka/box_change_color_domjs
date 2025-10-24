document.querySelector('button').addEventListener('click', function() {
    let coolers = [];
    let hexarray = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];

    for (let i = 0; i < 6; i++) {
        coolers.push(hexarray[Math.floor(Math.random() * hexarray.length)]);
    }

    let finalColor = `#${coolers.join("")}`;


    document.querySelector('.box').style.backgroundColor = finalColor;

});

document.querySelector('button').addEventListener('click', function() {
    let coolers2 = [];
    let hexarray = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];

    for (let i = 0; i < 6; i++) {
        coolers2.push(hexarray[Math.floor(Math.random() * hexarray.length)]);
    }

    let finalColor2 = `#${coolers2.join("")}`;

   
    document.querySelector('body').style.backgroundColor = finalColor2;
});
