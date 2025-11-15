// let btn = document.getElementById("btn");
// let box = document.getElementById("box");

// btn.addEventListener("click", function() {
//     let c1 = Math.floor(Math.random()*256)
//     let c2 = Math.floor(Math.random()*256)
//     let c3 = Math.floor(Math.random()*256)

//     box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;

// });


let arr = [
   {
        team: 'CSK',
        captain: 'Ruturaj Gaikwad',
        fullName: 'Chennai Super Kings',
        trophies: 5,
        primary: 'Yellow',
        secondary: 'Blue'
    },
    {
        team: 'MI',
        captain: 'Hardik Pandya',
        fullName: 'Mumbai Indians',
        trophies: 5,
        primary: 'Blue',
        secondary: 'Gold'
    },
    {
        team: 'RCB',
        captain: 'Faf du Plessis',
        fullName: 'Royal Challengers Bangalore',
        trophies: 0,
        primary: 'Red',
        secondary: 'Black'
    },
    {
        team: 'KKR',
        captain: 'Shreyas Iyer',
        fullName: 'Kolkata Knight Riders',
        trophies: 2,
        primary: 'Purple',
        secondary: 'Gold'
    },
    {
        team: 'RR',
        captain: 'Sanju Samson',
        fullName: 'Rajasthan Royals',
        trophies: 1,
        primary: 'Pink',
        secondary: 'Blue'
    },
    {
        team: 'SRH',
        captain: 'Pat Cummins',
        fullName: 'Sunrisers Hyderabad',
        trophies: 1,
        primary: 'Orange',
        secondary: 'aqua'
    },
    {
        team: 'DC',
        captain: 'Rishabh Pant',
        fullName: 'Delhi Capitals',
        trophies: 0,
        primary: 'Blue',
        secondary: 'Red'
    },
    {
        team: 'PBKS',
        captain: 'Shikhar Dhawan',
        fullName: 'Punjab Kings',
        trophies: 0,
        primary: 'Red',
        secondary: 'Silver'
    },
    {
        team: 'LSG',
        captain: 'KL Rahul',
        fullName: 'Lucknow Super Giants',
        trophies: 0,
        primary: 'Sky Blue',
        secondary: 'Orange'
    },
    {
        team: 'GT',
        captain: 'Shubman Gill',
        fullName: 'Gujarat Titans',
        trophies: 1,
        primary: 'Dark Blue',
        secondary: 'Gold'
    },
]

let btn = document.getElementById("btn")
let h1 = document.querySelector("h1")
let main = document.querySelector("main")

btn.addEventListener("click", function() {
    let winner = arr[Math.floor(Math.random()*arr.length)]
    
    h1.innerHTML = winner.team +" "+ winner.captain+" "+ winner.fullName+" "+ winner.trophies+ " Trophies"
    h1.style.backgroundColor = winner.secondary
    main.style.backgroundColor = winner.primary
})
