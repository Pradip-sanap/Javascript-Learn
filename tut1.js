

let obj = {
    name: "Pradip",
    company: "cybage",
    height: 5.9,
    weight: 65,
    hobbies: [
        "cricket", "reading", "swimming"
    ]

}

 
// obj.pc = "HP"        //add 
// obj.weight=70        // update

// delete obj.pc        // delete

// console.log(Object.keys(obj));       //[ 'name', 'company', 'height', 'weight', 'hobbies' ]
// console.log(Object.values(obj));     //[ 'Pradip', 'cybage', 5.9, 65, [ 'cricket', 'reading', 'swimming' ] ]

// console.log(Object.entries(obj));    
//output:
// [
//   [ 'name', 'Pradip' ],
//   [ 'company', 'cybage' ],
//   [ 'height', 5.9 ],
//   [ 'weight', 65 ],
//   [ 'hobbies', [ 'cricket', 'reading', 'swimming' ] ]
// ]

// console.log(obj);



// const target = { a: 1 };
// const source = { b: 2 };
// Object.assign(target, source);
// console.log(target);


// const car1 = { brand: "Tesla", year: 2025 };
// const car2 = {...car1, color: "red"}        
// console.log(car2);          //{ brand: 'Tesla', year: 2025, color: 'red' }


// const company = {
//     name: "Cybage",
//     address: {
//         city: "PUne",
//         country: "India"
//     }
// }

// Object.freeze(company)
// Object.seal(company)

// company.name = "042342983429"

// console.log(company.name);

// const person = { name: "Eve", age: 22 , phone: "87880989"};
// const {name, age, phone} = person
// console.log(name); // Eve
// console.log(age);  // 22
// console.log(phone);

// const fruits = ["apple", "banana", "mango", "orange"];

// console.log(fruits.slice(1, 3)); 
// let fruitsString = fruits.join(",")
// console.log(fruitsString);
// console.log(fruitsString.split(","));


// const nums = [50, 30, 60, 10]
// console.log(nums.sort());

// const arr1 = [1,2];
// const arr2 = [3,4];
// const merged = [...arr1, ...arr2]; 
// console.log(merged);

// const [first, second] = ["apple", "banana", "mango"];
// console.log(first, second);

// const user = { name: "Alice", address: { city: "NY" } };
// console.log(user.phone?.jj);


// const myMap = new Map();

// // Set values
// myMap.set("name", "Alice");
// myMap.set(10, "Ten");
// myMap.set(true, "Boolean Key");

// console.log(myMap);



