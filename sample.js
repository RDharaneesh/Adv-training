var name = "Ram";
console.log("Hello " + name);

var a = 88;
var b = 88;
console.log("The sum is: " + (a + b));
console.log(`The min of ${a} and ${b} is: ${Math.min(a, b)}`);
console.log(`The mul of ${a} and ${b} is: ${a * b}`);
console.log(`The div of ${a} and ${b} is: ${a / b}`);

if (a == b) {
    console.log("Both are equal");
}
if (a === b) {
    console.log("Both are strictly equal");
}

function test(name) {
    console.log("Hello " + name);
}
test("Arun");

var age = 19;
function checkAge(age) {
    if (age >= 18) {
        console.log("You are eligible to vote");
    }
}
checkAge(age);

let fruits = ["Apple", "Banana", "Mango"];
let car = {
    brand: "Toyota",
    model: "Camry"
};
console.log(fruits);
console.log(car);

var b1 = 6;
let a1 = 5;
const a2 = 10;
console.log(b1);
console.log(a1);
console.log(a2);

b1 = 7;
a1 = 8;
console.log(b1);
console.log(a1);
console.log(a2);

let q = null;
console.log(q);

switch (car.brand) {
    case "Toyota":
        console.log("You choose Toyota car");
        break;
    case "Honda":
        console.log("You choose Honda car");
        break;
}

for (let key in car) {
    console.log(key + ": " + car[key]);
}

for (let fruit of fruits) {
    console.log(fruit);
}

let ab = (age >= 18) ? "Adult" : "Minor";
console.log(ab);

let k = () => {
    console.log("Arrow function called");
};
k();

const num1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const all = [0, 1, ...num1, ...nums2];
console.log(all);

let new1 = { name: "Arun", age: 20 };
let new2 = { ...new1, city: "CBE" };
console.log(new2);

const num = [10, 20, 30, 40, 50];
const [q1, w, e] = num;
console.log(q1);
console.log(w);
console.log(e);

const num6 = [100, 200, 300, 400, 500];
const num4 = num6.map(n => n * n); 
console.log(num4);

const even = num6.filter(n => n % 2 === 0); 
console.log(even);
