let myBook = {
    title: "1984",
    author: "George Orwell",
    yearPublished: 1949,
    isNonFiction: true,
    details: {
        genre: "Dystopian",
    }
}

const jsonString1 = JSON.stringify(myBook);
document.getElementById("p1").innerHTML = jsonString;

const jsObj1 = JSON.parse(jsonString);
document.getElementById("p2").innerHTML = myBook.title;



let TVSeries = {
    title: "Stranger Things",
    creator: "The Duffer Brothers",
    numberOfSeasons: 4,
    isOngoing: true,
    details: {
        genre: "Science fiction and horror",
        network: "Netflix",
        mainCharacter: "Eleven",
        setting: "Hawkins, Indiana",
    }
    
}

const jsonString2 = JSON.stringify(TVSeries);
document.getElementById("p3").innerHTML = jsonString;

const jsObj2 = JSON.parse(jsonString);
document.getElementById("p4").innerHTML = TVSeries.title;