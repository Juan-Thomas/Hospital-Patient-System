// Task 1: Welcome Message

console.log("Welcome to the Hospital Patient System!");


// Task 2: Declare and Update Variables

let systemName = "Hospital Patient System";
let totalPatients = 120;

console.log("System Name:", systemName);
console.log("Total Patients:", totalPatients);

// Task 3: Identify Datatypes

let patientAge = 25;              // Number
let patientName = "Juan";         // String
let isCritical = false;           // Boolean

console.log("patientAge type:", typeof patientAge);
console.log("patientName type:", typeof patientName);
console.log("isCritical type:", typeof isCritical);


// Task 4: Perform a Calculation

let patient1Age = 45;
let patient2Age = 28;

let ageDifference = patient1Age - patient2Age;

console.log("Age difference between the two patients:", ageDifference);


// Task 5: Classify a Record

let ageToCheck = 17;

if (ageToCheck >= 18) {
    console.log("Patient is an adult.");
} else {
    console.log("Patient is a minor.");
}


// Task 6: Iterate Over Records

let patients = [
    { name: "Alice", age: 34, condition: "Flu" },
    { name: "Bob", age: 42, condition: "Sprain" },
    { name: "Carla", age: 15, condition: "Cold" },
    { name: "David", age: 61, condition: "Diabetes" }
];

for (let i = 0; i < patients.length; i++) {
    console.log(`Patient ${i + 1}:`, patients[i]);
}


// Task 7: Skip or Stop Early

for (let i = 0; i < patients.length; i++) {

    if (patients[i].age < 18) {
        continue; // Skip minors
    }

    console.log("Adult patient details:", patients[i]);
}

// Task 8: Add & Find

patients.push({
    name: "Emma",
    age: 55,
    condition: "Hypertension"
});

let oldestPatient = patients[0];

for (let i = 1; i < patients.length; i++) {

    if (patients[i].age > oldestPatient.age) {
        oldestPatient = patients[i];
    }

}

console.log("Oldest Patient:", oldestPatient);


// Task 9: Remove & Sort

patients.pop(); // Removes Emma

patients.sort((a, b) => a.age - b.age);

console.log("Patients sorted by age:");

for (let i = 0; i < patients.length; i++) {
    console.log(patients[i]);
}


// Task 10: Create and Print an Object

let patient = {
    name: "Fiona",
    age: 29,
    condition: "Allergy",
    room: 312,
    doctor: "Dr. Smith"
};

console.log("Patient Name:", patient.name);
console.log("Patient Age:", patient.age);
console.log("Patient Condition:", patient.condition);
console.log("Patient Room:", patient.room);
console.log("Patient Doctor:", patient.doctor);


// Task 11: Calculate a Derived Value

function checkPatient(age, name) {

    if (age >= 18) {
        return `${name} is an Adult`;
    } else {
        return `${name} is a Minor`;
    }

}

console.log(checkPatient(25, "John"));
console.log(checkPatient(15, "Emily"));


// Task 12: Arrow Function Version

const checkPatientArrow = (age, name) => {

    if (age >= 18) {
        return `${name} is an Adult`;
    } else {
        return `${name} is a Minor`;
    }

};

console.log(checkPatientArrow(30, "Alice"));
console.log(checkPatientArrow(12, "Tom"));


// Task 13: Format Output with Template Literals

let patientSummary = {
    name: "Michael",
    age: 45,
    condition: "Fever",
    doctor: "Dr. Smith"
};

console.log(
`Patient Name: ${patientSummary.name}
Age: ${patientSummary.age}
Condition: ${patientSummary.condition}
Doctor: ${patientSummary.doctor}`
);


// Task 14: Track a Date

let appointmentDate = new Date();

console.log("Appointment Date:", appointmentDate);


// Task 15: Apply a Math Method

let patientAges = [23, 45, 37, 61, 18];

console.log("Maximum Age:", Math.max(...patientAges));

let averageAge = (23 + 45 + 37 + 61 + 18) / patientAges.length;

console.log("Rounded Average Age:", Math.round(averageAge));

console.log("Random Patient Number:", Math.floor(Math.random() * 100) + 1);