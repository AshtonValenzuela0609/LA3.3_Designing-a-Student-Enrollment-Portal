const programData = {
    "College of Engineering and Architecture": [
        "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", 
        "BS Computer Engineering", "BS Electrical Engineering", 
        "BS Electronics Engineering", "BS Industrial Engineering", "BS Mechanical Engineering"
    ],
    "College of Computer Studies": [
        "BS Computer Science", "BS Data Science and Analytics", 
        "BS Entertainment and Multimedia Computing", "BS Information Technology"
    ],
    "College of Business Education": [
        "BS Accountancy", "BS Accounting Information System", 
        "BS Business Administration", "Financial Management", 
        "Human Resource Management", "Logistics and Supply Chain Management", 
        "Marketing Management"
    ],
    "College of Arts": [
        "Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"
    ]
};

const deptSelect = document.getElementById('collegeDepartment');
const progSelect = document.getElementById('degreeProgram');
const regForm = document.getElementById('registrationForm');

deptSelect.addEventListener('change', function() {
    const selectedDept = this.value;
    const options = programData[selectedDept] || [];

    progSelect.innerHTML = '<option value="">-- Select Degree Program --</option>';

    options.forEach(program => {
        const newOption = document.createElement('option');
        newOption.value = program;
        newOption.textContent = program;
        progSelect.appendChild(newOption);
    });
});

regForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const studentName = document.getElementById('fname').value;
    
    alert(`Thank you, ${studentName}! Your ADEi University registration has been submitted.`);
    console.log("Form processing complete.");
});