const students = [
    {
        name: "John Pork",
        gpa: 3.3,
        academic_year: "Sophomore"
    },
    {
        name: "Gojo Satoru",
        gpa: 4.0,
        academic_year: "Senior"
    },
    {
        name: "Sukuna",
        gpa: 1.2,
        academic_year: "Senior"
    },
    {
        name: "Onion",
        gpa: 3.6,
        academic_year: "Junior"
    },
]

const numbers = [1, 3, 5, 7, 9]

const map_numbers = numbers.map((val, i) => val += 2);
const filter_students = students.filter((val, i) => val.gpa > 2.0);
const reduced_numbers = numbers.reduce((acc, curr) => acc + curr);