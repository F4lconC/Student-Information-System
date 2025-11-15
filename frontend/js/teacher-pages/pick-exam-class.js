let teacherId;
let isRotated = false
let totalMagnitude = 0;

export function loadPickExamClassPage(id) {

    teacherId = id

    loadSelectOptions();
    customDropBox();
    setButtonEventListeners();
    
}

function getClassListById() {

    return fetch(`/api/teachers/class-list/${teacherId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network Error: ', response.status)
            }
            return response.json()
        })
        .catch(error => {
            console.error('Error occured: ', error)
        })

}


function loadSelectOptions() {
    getClassListById()
        .then(options => {
            console.log(options);

        const selected = document.querySelector('.js-selected');
        selected.textContent = (options[0]) ? options[0].class_name: 'No Classes';
        selected.setAttribute('data-value', options[0].class_id);
        populateTable()

        // load the options
        const optionDivs = document.querySelector('.js-options');
        if (optionDivs){
            optionDivs.innerHTML = ""
            options.forEach(option => {
                optionDivs.innerHTML += `<div class="option js-option" data-value="${option.class_id}">${option.class_name}</div>`
            });
            }
        else {
            console.error('Element with class "js-options" not found.')
            }   
        }) 
    }

function customDropBox() {
    const selectItem = document.querySelector('.js-select')
    const selected = document.querySelector('.js-selected');
    const downIcon = document.querySelector('.js-down-icon');
    const optionsDiv = document.querySelector('.js-options');
    optionsDiv.style.display = 'none';

    selectItem.addEventListener('click', ()=> {
        optionsDiv.style.display = (optionsDiv.style.display === 'none') ? 'inline': 'none';
        downIcon.style.transform = (isRotated) ? 'rotate(0deg)': 'rotate(180deg)';
        isRotated = !isRotated
    })

    optionsDiv.addEventListener('click', function(event) {
        
        const option = event.target.closest('.option')
        selected.setAttribute('data-value', option.getAttribute('data-value'));
        selected.textContent = option.textContent;
        const optionsMenu = document.querySelector('.js-options');
        optionsMenu.style.display = 'inline'
        downIcon.style.transform = 'rotate(0deg)';
        refreshTableWithNewClass();
    })

}

function refreshTableWithNewClass() {
    populateTable()
}

function getExamList() {

    const selectedItem = document.querySelector('.js-selected')
    const classId = selectedItem.getAttribute('data-value')

    return fetch(`/api/classes/get-exams/${classId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network Error: ', response.status);
            }
            return response.json();
        })
        .catch(error => {
            console.error('Error occured: ', error)
        })
}

function populateTable() {
    const table = document.querySelector('.js-exams-table');
    const tableBody = table.querySelector('tbody');
    tableBody.innerHTML = ''
    getExamList()
        .then(examList => {
            examList.forEach(exam => {
                tableBody.innerHTML += `<tr>
                    <td class="exam-type js-exam-type">${exam.exam_type}</td>
                    <td class="exam-magnitude">${exam.magnitude}</td>
                    <td class="avg-note">${exam.avg_note}.0</td>
                    <td class="student-count">${exam.student_count}</td>
                    <td class="btn">
                        <button class="enter-note-button js-enter-note-button">
                            Enter Exam Note
                        </button>
                    </td>
                </tr>`

            });
        })

}

function setButtonEventListeners() {
    setCreateExamButtonClickListener();
    setEnterNoteButtonclickListener();
    setNewExamButtonClickListener();
    setclickListenerButtonGrade()
}

function setEnterNoteButtonclickListener() {
    const tableBody = document.querySelector('.js-exams-table tbody'); 
    tableBody.addEventListener('click', function(event) {
    const btn = event.target.closest('.js-enter-note-button');
    
    if (btn) {
        const rowOfBtn = btn.closest('tr');
        const examTypeCell = rowOfBtn.querySelector('.js-exam-type');
        const examType = examTypeCell.textContent;
        const selected = document.querySelector('.js-selected');
        
        const data = {
            classId: selected.textContent,
            examType: examType,
        };

    }

    });
}

function goEnterNotesPage() {
    // dont know how, yet
}

function setNewExamButtonClickListener() {
    const newExamButton = document.querySelector('.js-new-exam-button');
    const tableBody = document.querySelector('.js-exams-table tbody');

    newExamButton.addEventListener('click', function(event) {
        const examNoteCell = document.querySelector('.js-exam-type');
        if (!examNoteCell) { // If there are no exam type cell that means the are no exams for the class
            tableBody.innerHTML = '';
        }     
        tableBody.innerHTML += `<tr>
                    <td class="exam-type" style="padding: 0;"><input type="text" class="js-type" value=""></td>
                    <td class="exam-magnitude" style="padding: 0;"><input type="text" class="js-magnitude" value=""></td>
                    <td class="avg-note">0.0</td>
                    <td class="student-count"></td>
                    <td class="btn">
                        <button class="create-exam-button js-create-exam-button enter-note-button">
                            Create Exam
                        </button>
                        <button class="enter-note-button js-enter-note-button" style="display:none">
                            Enter Exam Note
                        </button>
                    </td>
                </tr>`
    })
}

function setCreateExamButtonClickListener() {
    const tableBody = document.querySelector('.js-exams-table tbody'); 
    tableBody.addEventListener('click', function(event) {
    const btn = event.target.closest('.js-create-exam-button');
    const enterNoteButton = btn.closest('.js-enter-note-button')
    if (btn) {
        const rowOfBtn = btn.closest('tr');
        
        const examType = rowOfBtn.querySelector('.js-type');
        const selected = document.querySelector('.js-selected');
        const magnitudeInput = rowOfBtn.querySelector('.js-magnitude');
        
        const data = {
            classId: selected.getAttribute('data-value'),
            examType: examType.value,
            magnitude: magnitudeInput.value
        };
        console.log(data)
        createExam(data)
        btn.style.display = 'none';
        enterNoteButton.style.display = 'inline'
    }

    });
}

function createExam(data) {

    fetch('/api/classes/create-exam', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'  // Set the content type
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network Error: ', response.status)
        }
        console.log('exam successfully created');
    })
    .catch(error => {
        console.error('Error occured: ', error)
    })
}

function setclickListenerButtonGrade() {

    const gradeButton = document.querySelector('.js-grade-button');
    console.log(totalMagnitude)
    
    gradeButton.addEventListener('click', function(event) {

        const selectedClassId = document.querySelector('.js-selected').getAttribute('data-value');

        fetch('/api/students/grade', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'  // Set the content type
            },
            body: JSON.stringify({id: selectedClassId})
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network Error: ', response.status)
            }
            console.log('grades successfuly given');
        })
        .catch(error => {
            console.error('Error occured: ', error)
        })
    })


} 