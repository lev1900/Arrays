let favoriteMovies=["Scream", "Five Feet Apart", "Scott Pilgrim vs the World"];
console.log(favoriteMovies);

let favoriteHobbie= new Array("reading","collecting stuffed animals","bleh");
console.log(favoriteHobbie);

let luckyNumber = new Array(19);
console.log(luckyNumber);


let fortune=["yes","no","maybe","ask again"];
console.log(fortune[2]);

fortune[0]="absolutley!";
console.log(fortune[0]);

fortune[3]="bleh";
console.log(fortune[3]);
console.log(fortune.length);


console.log(fortune[fortune.length-1]);
fortune.push("sometimes");
console.log(fortune[fortune.length-1]);
fortune.pop();
console.log(fortune[fortune.length-1]);

const superLong=[1,2,3,4,5,6,7,8,9,10,11,12,13];
console.log(superLong.length);

superLong[superLong.length-1]=100000;



function printFirstAndThird(arr){
    console.log(arr[0]);
    console.log(arr[2]);
}

printFirstAndThird();