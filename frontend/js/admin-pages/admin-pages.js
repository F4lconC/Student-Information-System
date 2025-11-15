import { capitalizeFirstLetter } from "../utils/strOperations.js";


// gloabal variables
let filterBy = 'no Filter';
let filterRow = 'no Filter';
let isRotated = false;
let editedItemId = null;
let page;
let firstOpening = true;
let pageNumber = 1;


export function loadAdminPage(userType) {

    page = (userType) ? userType: 'student'
    pageNumber = 1


    loadPageName();
    let options;
    let tableHeaders;

    switch (page) {
        case 'student':
            options = studentOptions();
            tableHeaders = getStudentTableHaders();
            break;
        case 'teacher': 
            options = teacherOptions();
            tableHeaders = getTeacherTableHeaders();
            break;
        case 'class':
            options = classOptions();
            tableHeaders =  getClassTableHeaders()
    }
    console.log(options)
    loadSelectOptions(options)
    loadTableHeaders(tableHeaders)
    customDropBox()
    loadTableBody()
    if (firstOpening){
        setEventListeners()
        setPagination()
        firstOpening = false;
    }
    
}

function loadPageName() {
    const pageName = document.querySelector('.js-page-name');
    if (pageName) {
        pageName.textContent = `${capitalizeFirstLetter(page)} Management`;
    } else {
        console.error('Element with class "js-page-name" not found.');
    }
}

function studentOptions() {
    const options = {
        'id': 'Id',
        'first_name': 'Name',
        'sex': 'Sex',
        'studying_year': 'Year',
        'major': 'Major'
    };
    return options
}

function teacherOptions() {
    const options = {
        'id': 'Id',
        'first_name': 'Name',
        'sex': 'Sex',
        'major': 'Major'
    };
    return options
}

function classOptions() {
    const options = {
        'id': 'Id',
        'teacher': 'Teacher',
        'name': 'Name',
        'major': 'Major',
        'ects': 'ECTS'
    };
    return options
}

function loadSelectOptions(options) {

    // make id selected
    const selected = document.querySelector('.js-selected');
    selected.innerHTML = 'Id';
    selected.setAttribute('data-value', 'id')

    // load the options
    const optionDivs = document.querySelector('.js-options');
    if (optionDivs){
        optionDivs.innerHTML = ""
        for (let optionDataValue in options){
            optionDivs.innerHTML += `<div class="option js-option" data-value="${optionDataValue}">${options[optionDataValue    ]}</div>`

        }

        }
    else {
        console.error('Element with class "js-options" not found.')
        }   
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
        optionsDiv.style.display = 'none';
        downIcon.style.transform = 'rotate(0deg)';
    })

}

function getStudentTableHaders() {
    const tableHeaders = ['Number', 'Name', 'Last Name', 'Sex', 'Year', 'Major', 'Enroll Date'];
    return tableHeaders;
}

function getTeacherTableHeaders() {
    const tableHeaders = ['Id', 'Name', 'Last Name', 'Sex', 'Major', 'E-mail'];
    return tableHeaders;
}

function getClassTableHeaders() {
    const tableHeaders = ['Id', 'Name', 'Teacher', 'Semester', 'Compulsory', 'ECTS', 'Year']
    return tableHeaders;
}

function loadTableHeaders(tableHeaders) {
    const headerRow = document.querySelector('.js-header tr');
    headerRow.innerHTML = ""
    tableHeaders.forEach(header => {
        headerRow.innerHTML += `<th>${header}</th>`
    })

    headerRow.innerHTML += `
    <th>Edit</th>
    <th>Delete</th>
</tr>`
}

function loadTableBody() {

    const perPage = 20;
    let url;
    if (page === 'student'){
        url = new URL(`/api/students/all?pageNum=${pageNumber}`, window.location.origin);
    }
    else if (page === 'teacher'){
        url = new URL(`/api/teachers/all?pageNum=${pageNumber}`, window.location.origin);
    }
    else if (page === 'class'){
        url = new URL(`/api/classes/all?pageNum=${pageNumber}`, window.location.origin);
    }
    console.log(url)
    console.log(filterRow)
    console.log(filterBy)
    url.searchParams.append('filtered_row', filterRow);
    url.searchParams.append('filter_by', filterBy);
    

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json()
        })
        .then(responseList => {
            switch (page) {
                case 'student':
                    loadStudentListToTable(responseList);
                    break;
                case 'teacher':
                    loadTeacherListToTable(responseList);
                    break;
                case 'class':
                    loadClassListToTable(responseList)
            }
        })
        .catch(error => {
            console.error('An error occured: ', error)
        })
    
}

function loadStudentListToTable(studentList) {

    const tableBody = document.querySelector('.js-table-body');
    tableBody.innerHTML = ''

    studentList.forEach(student => {
        tableBody.innerHTML += oneStudentRow(student)
    })
}

function oneStudentRow(student) {
    return `
        <tr>
            <td><input class="num js-id" type="text" name="id" value="${student.num !== undefined ? student.num : '000000000'}" disabled></td>
            <td><input class="name js-name" type="text" name="first_name" value="${student.name !== undefined ? student.name : ''}" disabled></td>
            <td><input type="text" class="js-last-name" name="last_name" value="${student.last_name !== undefined ? student.last_name : ''}" disabled></td>
            <td><input type="text" class="sex js-sex" name="sex" value="${student.sex !== undefined ? student.sex : ''}" disabled></td>
            <td><input type="text" class="studying_year js-year" name="studying_year" value="${student.studying_year !== undefined ? student.studying_year : ''}" disabled></td>
            <td><input type="text" class="major js-major" name="major" value="${student.major !== undefined ? student.major : ''}" disabled></td>
            <td><input type="text" class="enroll_date js-enroll-date" name="enroll_date" value="${student.enroll_date !== undefined ? student.enroll_date.split('T')[0] : ''}" disabled></td>
            <td>
                <button class="button-edit js-button-edit"><img src="../../images/icons/edit-icon.svg" alt="edit"></button>
                <button class="button-ok js-button-ok" style="display:none;"><img src="../../images/icons/ok-icon.svg" alt="ok"></button>
            </td>
            <td><button class="button-delete js-button-delete"><img src="../../images/icons/delete-icon.svg" alt="delete"></button></td>
        </tr>`;
}

function loadTeacherListToTable(teacherList) {

    const tableBody = document.querySelector('.js-table-body');
    tableBody.innerHTML = '';


    teacherList.forEach(teacher => {

        const row = oneTeacherRow(teacher)

        // Append the new row to the table body
        tableBody.innerHTML += row;
    });
}

function oneTeacherRow(teacher) {
    return `
        <tr>
        <td><input class="num js-id" type="text" name="id" value="${teacher.id !== undefined ? teacher.id : '000000000'}" disabled></td>
        <td><input class="name js-name" type="text" name="first_name" value="${teacher.first_name !== undefined ? teacher.first_name : ''}" disabled></td>
        <td><input type="text" class="js-last-name" name="last_name" value="${teacher.last_name !== undefined ? teacher.last_name : ''}" disabled></td>
        <td><input type="text" class="sex js-sex" name="sex" value="${teacher.sex !== undefined ? teacher.sex : ''}" disabled></td>
        <td><input type="text" class="major js-major" name="major" value="${teacher.major !== undefined ? teacher.major : ''}" disabled></td>
        <td><input type="text" class="email js-email" name="email" value="${teacher.email !== undefined ? teacher.email : ''}" disabled></td>
        <td>
            <button class="button-edit js-button-edit"><img src="../../images/icons/edit-icon.svg" alt="edit"></button>
            <button class="button-ok js-button-ok" style="display:none;"><img src="../../images/icons/ok-icon.svg" alt="ok"></button>
        </td>
        <td><button class="button-delete js-button-delete"><img src="../../images/icons/delete-icon.svg" alt="delete"></button></td>
    </tr>`;
}



function loadClassListToTable(classList) {
    
    const tableBody = document.querySelector('.js-table-body');
    tableBody.innerHTML = ''

    classList.forEach(classItem => {
        const row = oneClassRow(classItem)

        // Append the new row to the table body
        tableBody.innerHTML += row;
    });
}

function oneClassRow(classItem) {
    return `
        <tr>
            <td><input type="text" class="js-id" name="id" value="${classItem.id !== undefined ? classItem.id : '000000000'}" disabled></td>
            <td><input type="text" class="js-name" name="name" value="${classItem.name !== undefined ? classItem.name : ''}" disabled></td>
            <td><input type="text" class="js-teacher" name="teacher" value="${classItem.teacher_name !== undefined ? classItem.teacher_name + ' ' + classItem.teacher_last_name : ''}" disabled></td>
            <td style="flex: 0; width: 20px"><input type="text" class="js-semester" name="semester" value="${classItem.semester !== undefined ? classItem.semester : ''}" disabled></td>
            <td><input type="text" class="js-compulsory" name="compulsory" value="${classItem.compulsory !== undefined ? classItem.compulsory : ''}" disabled></td>
            <td><input type="number" class="js-ects" name="ects" value="${classItem.ects !== undefined ? classItem.ects : ''}" disabled></td>
            <td><input type="number" class="js-ects" name="year" value="${classItem.class_studying_year !== undefined ? classItem.class_studying_year : ''}" disabled></td>
            <td>
                <button class="button-edit js-button-edit"><img src="../../images/icons/edit-icon.svg" alt="edit"></button>
                <button class="button-ok js-button-ok" style="display:none;"><img src="../../images/icons/ok-icon.svg" alt="ok"></button>
            </td>
            <td><button class="button-delete js-button-delete"><img src="../../images/icons/delete-icon.svg" alt="delete"></button></td>
        </tr>`;
}

function setEventListeners() {

    setDeleteBtnClickListener();
    setEditBtnClickListener();
    setOkBtnClickListener();
    setSearchBtnClickListener();
    setNewButtonClickListener()
}


function setDeleteBtnClickListener() {

    const tableBody = document.querySelector('table tbody'); 

    tableBody.addEventListener('click', function(event) {
        const btn = event.target.closest('.js-button-delete'); 
        if (btn) {
            const rowOfBtn = btn.closest('tr');
            const idInput = rowOfBtn.querySelector('.js-id');
            const id = idInput.value;
            let url;
            switch (page) {
                case 'student':
                    url = `/api/students/${id}`
                    break;
                case 'teacher':
                    url = `/api/teachers/${id}`
                    break;
                case 'class':
                    url = `/api/classes/${id}`
                    break;
            }
            
            fetch(url, {
                method: 'DELETE'
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok: ' + response.statusText);
                }
                
            })
            .catch(error => {
                console.error('Error: ', error);
            });
            rowOfBtn.remove();
        }
    });
}

function setEditBtnClickListener() {

    const tableBody = document.querySelector('table tbody'); 
    tableBody.addEventListener('click', function(event) {
    const btn = event.target.closest('.js-button-edit');

        if (btn) {

            const rowOfBtn = btn.closest('tr');
            const rowInputElements = rowOfBtn.querySelectorAll('input');
            rowInputElements.forEach(element => {
                element.disabled = false;
            });
            
            // store id in a global variable
            const idInput = rowOfBtn.querySelector('.js-id');
            editedItemId =  idInput.value;

            // hide edit button and show ok button
            
            const okBtn = rowOfBtn.querySelector('.js-button-ok');
            okBtn.style.display = 'inline';
            btn.style.display = 'none';
    }
    });
    

}

function setOkBtnClickListener() {

    const tableBody = document.querySelector('table tbody'); 
    tableBody.addEventListener('click', function(event) {
    const btn = event.target.closest('.js-button-ok');
    
    if (btn) {
        const rowOfBtn = btn.closest('tr');
        const rowInputElements = rowOfBtn.querySelectorAll('input');
        
        const data = {
            pastId: editedItemId,
        };
        

        // get the data and disable inputs
        rowInputElements.forEach(element => {
            data[element.name] = element.value;
            element.disabled = true;
        })
        if (data.pastId !== '000000000')
            updateRowItem(data);
        else
            createItem(data)

        // hide ok button and show edit button
        const editBtn = btn.closest('tr').querySelector('.js-button-edit');
        editBtn.style.display = 'inline';
        btn.style.display = 'none';
    }

    });
}

function updateRowItem(data) {
    
    let url;
    switch (page){
        case 'student':
            url = "/api/students/update";
            break;
        case 'teacher':
            url = '/api/teachers/update';
            break;
        case 'class':
            url = '/api/classes/update';
            break;
    }
    fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json' // Indicate that the body content is JSON
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);        
        }
        return response.json();
    })
    .catch(error => {
        console.error('Error updating data', error.message)
    })
}

function createItem(data) {
        
    let url;
    switch (page){
        case 'student':
            url = "/api/students";
            break;
        case 'teacher':
            url = '/api/teachers';
            break;
        case 'class':
            url = '/api/classes';
            break;
    }
    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' // Indicate that the body content is JSON
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);        
        }
        return response.json();
    })
    .catch(error => {
        console.error('Error updating data', error.message)
    })
}


function setSearchBtnClickListener() {
    const searchBtn = document.querySelector('.js-search-button');
    searchBtn.addEventListener('click', () => {
        filterAndLoadAnswer();
        console.log(12312312312312312)
    })
}

function filterAndLoadAnswer() {
    const selectedElement = document.querySelector('.js-selected');
    filterRow = selectedElement.getAttribute('data-value');
    const searchInput = document.querySelector(".js-search-input");
    filterBy = searchInput.value;
    
    if (filterBy === '') {
        filterRow = 'no filter';
    }
    console.log(filterBy, 'asdfasf', filterRow)
    loadTableBody()

}

function setNewButtonClickListener() {

    const tableBody = document.querySelector('.js-table-body');
    const newButton = document.querySelector('.js-new-button');

    newButton.addEventListener('click', function(event) {
        let row;
    
        if (page === 'student') {
            row = oneStudentRow({});
        }
        else if (page === 'teacher'){
            row = oneTeacherRow({})
        }
        else {
            row =oneClassRow({})
        }
        
        tableBody.innerHTML = row + tableBody.innerHTML;

        const editButton = tableBody.querySelector('.js-button-edit')
        editButton.click()
    })
    
}


function setPagination() {
    const buttonPreviousPage = document.querySelector('.js-prev-page-button');
    const buttonNextPage = document.querySelector('.js-next-page-button');
    const pageNumInput = document.querySelector('.js-page-num-input');
    console.log(buttonPreviousPage)
    pageNumInput.value = pageNumber;

    buttonPreviousPage.addEventListener('click', function(event) {
        if (pageNumber !== 1){
            pageNumber--;
            pageNumInput.value--
            loadTableBody()
        }
    })

    buttonNextPage.addEventListener('click', function(event) {
            pageNumber++;
            pageNumInput.value++
            loadTableBody()
    })
}
