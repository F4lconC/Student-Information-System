let num = null;

export function loadPageStudentInfos(studentNum) {

    num = studentNum;
    
    getStudentData().then(student => {
        writeNameToWelcomeText(student.first_name);
        writeAllPersonalInformations(student)
    })
    
}


function getStudentData() {

    const url = `/api/students/get-one/${num}`;
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network Error: ', response.status);
            }
            return response.json();
        })
        .then(studentData => {
            return studentData[0];
        })
        .catch(error => {
            console.error('Error: ', error);
        })

}

function writeNameToWelcomeText(name) {
    const welcomeText = document.querySelector('.js-welcome-text');
    welcomeText.innerHTML += name
}

function writeAllPersonalInformations(student) {
    const personalInfoContainer = document.querySelector('.js-personal-info-container');
    personalInfoContainer.innerHTML = '';

    personalInfoContainer.innerHTML = `
        <div class="one-info-container">
            <p class="info-description-text">
                Student Number:
            </p>
            <p class="info-text js-num">${student.student_num}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                First Name:
            </p>
            <p class="info-text js-num">${student.first_name}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                Last Name:
            </p>
            <p class="info-text js-num">${student.last_name}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                Sex:
            </p>
            <p class="info-text js-num">${(student.sex === 'M') ? 'Male':'Female'}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                Enroll Date:
            </p>
            <p class="info-text js-num">${student.enroll_date.split('T')[0]}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                Major:
            </p>
            <p class="info-text js-num">${student.major}</p>
        </div>
        <div class="one-info-container">
            <p class="info-description-text">
                E-mail:
            </p>
            <p class="info-text js-num">${student.email}</p>
        </div>`
}