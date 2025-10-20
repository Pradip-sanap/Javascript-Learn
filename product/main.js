
import add, {sub, div as d} from './add.js'


console.log(add(8,8));
console.log(sub(8,8));
console.log(d(8,8));


const user = {
  firstName: "John",
  lastName: "Doe",

 
  // Accessor properties
  get fullName() {
    return this.firstName + " " + this.lastName;
  },
  set fullName(name) {
    [this.firstName, this.lastName] = name.split(" ");
  }
};

console.log(user.fullName); // John Doe
user.fullName = "Jane Smith";
console.log(user.firstName); // Jane



const prop = "status";
const obj = {
  [prop]: "active"
};
console.log(obj.status); // active
console.log(obj);

const arr = [1, 2, 3, 4]
const result = arr.reduce((acc, element)=>{
    return acc + element
}, 0)
console.log(result);

const numbers = [1, 2, 3];

numbers.forEach(num => {
  return num = num*2
});

console.log(numbers);

const company = {
  name: "TechCorp",
  address: {
    city: "New York",
    zip: 10001
  }
};

const { address  } = company;
console.log(address);

// console.log(city, zip); // New York 10001
let data = {...company, ...company.address}
console.log(data);

let arr1 = [55, 44, 33, 22]
let [...rest] = arr1
let rest2 = [...arr1]

console.log(rest);
console.log(rest2);

