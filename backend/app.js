const express = require('express');
const {connectAndGetTakeClassInfo,
    connectAndGetExamNotes,
    connectAndGetStudentInfos,
    connectAndGetStudentClassSchedules,
    connectAndGetAllStudentsByPageNumberAndFilter,
    connectAndGetAllClassesByPageNumberAndFilter,
    connectAndGetAllTeachersByPageNumberAndFilter,
    connectAndGetTeacherClassSchedules,
    connectAndEditStudent,
    connectAndEditClass,
    connectAndEditTeacher,
    connectAndDeleteStudent,
    connectAndDeleteTeacher,
    connectAndDeleteClass,
    connectAndGetTeacherClassList,
    connectAndGetExamsOfAClass,
    connectAndCreateExamByClassId,
    connectAndGetExamNotesOfStudents,
    connectAndUpdateStudentNotes,
    connectAndGetTakenClasses,
    takeClass,
    dropClass,
    connectAndCreateClass,
    connectAndCreateStudent,
    connectAndCreateTeacher,
    checkStudentExists,
    checkTeacherExists,
    giveGrades,
} = require('./db-connection/db-connection');
const app = express()
const path = require('path');
const { Console } = require('console');
const { triggerAsyncId } = require('async_hooks');

app.use(express.static(path.join(__dirname, '../frontend')));
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, '..\\frontend\\pages\\index.html'))
});

app.get('/api/classes/with-grade/:num', async (req, res) => {
    try {
        const studentNum = req.params.num
        console.log(studentNum)
        const majorId = Number(studentNum.slice(3, 6))
        console.log(majorId)
        const classInfo = await connectAndGetTakeClassInfo(majorId, studentNum); // Await the result
        console.log('1112111');
        console.log(classInfo)
        res.json(classInfo); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving car names: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving car names' });
    }
});

app.get('/api/students/taken-classes/:num', async (req, res) => {
    try {
        const studentNum = req.params.num

        const classInfo = await connectAndGetTakenClasses(studentNum); // Await the result
        console.log(classInfo)
        res.json(classInfo); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving car names: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving car names' });
    }
});

app.put('/api/students/take-class', async (req, res) => {
    try {
        const studentNum = req.body.studentNum;
        const classId = req.body.classId;
        await takeClass(classId, studentNum); // Await the result
    } catch (err) {
        console.error("Error taking classes: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving car names' });
    }
});

app.delete('/api/students/drop-class', async (req, res) => {
    try {
        const studentNum = req.body.studentNum;
        const classId = req.body.classId;
        await dropClass(classId, studentNum); // Await the result
    } catch (err) {
        console.error("Error taking classes: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving car names' });
    }
});

app.get('/api/students/exam-notes', async (req, res) => {
    try {
        const studentNum = (req.query.student_num)
        const academicYear = (req.query.taken_educational_year)
        const semester = (req.query.semester)

        const examNotes = await connectAndGetExamNotes(studentNum, academicYear, semester); // Await the result
        console.log(examNotes)
        res.json(examNotes); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving exam_notes: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving exam notes' });
    }
})

app.get('/api/students/get-one/:num', async (req, res) => {
    try {
        const studentNum = req.params.num

        const studentInfos = await connectAndGetStudentInfos(studentNum); // Await the result
        console.log(studentInfos)
        res.json(studentInfos); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/students/class-schedules/:num', async (req, res) => {
    try {
        const studentNum = req.params.num

        const studentInfos = await connectAndGetStudentClassSchedules(studentNum); // Await the result
        console.log(studentInfos)
        res.json(studentInfos); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/teachers/class-schedules/:id', async (req, res) => {
    try {
        const teacherId = req.params.id

        const classSchedules = await connectAndGetTeacherClassSchedules(teacherId); // Await the result
        console.log(classSchedules)
        res.json(classSchedules); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/students/all', async (req, res) => {
    try {
        console.log(42424242424242424242)
        const pageNumber = req.query.pageNum;
        const filteredRow = req.query.filtered_row;
        const filterBy = req.query.filter_by
        console.log(pageNumber, 'pagenumbererre')
        const students = await connectAndGetAllStudentsByPageNumberAndFilter(pageNumber, filteredRow, filterBy); // Await the result
        console.log(students)
        res.json(students); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/teachers/all', async (req, res) => {
    try {
        console.log(42424242424242424242)
        const pageNumber = req.query.pageNum;
        const filteredRow = req.query.filtered_row;
        const filterBy = req.query.filter_by

        const students = await connectAndGetAllTeachersByPageNumberAndFilter(pageNumber, filteredRow, filterBy); // Await the result
        console.log(students)
        res.json(students); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/classes/all', async (req, res) => {
    try {
        console.log(42424242424242424242)
        const pageNumber = req.query.pageNum;
        const filteredRow = req.query.filtered_row;
        const filterBy = req.query.filter_by

        const students = await connectAndGetAllClassesByPageNumberAndFilter(pageNumber, filteredRow, filterBy); // Await the result
        console.log(students)
        res.json(students); // Send the result as a JSON response
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.put('/api/students/update', async (req, res) => {
    try {
        const studentInfo = req.body

        await connectAndEditStudent(studentInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.put('/api/teachers/update', async (req, res) => {
    try {
        const teacherInfo = req.body
        console.log(teacherInfo)
        await connectAndEditTeacher(teacherInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.put('/api/classes/update', async (req, res) => {
    try {
        const classInfo = req.body
        console.log(classInfo)
        await connectAndEditClass(classInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/students', async (req, res) => {
    try {
        const studentInfo = req.body

        await connectAndCreateStudent(studentInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/teachers', async (req, res) => {
    try {
        const teacherInfo = req.body
        console.log(teacherInfo)
        await connectAndCreateTeacher(teacherInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/classes', async (req, res) => {
    try {
        const classInfo = req.body
        console.log(classInfo)
        await connectAndCreateClass(classInfo); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.delete('/api/students/:id', async (req, res) => {
    try {
        const id = req.params.id
        await connectAndDeleteStudent(id); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.delete('/api/teachers/:id', async (req, res) => {
    try {
        const id = req.params.id
        await connectAndDeleteTeacher(id); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.delete('/api/classes/:id', async (req, res) => {
    try {
        const id = req.params.id
        await connectAndDeleteClass(id); // Await the result
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/teachers/class-list/:id', async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id)
        const classList = await connectAndGetTeacherClassList(id)
        res.json(classList);
    }
    catch (err) {
        console.error('Error when retrieveing teachers class list, ', err)
        res.status(500).json({error: err})
    }
})

app.get('/api/classes/get-exams/:class_id', async (req, res) => {
    try {
        const classId = req.params.class_id;
        console.log(classId)
        const examsList = await connectAndGetExamsOfAClass(classId)
        res.json(examsList);
    }
    catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/classes/create-exam', async (req, res) => {
    try {
        const classId = req.body.classId;
        const examType = req.body.examType;
        const magnitude = req.body.magnitude;
        console.log(classId, examType, magnitude)
        await connectAndCreateExamByClassId(classId, examType, magnitude)
    }
    catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.get('/api/classes/:classId/exam/:examType/notes', async (req, res) => {
    try {
        const classId = req.params.classId;
        const examType = req.params.examType;
        console.log(classId, examType)
        const examNotesOfStudents = await connectAndGetExamNotesOfStudents(classId, examType)
        res.json(examNotesOfStudents);
    }
    catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})
app.put('/api/classes/submit-notes', async (req, res) => {
    try {
        const dataArray = req.body.dataArray
        const examNotesOfStudents = await connectAndUpdateStudentNotes(dataArray)
        res.json(examNotesOfStudents);
    }
    catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/students/login', async (req, res) => {
    try {
        const { id, password } = req.body
        const exists = await checkStudentExists(id, password)
        console.log(exists)
        res.json({ exists });
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
}) 

app.post('/api/teachers/login', async (req, res) => {
    try {
        const { id, password } = req.body
        const exists = await checkTeacherExists(id, password)
        console.log(exists)

        res.json({ exists });
    } catch (err) {
        console.error("Error retrieving student informations: ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.post('/api/students/grade', async (req, res) => {
    try {
        const { id } = req.body
        await giveGrades(id)
    } catch (err) {
        console.error("Error uptading grades ", err);
        res.status(500).json({ error: 'An error occurred while retrieving student informations' });
    }
})

app.listen(5500)
