console.log("This is ex1.js");

// 2
var firstName = 'Jesmin';
var lastName = 'Khan';
var fullName = firstName + ' ' + lastName;

var currentYear = 2025;
var yearOfBirth = 2000;
var myAge = currentYear - yearOfBirth;


document.getElementById('student_message').innerHTML = "Hi, my name is" + ' ' + fullName + ", I'm" + ' ' + myAge + ' ' +  "years old and I'm learning Javascript";

// 3
var num1 = parseInt(document.getElementById('num_1').innerText);
var num2 = parseInt(document.getElementById('num_2').innerText);
var average = (num1 / num2).toFixed(2);

document.getElementById('result').innerHTML = average;

// 4
var phone1 = "988866552";
var phone2 = "99087612366";
var phone3 = 876543123;


if(phone1.length === 9){
    console.log('This number is valid', phone1);
}
else if(phone2.length === 9){
    console.log('This number is valid', phone2);
}
else if(phone3.length === 9){
    console.log('This number is valid', phone3);
}
else{
    console.log('Sorry, none of them are valid');
}

// 5
var power = Math.pow(32, 6);
console.log(power);



    var quantity = "25";
    var number = 6;
    var pressure;
    var temperature = null;

    console.log(quantity += quantity);[2525]
    console.log( (7+5) / number + 2 );  [4]
    console.log(pressure);  [undefined]
    console.log(temperature);   [null]
    console.log(typeof pressure);   [undefined]
    console.log(typeof temperature);  [object]
    
    

// 8-1
var udemyUrl = document.getElementById('url_1').innerText;
var udemyFullUrl = udemyUrl.replace("", " https://ud");
// console.log(udemyFullUrl);
document.getElementById('url_2').innerText = udemyFullUrl;

// 8-2
var googleUrl = document.getElementById('url_3').innerText;
var googleFullUrl = googleUrl.replace("https://", "");
document.getElementById('url_4').innerText = googleFullUrl;