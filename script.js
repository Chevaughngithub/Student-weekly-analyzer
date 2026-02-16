/******************************************************************************
 
                            program info
                            Programe Name: student expense analyzer
                            this program analyzes a students weekly expenses and dividies them into catergories and int he end adds them all together
  Date: February 15, 2026
  Author: Chevaughn Plummer

*******************************************************************************/

"use strict";

const expenses = [
  { name: 'Groceries', category: 'Food', amount: 50 },
  { name: 'Clothes', category: 'Laundry', amount: 15 },
  { name: 'Gas', category: 'Transportation', amount: 30 },
  { name: 'Internet', category: 'Utilities', amount: 12 },
  { name: 'Phone', category: 'Utilities', amount: 10 },
  { name: 'Cologne', category: 'Personal care', amount: 40 },
  { name: 'Dinner', category: 'Food', amount: 20 },
];

// displays objects, formula used from class example with cars
let output="";

for (let i=0 ;i<expenses.length ; i++){
  output += expenses[i].name + " | " + expenses[i].category + " | " + expenses[i].amount + " <br> ";
}


// let totalPrice=expenses.reduce(function (total, current) { return total+ current.amount;},0);

 
// Display Data from the Object:
document.getElementById("demo").innerHTML = "Weekly expenses are; <br>" + output;

const expensesWithTax = expenses.map(exp => {
  return {
    name: exp.name,
    category: exp.category,
    amount: exp.amount * 0.15
  };
});

const foodExpenses = expenses.filter(onlyFood);
function onlyFood(expenses){
    return expenses.category === 'Food';
}

// Only shows food expenses
document.getElementById("demo").innerHTML += '<br>All food expenses:<br>' +
  foodExpenses.map(e => `${e.name} | ${e.category} | ${e.amount.toFixed(0)}`).join('<br>');

// shows all expenses
const totalSpent=expenses.reduce(function (total, current) 
{ return total+ current.amount;},0);

document.getElementById("demo").innerHTML += `<br><br>Total expenses: <br> ${totalSpent.toFixed(0)}`;

// bonus only shows food expesnes, did it by changing what array is being reduced, instead of expenses its foodExpenses
let onlyFoodSpending =foodExpenses.reduce(function (total, current) { return total + current.amount;},0);
document.getElementById("demo").innerHTML += `<br><br>Total food expenses: <br> ${onlyFoodSpending.toFixed(0)}`;


