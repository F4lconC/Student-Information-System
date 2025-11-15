let num = null;
let semester = 'Spring';
const academicYear = '2023-2024'

const ordinalRepresentation = {
    "1": "1st",
    "2": "2nd",
    "3": "3rd",
    "4": "4th",
    "5": "5th",
    "6": "6th",
    "7": "7th",
    "8": "8th"
}

let tables = {};
let takenClasses = [];
let totalEcts = 0;
let maxEcts = 40;

export function loadTakeClassPage(studentNum){
    
    num = '220709012';

    getTakenClasses().
        then(taken => {
            takenClasses = taken;
            fillCreditReport()
            createSemesterTables()
            storeTablesOnObject()
            getClassInfos()  
            setCheckboxEventListeners()
        })

    
}

function getTakenClasses() {
    return fetch(`/api/students/taken-classes/${num}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network Error: ', response.status)
            }
            return response.json()
        })
}

function fillCreditReport() {
    
    totalEcts = 0; // it resets the credits before addititon
    
    takenClasses.forEach(takenClass => {
        totalEcts += takenClass.ects
    })

    if (`${num.slice(0, 2)}` === `${academicYear.slice(2, 4)}`){ // if it is th first year of student
        maxEcts = 30;
    } 

    const creditReport = document.querySelector('.js-credit-report');
    creditReport.innerHTML = `You took ${totalEcts} credits. You can take up to ${maxEcts} credits.`
    creditReport.setAttribute('data-ects', totalEcts)
    creditReport.setAttribute('data-max', maxEcts)
}


function getClassInfos() {

    const url = `/api/classes/with-grade/${num}`

    fetch(url) 
        .then(response => {
            if (!response.ok) {
                throw new Error('Nerwork Error', response.status);
            }
            return response.json();
        })
        .then(data => {
            populateTables(data)
        } )
        .catch(error => {
            console.log('Error: ', error);
        })

}

function createSemesterTables() {
    const tableContainer = document.querySelector('.js-table-container');
    tableContainer.innerHTML = '';
    
    for (let i = 1; i < 9; i++) {
        tableContainer.innerHTML += `
        <table class="class-table js-table-${i}">
            <tr>      
                <th class="semester-name" colspan="6">
                    ${ordinalRepresentation[`${i}`]} Semester
                </th>
            </tr>
            <tr>
                <th>Class Code</th>
                <th>Class Name</th>
                <th>Class Instructor</th>
                <th>ACTS</th>
                <th>Take</th>
                <th>Grade</th>
            </tr>

            <tbody></tbody>
        </table>`;
    }
}

function storeTablesOnObject() {
    for (let i = 1; i < 9; i++) {
        tables[`${i}`] = document.querySelector(`.js-table-${i}`)
    }
}


function populateTables(classInfos) {
    classInfos.forEach(classInfo => {
        const tableNumber = (Number(classInfo.year) - 1) * 2 + ((classInfo.semester === 'Fall') ? 1:2);
        let willCheckboxBeShown = false;
        const isClassTaken = takenClasses.some(item => item.class_id === classInfo.code)
        let gradeBackgroundColor = "";

        if (classInfo.semester === semester){
            if (!classInfo.grade) { // class haven't taken
                willCheckboxBeShown = true;
            }
            else if (classInfo.grade === 'FF'){
                willCheckboxBeShown = true
            }
        }

        if (isClassTaken) {
            gradeBackgroundColor = 'rgba(24,24,124,0.85);'
        }
        else {
            gradeBackgroundColor = getColorByGrade(classInfo.grade)
        }

        tables[`${tableNumber}`].innerHTML += `            <tr>
                <td class="code-of-class js-id">${classInfo.code}</td>
                <td class="name-of-class">${classInfo.name}</td>
                <td class="instructor-of-class">${classInfo.first_name + " " + classInfo.last_name}</td>
                <td class="acts-of-class js-ects">${classInfo.ects}.0</td>
                <td class="checkbox-of-class">
                <input class="table-checkbox js-checkbox" style="${(willCheckboxBeShown) ? '':'display: none;'}" type="checkbox"
                ${(isClassTaken) ? 'checked': ''}></td>
                <td class="grade-of-class js-grade" style="background-color: ${gradeBackgroundColor};">
                ${(classInfo.grade) ? classInfo.grade:""}</td>
            </tr>`
    });
}


function setCheckboxEventListeners() {

    const tablesContainer = document.querySelector('.js-table-container')
    tablesContainer.addEventListener('click', function(event) {
        const btn = event.target.closest('.js-checkbox'); 
        if (!btn) return;
        console.log(totalEcts)
        const row = btn.closest('tr');
        const classId = Number(row.querySelector('.js-id').textContent);
        const classEcts = Number(row.querySelector('.js-ects').textContent);
        const gradeCell = row.querySelector('.js-grade');
        const selectedBgColor = 'rgba(24,24,124,0.85)';
        if (btn.checked) {
            console.log(totalEcts, classEcts)
            if (totalEcts + classEcts <= maxEcts){
                btn.checked = true;
                takenClasses.push({
                    class_id : classId,
                    ects: classEcts
                });
                gradeCell.style.backgroundColor = selectedBgColor;
                takeClass(classId);
            }
            else {
                btn.checked = false
            }
            
        }
        else {
            const clr = '';
            gradeCell.style.backgroundColor = clr;
            const index = takenClasses.indexOf({
                class_id : classId,
                ects: classEcts
            });
            takenClasses.splice(index, 1)
            dropClass(classId)
        }
        fillCreditReport()
    });
}

function takeClass(classId) {
    fetch('/api/students/take-class', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'  // Set the content type
        },
        body: JSON.stringify({
            classId: classId,
            studentNum: num,
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network Error: ', response.status)
        }
        console.log('class successfully taken');
    })
    .catch(error => {
        console.error('Error occured: ', error)
    })
}

function dropClass(classId) {
    fetch('/api/students/drop-class', {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'  // Set the content type
        },
        body: JSON.stringify({
            classId: classId,
            studentNum: num,
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network Error: ', response.status)
        }
        console.log('class successfully dropped');
    })
    .catch(error => {
        console.error('Error occured: ', error)
    })
}

function getColorByGrade(grade) {
    let gradeBackgroundColor;
    if (!grade) {
        gradeBackgroundColor = ''
    }
    else if (grade.trim() === 'FF') {
        gradeBackgroundColor = 'rgba(124,24,24,0.85)'
    }
    else {
        gradeBackgroundColor = 'rgba(24,124,24,0.85)'
    }
    return gradeBackgroundColor
}