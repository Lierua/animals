"use strict";

window.addEventListener("DOMContentLoaded", start);

let allAnimals = [];

function start( ) {
    console.log("ready");

    loadJSON();
}


function loadJSON() {
    fetch("animals.json")
    .then( response => response.json() )
    .then( jsonData => {
        // when loaded, prepare objects
        prepareObjects( jsonData );
    });
}

const Animal = {
};

function prepareObjects( jsonData ) {
    jsonData.forEach( jsonObject => {

            const name = jsonObject.fullname.substring(0, jsonObject.fullname.indexOf(" "));
            const desc = jsonObject.fullname.substring(jsonObject.fullname.indexOf("the")+4, jsonObject.fullname.lastIndexOf(" "));
            const type = jsonObject.fullname.slice(jsonObject.fullname.lastIndexOf(" ")+1);

            const animal = Object.create(Animal);
            animal.name = name;
            animal.type = type;
            animal.desc = desc;
            animal.age = jsonObject.age;

        console.log(animal);
        allAnimals.push(animal);
    });
    displayList( allAnimals );
}

function displayList( animals ) {
    // clear the list
    document.querySelector("#list tbody").innerHTML = " ";

    // build a new list
    animals.forEach( displayAnimal );
}



function displayAnimal( animal ) {
    // create clone
    const clone = document.querySelector("template#animal").content.cloneNode(true);

    // set clone data
    clone.querySelector("[data-field=name]").textContent = animal.name;
    clone.querySelector("[data-field=desc]").textContent = animal.desc;
    clone.querySelector("[data-field=type]").textContent = animal.type;
    clone.querySelector("[data-field=age]").textContent = animal.age;

    // append clone to list
    document.querySelector("#list tbody").appendChild( clone );
}

// Filter animals
document.querySelector("#animal-select").addEventListener("change", function() {
    const selectedValue = this.value;

    console.log("You selected: " + selectedValue);

    if (selectedValue === "all") {
        displayList(allAnimals);
    } else {
        displayList(allAnimals.filter(animal => animal.type === selectedValue));
    }
})
