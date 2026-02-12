/**
 * ADEi UNIVERSITY REGISTRAR LOGIC
 * Includes: Strict Numeric Limiting, Dynamic Academic Mapping
 */

const ACADEMIC_MAP = {
    "Undergraduate": {
        "College of Engineering and Architecture": ["BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering", "BS Industrial Engineering", "BS Mechanical Engineering"],
        "College of Computer Studies": ["BS Computer Science", "BS Data Science and Analytics", "BS Entertainment and Multimedia Computing", "BS Information Technology"],
        "College of Business Education": ["BS Accountancy", "BS Accounting Information System", "BS Business Administration", "Financial Management", "Human Resource Management", "Logistics and Supply Chain Management", "Marketing Management"],
        "College of Arts": ["Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"]
    },
    "Graduate": {
        "Doctorate Degrees": ["Doctor in Information Technology", "Doctor of Engineering (CpE)", "PhD in Computer Science"],
        "Master's Degrees": ["Master in Information Systems", "Master in Information Technology", "MS Computer Science", "Master of Engineering (Civil)", "Master of Engineering (CpE)", "Master of Engineering (EE)", "Master of Engineering (ECE)", "Master of Engineering (IE)", "Master of Engineering (ME)"]
    }
};

// ELEMENTS
const mobileInput = document.getElementById('mobile');
const landlineInput = document.getElementById('landline');
const zipInput = document.getElementById('zip');
const gpaInput = document.getElementById('gpa');
const collegeSelect = document.getElementById('collegeSelect');
const programSelect = document.getElementById('programSelect');
const levelRadios = document.querySelectorAll('input[name="level"]');

// 1. STRICT NUMERIC LIMITER FUNCTION
function applyNumericLimit(element, limit) {
    element.addEventListener('input', (e) => {
        // Remove letters
        let val = e.target.value.replace(/\D/g, '');
        // Slice to limit
        if (val.length > limit) {
            val = val.slice(0, limit);
        }
        e.target.value = val;
    });
}

// Applying constraints per blueprint
applyNumericLimit(mobileInput, 11);  // PH Mobile: 11 digits
applyNumericLimit(landlineInput, 10); // Standard Landline: 10 digits
applyNumericLimit(zipInput, 4);      // PH Zip: 4 digits

// GPA Guard
gpaInput.addEventListener('change', (e) => {
    let val = parseFloat(e.target.value);
    if (val < 1) e.target.value = 1;
    if (val > 100) e.target.value = 100;
});

// 2. DYNAMIC ACADEMIC MAPPING
function syncAcademicData() {
    const level = document.querySelector('input[name="level"]:checked').value;
    
    // Clear current options
    collegeSelect.innerHTML = '<option value="">--Select Department--</option>';
    programSelect.innerHTML = '<option value="">--Select College First--</option>';
    programSelect.disabled = true;

    // Load Colleges
    Object.keys(ACADEMIC_MAP[level]).forEach(dept => {
        collegeSelect.add(new Option(dept, dept));
    });
}

collegeSelect.addEventListener('change', function() {
    const level = document.querySelector('input[name="level"]:checked').value;
    const dept = this.value;
    
    programSelect.innerHTML = '<option value="">--Select Program--</option>';
    if (dept) {
        programSelect.disabled = false;
        ACADEMIC_MAP[level][dept].forEach(prog => {
            programSelect.add(new Option(prog, prog));
        });
    } else {
        programSelect.disabled = true;
    }
});

// Listen for Academic Level changes
levelRadios.forEach(radio => radio.addEventListener('change', syncAcademicData));

// Initialize
syncAcademicData();

// Final Submission Handler
document.getElementById('enrollmentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Application successfully transmitted to the ADEi Digital Registrar.");
});