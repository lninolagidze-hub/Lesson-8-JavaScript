// დავალებები

// 1. შექმენით მასივი [1, 2, 3, 4, 5] და forEach ანონიმური ფუნქციით გამოტანეთ თითოეული რიცხვი კონსოლში.

let numbers=[1,2,3,4,5]

numbers.forEach(function(ritkhvi) {console.log(ritkhvi)})



// let numbers1=[10,20,30,40,50]

// numbers1.forEach(ritkhvebi => console.log(ritkhvebi));


// 2. შექმენით მასივი ['ნინო', 'ანა', 'გიორგი'] და map ანონიმური ფუნქციით გაამრავლეთ 
// თითოეული სახელი სიმბოლოების რაოდენობით.
// let names = ['ნინო', 'ანა', 'გიორგი'];

// let result = names.map(function(name) {
//     return (name + " ").repeat(name.length).trim();
// });

// console.log(result);



// 3. შექმენით მასივი [10, 20, 30, 40] და filter ანონიმური ფუნქციით შექმენით ახალი მასივი, სადაც მხოლოდ 
// რიცხვები მეტია 25-ზე.

// let numbers = [10, 20, 30, 40];

// let filteredNumbers = numbers.filter(function(num) {
//     return num > 25;
// });

// console.log(filteredNumbers);


// 4. შექმენით მასივი [5, 2, 9, 1, 7] და reduce ანონიმური ფუნქციით გამოითვალეთ ჯამი.

// let numbers = [5, 2, 9, 1, 7];

// let sum = numbers.reduce(function(total, current) {
//     return total + current;
// }, 0);

// console.log(sum);


// 5. შექმენით მასივი [2, 4, 6, 8] და map ანონიმური ფუნქციით შეცვალეთ თითოეული რიცხვი კვადრატით.

// let numbers = [2, 4, 6, 8];

// let squared = numbers.map(function(num) {
//     return num * num;
// });

// console.log(squared);


// 6. შექმენით მასივი ['a', 'b', 'c', 'd'] და forEach ანონიმური ფუნქციით კონსოლში გამოტანეთ: "Letter: a"
//  და ასე შემდეგ.

// let letters = ['a', 'b', 'c', 'd'];

// letters.forEach(function(letter) {
//     console.log("Letter: " + letter);
// });




// 7. შექმენით მასივი [12, 7, 9, 20, 15] და filter ანონიმური ფუნქციით შეარჩიეთ მხოლოდ ლუწი რიცხვები.


// let numbers = [12, 7, 9, 20, 15];

// let evenNumbers = numbers.filter(function(num) {
//     return num % 2 === 0;
// });

// console.log(evenNumbers);

// 8. შექმენით მასივი [1, 2, 3, 4, 5] და map ანონიმური ფუნქციით გადააქციოთ ყველა რიცხვი სტრინგად.

// let numbers = [1, 2, 3, 4, 5];

// let strings = numbers.map(function(num) {
//     return String(num);
// });

// console.log(strings);


// 9. შექმენით მასივი [100, 200, 300, 400] და reduce ანონიმური ფუნქციით გამოითვალეთ მაქსიმალური რიცხვი.

// let numbers = [100, 200, 300, 400];

// let max = numbers.reduce(function(prev, current) {
//     return prev > current ? prev : current;
// });

// console.log(max);


// 10. შექმენით მასივი [3, 6, 9, 12] და forEach ანონიმური ფუნქციით კონსოლში 
// გამოტანეთ "Value: 3" და ასე შემდეგ.


// let numbers=[3,6,9,12]

// numbers.forEach(function(ritkhvi) {console.log("value;"+ritkhvi)})