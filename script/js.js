// const originalPrice = 180;
// const discount = originalPrice * 20 / 100
// const revenue = originalPrice - discount
// console.log(discount.toFixed());
// console.log(revenue.toFixed());

// function getMenu() {
//  console.log("Burger, Pizza, Pasta");
// }


function avgerage(numbers) {
    for (const number of numbers) {
       if (number % 2 === 0 ) {
        console.log(number);
       }
    }

}
const numbers = [12,13,25,14,25,35,68,7,8,99,101]
console.log(avgerage(numbers));