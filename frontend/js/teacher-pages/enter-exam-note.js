let classId;
let examType;
let firstOpen = true;

export function loadEnterExamNotePage(id, type) {
    classId = id;
    examType = type;
    console.log(classId, examType)
    populateTable()
    if (firstOpen) {
        setSubmitButtonClickListener()
    }
}

function populateTable() {

    const tableBody = document.querySelector('.js-exams-table tbody')
    
    tableBody.innerHTML = ''
    getExams()
        .then(examList => {
            examList.forEach(exam => {
                tableBody.innerHTML += 
                    `<tr>
                    <td class="class-name">${exam.class_name}</td>
                    <td class="exam-type js-exam-type">${exam.exam_type}</td>
                    <td class="js-student-num">${exam.student_num}</td>
                    <td>${exam.student_first_name} ${exam.student_last_name}</td>
                    <td class="note-input-cell js-note-input-cell">
                        <input type="text" class="note-input js-note-input" 
                        value="${exam.student_exam_note}">
                    </td>
                </tr>`
                
            });
            
        })
}

function getExams() {

    return fetch(`/api/classes/${classId}/exam/${examType}/notes`)
        .then(response => {
            if(!response.ok) {
                throw new Error('Network error', response.status)
            }
            return response.json()
        })
        .catch(error => {
            console.error('Error occured: ', error)
        })

}

function setSubmitButtonClickListener() {

        const submitButton = document.querySelector('.js-submit-button');

        submitButton.addEventListener('click', function(event) {
            const tableBody = document.querySelector('.js-exams-table tbody')
            console.log(tableBody)
            const rows = tableBody.querySelectorAll('tr');
            console.log(rows)
            const dataArray = [];

            rows.forEach(row => {
                const studendNum = row.querySelector('.js-student-num');
                const examNote = row.querySelector('.js-note-input');

                const data = {
                    classId: classId,
                    examType: examType,
                    studentNum: studendNum.textContent,
                    examNote: examNote.value
                };
                console.log(data)
                dataArray.push(data);
        })

        submitNotes(dataArray);
        })
}

function submitNotes(dataArray) {

    const notes = {
        dataArray: dataArray
    }
    console.log(dataArray)
    fetch('/api/classes/submit-notes', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'  // Set the content type
        },
        body: JSON.stringify(notes)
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