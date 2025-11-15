let num = null;

let academicYear = '2023-2024';
let semester = 'Spring';

export function loadStudentExamNotesPage(studentNum) {

    num = studentNum;

    addOptionsToDropdownMenu();
    setChangeListenerForSelect()
    populateTable(academicYear, semester);
}

function addOptionsToDropdownMenu() {

    const entryYear = Number(num.slice(0, 2));
    console.log(entryYear)
    const currentYear = 23;
    let counter = entryYear;
    const selectItem = document.querySelector('.js-select-item');
    
    while (counter <= currentYear) {
        selectItem.innerHTML = `<option data-academic-year="20${counter}-20${counter+1}" data-semester="Fall">20${counter}-20${counter+1} Academic Year Fall Semester</option>`
        + selectItem.innerHTML
        // if we are 2023 2024 fall dont add 2023 2024 spring
        if (counter == currentYear && semester == 'Fall'){
            break;
        }
        selectItem.innerHTML = `<option data-academic-year="20${counter}-20${counter+1}" data-semester="Spring">20${counter}-20${counter+1} Academic Year Spring Semester</option>`
            + selectItem.innerHTML
        counter++;
    }
    console.log(349729304)

}

function setChangeListenerForSelect() {
    const selectElement = document.querySelector('.js-select-item');

    selectElement.addEventListener('change', function(event) {

        const selectedOption = event.target.options[event.target.selectedIndex];
        const selectedAcademicYear = selectedOption.getAttribute('data-academic-year');
        const selectedSemester = selectedOption.getAttribute('data-semester');
        populateTable(selectedAcademicYear, selectedSemester);
    });
}

function populateTable(academicYear, semester) {
    console.log(9999)
    getExamNotes(academicYear, semester)
        .then(examNotes => {
            console.log(111009090909)
            fillExamNotesTable(examNotes);
        });
    

}

function getExamNotes(academicYear, semester) {


    const url = new URL('/api/students/exam-notes', window.location.origin);
    url.searchParams.append('student_num', num);
    url.searchParams.append('taken_educational_year', academicYear);
    url.searchParams.append('semester', semester);

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network error', response.status);
            }
            return response.json();
        })
        .then(data => {
            return data;
        })
        .catch(error => {
            console.error('Error: ', error);
        })
}

function fillExamNotesTable(examNotes) {
    
    const tableBody = document.querySelector('.js-table-body');
    tableBody.innerHTML = '';
    examNotes.forEach(examNote => {
        tableBody.innerHTML += `<tr class="note-row">
                <td class="class-name">${examNote.class_name}</td>
                <td>${examNote.exam_type}</td>
                <td>${examNote.average_note}</td>
                <td>${examNote.exam_note}</td>
                <td style="color: white; background-color: ${(examNote.grade === 'FF') ? 'rgb(207, 36, 36)':(!examNote.grade) ? 'transparent':'rgba(12, 124, 12);'}">${(examNote.grade) ? examNote.grade: ""}</td>
            </tr>`
    });
}