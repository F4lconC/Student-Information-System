let num = null


export function loadTeacherClassSchedules(id) {

    num = id

    getClassSchedules()
        .then(schedules => {
            schedules.forEach(classTime => {
                const tableBody = getTableBodyForDay(classTime.day);
                console.log(tableBody)
                loadScheduleToTable(tableBody, classTime)
                
            })
            fillEmptyTablesWithTextNoClasses()
        })
    
    ;

    
}

function getClassSchedules() {

    const url = `/api/teachers/class-schedules/${num}`;

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network error: ', response.status);
            }
            return response.json();
        })
        .then(data => {
            return data;
        })
        .catch(error => {
            console.log('Error: ', error);
        });
}

function getTableBodyForDay(day) {
    const mondayTableBody = document.querySelector('.js-monday-table-body');
    const tuesdayTableBody = document.querySelector('.js-tuesday-table-body');
    const wednesdayTableBody = document.querySelector('.js-wednesday-table-body');
    const thursdayTableBody = document.querySelector('.js-thursday-table-body');
    const fridayTableBody = document.querySelector('.js-friday-table-body');
    console.log(day)
    switch (day) {
        case 'Monday':
            return mondayTableBody;
        case 'Tuesday':
            return tuesdayTableBody;
        case 'Wednesday':
            return wednesdayTableBody;
        case 'Thursday':
            return thursdayTableBody;
        case 'Friday':
            return fridayTableBody;
        default:
    }
}

function loadScheduleToTable(tableBody, classTime) {
    tableBody.innerHTML += `<tr class="lecture-row">
                    <td class="lecture-name">${classTime.class_name}</td>
                    <td class="lecture-time">${classTime.starting_time}-${classTime.ending_time}</td>
                    <td class="lecture-classroom">${classTime.classroom}</td>
                </tr>`
}

function fillEmptyTablesWithTextNoClasses() {

    const mondayTableBody = document.querySelector('.js-monday-table-body');
    const tuesdayTableBody = document.querySelector('.js-tuesday-table-body');
    const wednesdayTableBody = document.querySelector('.js-wednesday-table-body');
    const thursdayTableBody = document.querySelector('.js-thursday-table-body');
    const fridayTableBody = document.querySelector('.js-friday-table-body');
    
    if (mondayTableBody.innerHTML === ""){
        console.log(1242142142143)
        mondayTableBody.innerHTML = '<tr class="lecture-row" colspan="3" style="font-size: 15pt"><td>No classes on Monday</td></tr>'
    }
    if (tuesdayTableBody.innerHTML === ""){
        tuesdayTableBody.innerHTML = '<tr class="lecture-row" colspan="3" style="font-size: 15pt"><td>No classes on Tuesday</td></tr>'
    }
    if (wednesdayTableBody.innerHTML === ""){
        wednesdayTableBody.innerHTML ='<tr class="lecture-row" colspan="3" style="font-size: 15pt"><td>No classes on Wednesday</td></tr>'
    }
    if (thursdayTableBody.innerHTML === ""){
        thursdayTableBody.innerHTML = '<tr class="lecture-row" colspan="3" style="font-size: 15pt"><td>No classes on Thursday</td></tr>'
    }
    if (fridayTableBody.innerHTML === ""){
        fridayTableBody.innerHTML = '<tr class="lecture-row" colspan="3" style="font-size: 15pt"><td>No classes on Friday</td></tr>'
    }
}