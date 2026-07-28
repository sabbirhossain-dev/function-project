let arr = [];

//add student
function addStudent(name, marks) {
  arr.push({ name, marks });
}

// sum and average
function sumOfAll() {
  let sum = 0;
  let total = 0;
  for (num of arr) {
    sum += num.marks;
  }
  console.log("total num of ", arr.length, "student is = ", sum);

  total = sum / arr.length;
  return total;
}

//heighst number
function highstMarks(arr) {
  const sortedMarks = arr.sort((a, b) => b.marks - a.marks);
  highst = sortedMarks[0];
  return highst;
}

//Lowest number
function LowestMarks(arr) {
  const sortedMarks = arr.sort((a, b) => a.marks - b.marks);
  Lowest = sortedMarks[0];
  return Lowest;
}

function searchStudent(name) {
  return arr.find(
    (student) => student.name.toLowerCase() === name.toLowerCase(),
  );
}

//function call

addStudent("Sabbir", 90);
addStudent("Hossain", 80);
addStudent("Sabbir Hossain Rasel", 70);
console.log("student name and marks : ", arr);

console.log("total marks is = ", sumOfAll());
console.log("highst marks: ", highstMarks(arr));
console.log("Lowest marks: ", LowestMarks(arr));
console.log("search", searchStudent("Sabbir"));
