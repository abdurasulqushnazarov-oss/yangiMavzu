const users = [
  { id: 1, name: "Ali", age: 17, role: "admin" },
  { id: 2, name: "Vali", age: 25, role: "user" },
  { id: 3, name: "Soli", age: 15, role: "admin" },
  { id: 4, name: "Gani", age: 30, role: "user" },
];

//1-masala

// let newUsers = users.filter((user) => {
//   return user.age > 18;
// });

// console.log(newUsers);

//==========================================================

//2-masala

// let usersName = users.map((user) => {
//   return user.name;
// });

// console.log(usersName);

//================================================================

//3-masala

// let newUsers = users.filter((user) => {
//   return user.role === "admin";
// });

// console.log(newUsers);

//=================================================================

const products = [
  { name: "Laptop", price: 1200, category: "Electronics" },
  { name: "T-shirt", price: 20, category: "Clothes" },
  { name: "Smartphone", price: 800, category: "Electronics" },
  { name: "Shoes", price: 50, category: "Clothes" },
];

//4-masala

// let discount = products.map((product) => {
//   return { ...product, price: product.price * 0.9 };
// });

// console.log(discount);

//==============================================================================

//5-masala

// let categElectronics = products.filter((product) => {
//   return product.category === "Electronics";
// });
// console.log(categElectronics);

//======================================================================

const names = ["ahmad", "bekzod", "dilshod", "elyor"];

//6-masala

// let kattaharf = names.map((name) => {
//   return name[0].toUpperCase() + name.slice(1);
// });
// console.log(kattaharf);

//=============================================================

//7-masala

let uzun5dan = names.filter((name) => {
  return name.length > 5;
});

console.log(uzun5dan);
