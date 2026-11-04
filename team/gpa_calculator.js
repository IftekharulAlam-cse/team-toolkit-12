function calculateGPA(grades) {
    let totalPoints = 0;
    for (let grade of grades) {
        totalPoints += grade;
    }
    return totalPoints / grades.length;
}


const studentGrades = [4.0, 3.7, 3.5, 4.0, 3.8];
const finalGPA = calculateGPA(studentGrades);

console.log("GPA List:", studentGrades);
console.log("Calculated GPA:", finalGPA.toFixed(2));