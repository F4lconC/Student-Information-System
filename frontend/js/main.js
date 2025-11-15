import {loadAdminPage} from "./admin-pages/admin-pages.js";
import { loadTakeClassPage} from "./student-pages/take-class.js";
import { loadStudentExamNotesPage } from "./student-pages/exam-notes.js";
import { loadPageStudentInfos } from "./student-pages/home-page.js";
import { loadStudentClassSchedules } from "./student-pages/class-schedules.js";
import { loadTeacherClassSchedules } from "./teacher-pages/class-schedules-teacher.js";
import { loadEnterExamNotePage } from "./teacher-pages/enter-exam-note.js";
import { loadPickExamClassPage } from "./teacher-pages/pick-exam-class.js";


let userType = null;
let userId = null;


function loadNavAndSideBar() {

fetch('../components/nav-bar.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-nav-bar').innerHTML = data;
    })
    .catch(error => console.error('Error loading navbar:', error));

fetch('../components/sidebar.html')
    .then(response => response.text())
    .then(data => {

        let buttonNames;
        let buttonIds;
        switch (userType){
            case 'student':
                buttonNames = ['Class Schedules', 'Exam Notes', 'Home', 'Take Class']
                buttonIds = ['js-schedules', 'js-exams', 'js-home', 'js-take']
                break;
            case 'teacher':
                buttonNames = ['Class Schedules', 'Enter Exam Notes']
                buttonIds = ['js-schedules', 'js-exams']
                break;
            case 'admin':
                buttonNames = ['Class Management', 'Student Management', 'Teacher Managenent']
                buttonIds = ['js-class', 'js-student', 'js-teacher']
                break;
        }

        const sidebar = document.getElementById('js-sidebar')
        sidebar.innerHTML = data;
        const container = sidebar.querySelector('.sidebar-container');
        for (let i = 0; i < buttonIds.length; i++) {
            container.innerHTML += `        
            <button class="sidebar-items ${buttonIds[i]}">
            ${buttonNames[i]}
            </button>`
        }

        if (userType === 'student') {
            const schedulesButton = container.querySelector('.' + buttonIds[0])
            const examButton = container.querySelector('.' + buttonIds[1])
            const home = container.querySelector('.' + buttonIds[2])
            const take = container.querySelector('.' + buttonIds[3])
            schedulesButton.addEventListener('click', function(event) {
                loadStudentClassSchedulesPage(userId)
            });
            examButton.addEventListener('click', function(event) {
                loadExamNotesPages(userId)
            })
            home.addEventListener('click', function(event) {
                loadStudentHomePage(userId)
            })
            take.addEventListener('click', function(event) {
                laodStudentTakeClassPage(userId)
            })
        }
        else if (userType === 'teacher') {
            const schedulesButton = container.querySelector('.' + buttonIds[0])
            const examButton = container.querySelector('.' + buttonIds[1])

            schedulesButton.addEventListener('click', function(event) {
                loadTeacherClassSchedulesToPage(userId)
            });
            examButton.addEventListener('click', function(event) {
                loadTeacherClassExamsToPage(userId)
            })

        }
        else if (userType === 'admin') {
            const classBtn = container.querySelector('.' + buttonIds[0])
            const student = container.querySelector('.' + buttonIds[1])
            const teacher = container.querySelector('.' + buttonIds[2])

            classBtn.addEventListener('click', function(event) {
                loadAdminPage('class')
            });
            student.addEventListener('click', function(event) {
                loadAdminPage('student')
            });
            teacher.addEventListener('click', function(event) {
                loadAdminPage('teacher')
            });

        }
    })
    .then(a => {
        const logOutbutton = document.querySelector('.js-log-out-button')
        logOutbutton.addEventListener('click', function(event) {
            userType = null;
            userId = null;
            document.getElementById('js-nav-bar').innerHTML = ''
            document.getElementById('js-sidebar').innerHTML = ''
            loadLoginPage()
        })
    })
    .catch(error => console.error('Error loading navbar:', error));

}

function laodStudentTakeClassPage(studentNum) {
    fetch('../components/student-pages/take-class-content.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadTakeClassPage(studentNum)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadExamNotesPages(studentNum) {
    fetch('../components/student-pages/exam-notes.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadStudentExamNotesPage(studentNum)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadStudentHomePage(studentNum){
    fetch('../components/student-pages/home-content.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadPageStudentInfos(studentNum)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadStudentClassSchedulesPage(studentNum){
    fetch('../components/student-pages/class-schedules-content.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadStudentClassSchedules(studentNum)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadAdminPages(){
    fetch('../components/admin-pages/admin-page.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadAdminPage()
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadTeacherClassSchedulesToPage(id) {
    fetch('../components/teacher-pages/class-schedules-teacher.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadTeacherClassSchedules(id)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadTeacherEnterExamNotesToPage(classId, type) {
    fetch('../components/teacher-pages/enter-exam-note.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadEnterExamNotePage(classId, type)
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}


function loadTeacherClassExamsToPage(id) {
    fetch('../components/teacher-pages/pick-exam-class.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;
    })
    .then(a => {
        loadPickExamClassPage(id)
        const tableBody = document.querySelector('.js-table-body');
        tableBody.addEventListener('click', function(event) {
            const btn = event.target.closest('.js-enter-note-button');
            if (!btn) return;
            const row = btn.closest('tr');
            const examType = row.querySelector('.js-exam-type').innerHTML;
            const classId = document.querySelector('.js-selected').getAttribute('data-value');
            loadTeacherEnterExamNotesToPage(Number(classId), examType);
        })
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function loadLoginPage() {
    fetch('../pages/log-in.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('js-page-container').innerHTML = data;

        const loginButton = document.querySelector('.js-log-in-button')
        loginButton.addEventListener('click', function(event) {
            const idInput = document.querySelector('.js-id');
            const passwordInput = document.querySelector('.js-password');
            const id = idInput.value;
            const password = passwordInput.value;

            if (id.length > 8 && Number(id.slice(-3)) < 350) {
                
                fetch('/api/students/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ id, password })
                })
                .then(async response => {
                    const exists = await response.json()
                    if (!exists.exists) {
                        showError()
                        return
                    }
                    userType = 'student';
                    userId = id;
                    loadStudentHomePage(id)
                    loadNavAndSideBar()
                })

                .catch(error => {
                    console.error('Error:', error);
                });

            } 
            else if (id.length > 8 && Number(id.slice(-3)) >= 350) {

                fetch('/api/teachers/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ id, password })
                })
                .then(async response => {
                    const exists = await response.json()
                    if (!exists.exists) {
                        showError()
                        return
                    }
                    userType = 'teacher';
                    userId = id;
                    loadTeacherClassSchedulesToPage(id);
                    loadNavAndSideBar()
                })

                .catch(error => {
                    console.error('Error:', error);
                });

            } 
            else if (id === '101010' && password === 'sauron1') {
                userType = 'admin'
                loadAdminPages()
                loadNavAndSideBar()
            }
            else {
                showError()
            }
            function showError() {
                alert('wrong id or password');
                idInput.value = '';
                passwordInput.value = '';
            }
        }
        )
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}



function pageLoader(){

    if (!userType) {
        loadLoginPage()
    }
}
pageLoader()

