/* 
Author: Yel Mangok John <Yel-MAngok>
Problem: Rectangle Area Calculator
*/


/**
 * 
 * @param {number} celsius 
 * @returns {number}
 */


function convertToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}

let result = convertToFahrenheit(0);

console.log(`
\n******************************************
    Output: ${result}
******************************************
  `);


