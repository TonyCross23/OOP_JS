// const cars = {
//     brand: "BMW",
//     color: "red",
//     price: 3000
// }

// const cars = {
//     brand: "TOYOTA",
//     color: "black",
//     price: 4000
// }

// console.log(cars);

// blue print
// class Car {
//     brand = "BMW";
//     color = "Black";
//     price = "30000MMK"
// }

// const car1 = new Car();
// const car2 = new Car();

// car2.brand = "TOYOTA"
// car2.color = "Red"
// car2.price = "5000MMK"

// console.log(car1);
// console.log(car2);


// const Cars = {
//     name: "Honda",
//     color: "Black",
//     method: function () {
//         return this.name + this.color;
//     }
// }

// console.log(Cars.method);

function Geeting(name) {
    return `Hello ${name}`
}

console.log(Geeting("Tony"));

class Car {
    constructor(brand, color, price) {
        this.brand = brand;
        this.color = color;
        this.price = price
    }
}

const car1 = new Car("BMW", "Black", "3000MMK")
const car2 = new Car("TOYOTA", "White", "1000MMK")
console.log(car1);
console.log(car2);


