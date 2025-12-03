//let procurementTonnage = 850; // example value from KGL data

//let meetsRequirement = procurementTonnage >= 1000;//

//console.log("Meets 1000kg requirement:", meetsRequirement)

//let costStr = '5000';
//let costNum = 5000;

//console.log(costStr == costNum);  // true  (because JS converts types)
//console.log(costStr === costNum); // false (strict comparison)

//let dealerName = "AB";      // example
//let costUgX = 12000;        // example

//let isValid =
  //dealerName.length >= 2 &&
  //costUgX >= 10000;//

//console.log("Record valid:", isValid);
let now = new Date();

let day = now.getDate();
let month = now.getMonth() + 1;  // months start at 0 in JS
let year = now.getFullYear();

console.log(`Sale on: ${day}/${month}/${year}`);