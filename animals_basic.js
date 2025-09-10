"use strict";

window.addEventListener("DOMContentLoaded", start);

let animals;

function start( ) {
    console.log("ready");

    loadJSON();
}

function loadJSON() {
    fetch("animals.json")
    .then( response => response.json() )
    .then( jsonData => {
        animals = jsonData;

        // when loaded, display the list
        displayList();
    });
}

/* function prepareObjects( jsonData ) {
    const upDatedAnimals = jsonData.forEach( jsonObject => {
        const animal = {
            fullname: jsonObject.fullname.substring(0, jsonObject.fullname.indexOf(" ")),
            type: jsonObject.desc.substring(jsonObject.fullname.indexOf("the")+1, jsonObject.fullname.lastIndexOf(" ")),
            desc: jsonObject.type.slice(jsonObject.fullname.lastIndexOf(" ")+1),
            age: jsonObject.age
        };
        animals.push( animal );
    })
    console.log(upDatedAnimals);
}
prepareObjects(animals); */

function displayList() {
    // clear the list
    document.querySelector("#list").innerHTML = "";

    // build a new list
    animals.forEach( displayAnimal );
}

function displayAnimal( animal ) {
    // create clone
    const clone = document.querySelector("template#animal").content.cloneNode(true);

    // set clone data
    clone.querySelector("[data-field=fullname]").textContent = animal.fullname;
    clone.querySelector("[data-field=age]").textContent = animal.age;

    // append clone to list
    document.querySelector("#list").appendChild( clone );
}

