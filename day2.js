const team = [
  { name: "Mykyta", role: "QA" },
  { name: "Fuad", role: "Developer" },
  { name: "Valik", role: "QA" },
  { name: "Pavlo", role: "PM" }
];

for (const names of team) {
  if (names.role === "QA") {
  console.log(names.name)
}
}

const people = [
  { name: "Kim", age: 22 },
  { name: "Olexiy", age: 28 },
  { name: "Fuad", age: 26 },
  { name: "Dmytro", age: 20 }
];

for (let names of people){
  if (names.age <= 25){
    console.log(names.name)
  }
}

const contacts = [
  { name: "Ali", city: "Lviv" },
  { name: "Vova", city: "Kyiv" },
  { name: "Kim", city: "Odesa" },
  { name: "Ed", city: "Kyiv" }
];

for (names of contacts){
  if(names.namelength <4 !== "Kyiv" ){
    console.log(names.name)
  }
}