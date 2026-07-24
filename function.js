// function add(num1, num2) {
//   let sum = num1 + num2;
//   return sum;
// }

// console.log("summation is = ", add(12, 13));

// function check(num) {
//   isEven = num % 2 == 0;

//   if (isEven) {
//     return true;
//   } else {
//     return false;
//   }
// }
// const result = check(6);
// console.log(result);

// function largest(num1, num2) {
//   if (num1 > num2) {
//     return num1;
//   } else {
//     return num2;
//   }
// }

//shorthand

// function largest(num1, num2) {
//   return num1 > num2 ? num1 : num2;
// }

// const result = largest(53, 6);
// console.log("largest number is = ", result);

// function reverseStr(str) {
//   let spilited = str.split("");
//   let reversed = spilited.reverse();
//   let joined = reversed.join("");
//   return joined;
// }

// const str = "Hello Bissho";
// str2 = "amar nam sabbir";
// console.log("before reverse: ", str);
// const result = reverseStr(str);
// const result2 = reverseStr(str2);
// console.log("after reverse: ", result);
// console.log("after reverse: ", result2);

// function checkVowel(str) {
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === "a") {
//       count++;
//     } else if (str[i] === "e") {
//       count++;
//     } else if (str[i] === "i") {
//       count++;
//     } else if (str[i] === "o") {
//       count++;
//     } else if (str[i] === "u") {
//       count++;
//     }
//   }
//   return count;
// }

// const result = checkVowel("javascript");
// console.log("vowel is = ", result);

//using includes function

// function checkVowel(str) {
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if ("aeiou".includes(str[i])) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log("vowel is = ", checkVowel("javascript"));

// function factorials(num) {
//   let fact = 1;
//   for (let i = 1; i <= num; i++) {
//     fact = fact * i;
//   }
//   return fact;
// }

// console.log("factorial is = ", factorials(5));

// function checkLargestInArray(arr) {
//   let largest = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       largest = arr[i];
//     }
//   }
//   return largest;
// }

// const arr = [2, 34, 56, 3, 4, 67, 7, 5, 55, 4, 67, 114];
// console.log("largest elements in the array is: ", checkLargestInArray(arr));

// function capitalized(str) {
//   const result = str.toCapitalized();
//   return result;
// }

// console.log("after this : ", capitalized("Hello World"));

//second largest

// function secondLargest(arr) {
//   const sortedArr = arr.sort((a, b) => b - a);
//   console.log(sortedArr);

//   let largest = sortedArr[0];
//   for (let i = 1; i < sortedArr.length; i++) {
//     if (sortedArr[i] !== largest) {
//       return sortedArr[i];
//     }
//   }
//   const result = sortedArr[1];
//   return result;
// }

// const arr = [2, 3, 4, 6, 8, 7, 8, 8, 5, 4, 7];
// const result = secondLargest(arr);
// console.log("2nd largest is: ", result);
