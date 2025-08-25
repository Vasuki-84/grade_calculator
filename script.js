function calculateGrade() {
  let total = 0;
  let subjects = 5;

  // Collect input using prompt()
  for (let i = 1; i <= subjects; i++) {
    let marks = parseFloat(prompt(`Enter marks for subject ${i}:`, 0));
    
    // input
    if ( marks < 0 || marks > 100) {
      alert("Please enter a valid number between 0 and 100.");
      return;
    }
    total += marks;
  }

  // Calculate average
  let average = total / subjects;
  let grade = "";

  // Assign grade using if-else
  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  // Display result
  document.getElementById("result").innerHTML = `
    <p><strong>Total Marks:</strong> ${total}</p>
    <p><strong>Average Marks:</strong> ${average.toFixed(2)}</p>
    <p><strong>Grade:</strong> ${grade}</p>
  `;

  alert(`Total: ${total}\nAverage: ${average.toFixed(2)}\nGrade: ${grade}`);
}