


// задача 1


function getAgeInfo(name, birthYear, currentYear) {
    let age = currentYear - birthYear;
    // Склеиваем строку: имя + запятая + фраза + результат
    return name + ', Ваш возраст ' + age;
}

let userName = prompt('Введите ваше имя:');
let userBirth = +prompt('Введите год рождения:');
let yearNow = +prompt('Введите нынешний год:');

console.log(getAgeInfo(userName, userBirth, yearNow));


// задача 2

function randomNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function mathQuiz() {
    let count = +prompt('Сколько примеров хотите решить?');

    for (let i = 0; i < count; i++) {
        let num1 = randomNum(1, 20);
        let num2 = randomNum(1, 10);
        let symbol = randomNum(1, 4);
        
    }
mathQuiz();
}


// сама смогла сделать до этого остальные было не понятно :)