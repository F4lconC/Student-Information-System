const sql = require('mssql');

// Configuration object for the database connection
const config = {
    user: 'adminUser',          // your database username
    password: '464246424642',      // your database password
    server: 'YUSUF',          // your database server (e.g., localhost or IP address)
    database: 'CarsDatabase',      // your database name
    options: {
        trustServerCertificate: true // Change to true for local dev / self-signed certs
    }
};

// Function to connect to the database and perform a query
async function connectAndGetTakeClassInfo(majorId, studentNum) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('major_id', sql.SmallInt, majorId)
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; exec dbo.sp_get_class_infos_for_take_class @major_id, @student_num`); // Replace with your query

        return result.recordset; // Log the results
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetTakenClasses(studentNum) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; exec sp_get_student_taken_classes  @student_num`); // Replace with your query

        return result.recordset; // Log the results
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function takeClass(classId, studentNum) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('class_id', sql.Int, classId)
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; INSERT INTO tbl_student_classes (student_num, class_id, taken_educational_year)
                        VALUES (@student_num, @class_id, (SELECT v.academic_year FROM tbl_variables AS v))`);

        return result.recordset; // Log the results
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function dropClass(classId, studentNum) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('class_id', sql.Int, classId)
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; DELETE FROM tbl_student_classes 
                        WHERE student_num = @student_num AND class_id = @class_id AND
                        taken_educational_year = (SELECT v.academic_year FROM tbl_variables AS v)`);

        return result.recordset; // Log the results
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetExamNotes(studentNum, academicYear, semester) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('student_num', sql.Int, studentNum)
            .input('year', sql.VarChar, academicYear)
            .input('semester', sql.VarChar, semester)
            .query(`USE SISDatabase; exec sp_get_exam_notes_by_num_and_year_and_semester @student_num, @year, @semester`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetStudentInfos(studentNum) {
    try {
        console.log(studentNum)
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; exec sp_get_student_infos_by_num @student_num`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetStudentClassSchedules(studentNum) {
    try {
        console.log(studentNum)
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the database!");

        // Example query
        const result = await pool.request()
            .input('student_num', sql.Int, studentNum)
            .query(`USE SISDatabase; exec sp_get_class_schedules_by_num @student_num`); // Replace with your query
        console.log(result)
        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetTeacherClassSchedules(teacherId) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databaseff!");

        // Example query
        const result = await pool.request()
            .input('teacher_id', sql.Int, teacherId)
            .query(`USE SISDatabase; exec sp_get_teacher_class_schedules_by_id @teacher_id`); // Replace with your query
        console.log(result)
        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetAllStudentsByPageNumberAndFilter(pageNumber, filteredRow = 'no filter', filterBy) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('page_num', sql.Int, pageNumber)
            .input('filtered_row', sql.VarChar, filteredRow)
            .input('filter_by', sql.VarChar, filterBy)
            .query(`USE SISDatabase; exec sp_get_student_list_by_page_and_filtered @page_num, @filtered_row, @filter_by`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetAllTeachersByPageNumberAndFilter(pageNumber, filteredRow = 'no filter', filterBy) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('page_num', sql.Int, pageNumber)
            .input('filtered_row', sql.VarChar, filteredRow)
            .input('filter_by', sql.VarChar, filterBy)
            .query(`USE SISDatabase; exec sp_get_teacher_list_by_page_and_filtered @page_num, @filtered_row, @filter_by`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetAllClassesByPageNumberAndFilter(pageNumber, filteredRow = 'no filter', filterBy) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('page_num', sql.Int, pageNumber)
            .input('filtered_row', sql.VarChar, filteredRow)
            .input('filter_by', sql.VarChar, filterBy)
            .query(`USE SISDatabase; exec sp_get_class_list_by_page_and_filtered @page_num, @filtered_row, @filter_by`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndEditClass(classInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('old_id', sql.Int, classInfos.pastId)
            .input('new_id', sql.Int, classInfos.id)
            .input('name', sql.VarChar, classInfos.name)
            .input('compulsory', sql.VarChar, classInfos.compulsory)
            .input('ects', sql.TinyInt, classInfos.ects)
            .input('teacher_name', sql.VarChar, classInfos.teacher_name)

            .query(`USE SISDatabase; UPDATE tbl_classes
                    SET class_id = @new_id, class_name = @name, compulsory = @compulsory, ects = @ects,
                    teacher_id = COALESCE(
                        (SELECT t.teacher_id 
                        FROM tbl_teachers AS t 
                        WHERE t.first_name + ' ' + t.last_name = @name),
                        teacher_id)
                    WHERE class_id = @old_id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndEditStudent(studentInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('old_id', sql.Int, studentInfos.pastId)
            .input('new_id', sql.Int, studentInfos.id)
            .input('name', sql.VarChar, studentInfos.first_name)
            .input('last_name', sql.VarChar, studentInfos.last_name)
            .input('studying_year', sql.VarChar, studentInfos.studying_year)
            .input('email', sql.VarChar, studentInfos.email)
            .input('password', sql.VarChar, studentInfos.password)
            .query(`USE SISDatabase; UPDATE tbl_students
                    SET student_num = @new_id, first_name = @name, last_name = @last_name, studying_year = @studying_year, 
                    email = @email, password = @password
                    WHERE student_num = @old_id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndEditTeacher(teacherInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefc!");

        // Example query
        const result = await pool.request()
            .input('old_id', sql.Int, teacherInfos.pastId)
            .input('new_id', sql.Int, teacherInfos.id)
            .input('name', sql.VarChar, teacherInfos.first_name)
            .input('last_name', sql.VarChar, teacherInfos.last_name)
            .input('email', sql.VarChar, teacherInfos.email)
            .query(`USE SISDatabase; UPDATE tbl_teachers
                    SET teacher_id = @new_id, first_name = @name, last_name = @last_name, email = @email
                    WHERE teacher_id = @old_id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndCreateClass(classInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");
        console.log(classInfos)
        // Example query
        const result = await pool.request()
            .input('new_id', sql.Int, classInfos.id)
            .input('name', sql.VarChar, classInfos.name)
            .input('semester', sql.VarChar, classInfos.semester)
            .input('compulsory', sql.VarChar, classInfos.compulsory)
            .input('ects', sql.TinyInt, classInfos.ects)
            .input('teacher_name', sql.VarChar, classInfos.teacher)
            .input('year', sql.TinyInt, classInfos.year)
            .query(`USE SISDatabase; 
                INSERT INTO tbl_classes (class_id , class_name, semester, compulsory, ects, teacher_id, class_studying_year)
                VALUES 
                (@new_id, @name,@semester, @compulsory, @ects, (SELECT t.teacher_id 
                    FROM tbl_teachers AS t 
                    WHERE t.first_name + ' ' + t.last_name = @teacher_name), @year)`); // Replace with your query
            console.log(result)

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndCreateStudent(studentInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('new_id', sql.Int, studentInfos.id)
            .input('name', sql.VarChar, studentInfos.first_name)
            .input('last_name', sql.VarChar, studentInfos.last_name)
            .input('date', sql.Date, getCurrentDate())
            .input('sex', sql.VarChar, studentInfos.sex)
            .input('studying_year', sql.VarChar, studentInfos.studying_year)
            .input('email', sql.VarChar, studentInfos.first_name + '.' + studentInfos.last_name + '@mit.edu.tr')
            .input('password', sql.VarChar, studentInfos.id.slice(0, 7))
            .input('major_id', sql.SmallInt, studentInfos.id.slice(3,6))
            .query(`USE SISDatabase; INSERT INTO tbl_students (student_num, first_name, last_name, sex, studying_year, enroll_date, email, password, major_id)
                    VALUES (@new_id, @name, @last_name, @sex, @studying_year, @date, @email, @password, @major_id)`);

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndCreateTeacher(teacher) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasef!");

        // Example query
        const result = await pool.request()
            .input('new_id', sql.Int, teacher.id)
            .input('name', sql.VarChar, teacher.first_name)
            .input('last_name', sql.VarChar, teacher.last_name)
            .input('sex', sql.VarChar, teacher.sex)
            .input('email', sql.VarChar, teacher.first_name + '.' + teacher.last_name + '@mit.edu.tr')
            .input('password', sql.VarChar, teacher.id.slice(0, 7))
            .input('major_id', sql.SmallInt, teacher.id.slice(3,6))
            .query(`USE SISDatabase; INSERT INTO tbl_teachers (teacher_id, first_name, last_name, sex, major_id, password, email)
                    VALUES (@new_id, @name, @last_name, @sex, @major_id, @password, @email)`);

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndEditTeacher(teacherInfos) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefc!");

        // Example query
        const result = await pool.request()
            .input('old_id', sql.Int, teacherInfos.pastId)
            .input('new_id', sql.Int, teacherInfos.id)
            .input('name', sql.VarChar, teacherInfos.first_name)
            .input('last_name', sql.VarChar, teacherInfos.last_name)
            .input('email', sql.VarChar, teacherInfos.email)
            .query(`USE SISDatabase; UPDATE tbl_teachers
                    SET teacher_id = @new_id, first_name = @name, last_name = @last_name, email = @email
                    WHERE teacher_id = @old_id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndDeleteStudent(id) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcasas!");

        // Example query
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query(`USE SISDatabase; DELETE FROM tbl_students WHERE student_num = @id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndDeleteTeacher(id) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcas!");

        // Example query
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query(`USE SISDatabase; DELETE FROM tbl_teachers WHERE teacher_id = @id`); // Replace with your query

    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndDeleteClass(id) {
    try {
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcsa!");

        // Example query
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query(`USE SISDatabase; DELETE FROM tbl_classes WHERE class_id = @id`); // Replace with your query
        console.log(result)
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetTeacherClassList(teacherId){
    try {
        console.log(teacherId)
        // Connect to the database
        let pool = await sql.connect(config);
        console.log("Connected to the databasefc!");

        // Example query
        const result = await pool.request()
            .input('teacher_id', sql.Int, teacherId)
            .query(`USE SISDatabase; SELECT c.class_id, c.class_name FROM tbl_classes AS c WHERE c.teacher_id = @teacher_id
                    AND c.semester = (SELECT v.semester FROM tbl_variables AS v)`); // Replace with your query

        return result.recordset
    } catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
    }
}

async function connectAndGetExamsOfAClass(classId) {
    try {
        let pool = await sql.connect(config);
        
        const result = await pool.request()
            .input('class_id', sql.Int, classId)
            .query('USE SISDatabase; exec sp_get_class_exams_by_id @class_id');
        console.log(result)
        return result.recordset
    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function connectAndCreateExamByClassId(classId, examType, magnitude) {
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcs!");
        const result = await pool.request()
            .input('class_id', sql.Int, classId)
            .input('exam_type', sql.VarChar, examType)
            .input('magnitude', sql.TinyInt, magnitude)
            .query('USE SISDatabase; exec sp_create_new_exam_by_class_id @class_id, @exam_type, @magnitude');

        }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function connectAndGetExamNotesOfStudents(classId, examType){
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcss!");
        const result = await pool.request()
            .input('class_id', sql.Int, classId)
            .input('exam_type', sql.VarChar, examType)
            .query('USE SISDatabase; exec sp_get_student_exam_notes @class_id, @exam_type');
        console.log(result)
        return result.recordset
    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function connectAndUpdateStudentNotes(dataArray){
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcss!");
        for (const index in dataArray) {
            console.log(dataArray[index].studentNum)
            const result = await pool.request()
                .input('class_id', sql.Int, dataArray[index].classId)
                .input('student_num', sql.Int, dataArray[index].studentNum)
                .input('exam_type', sql.VarChar, dataArray[index].examType)
                .input('exam_note', sql.TinyInt, dataArray[index].examNote)
                .query('USE SISDatabase; exec sp_update_student_note @class_id, @student_num, @exam_type, @exam_note');
        };
    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function checkStudentExists(id, password){
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcss!");
        const result = await pool.request()
            .input('id', sql.Int, id)
            .input('password', sql.VarChar, password)
            .query('USE SISDatabase; SELECT * FROM tbl_students WHERE student_num = @id AND password = @password');
            const exists = (result.recordset.length > 0)
            console.log(exists)
        return exists

    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function checkTeacherExists(id, password){
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcss!");

        const result = await pool.request()
            .input('id', sql.Int, id)
            .input('password', sql.VarChar, password)
            .query('USE SISDatabase; SELECT * FROM tbl_teachers WHERE teacher_id = @id AND password = @password');
            const exists = (result.recordset.length > 0)
            console.log(exists)
        return exists
    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}

async function giveGrades(id){
    try {
        let pool = await sql.connect(config);
        console.log("Connected to the databasefcss!");
        console.log(id)
        const result = await pool.request()
            .input('class_id', sql.Int, id)
            .query('USE SISDatabase; exec sp_update_adjusted_note_and_grade @class_id');

        console.log(result)
    }
    catch (err) {
        console.error("Error connecting to the database: ", err);
    } finally {
        // Close the connection
        await sql.close();
}
}



module.exports = {connectAndGetTakeClassInfo, connectAndGetExamNotes, connectAndGetStudentInfos, connectAndGetStudentClassSchedules,
    connectAndGetTeacherClassSchedules,
    connectAndGetTakenClasses,
    connectAndGetAllStudentsByPageNumberAndFilter,
    connectAndGetAllTeachersByPageNumberAndFilter,
    connectAndGetAllClassesByPageNumberAndFilter,
    connectAndEditStudent,
    connectAndEditTeacher,
    connectAndEditClass,
    connectAndGetTeacherClassList,
    connectAndGetExamsOfAClass,
    connectAndDeleteStudent,
    connectAndDeleteTeacher,
    connectAndDeleteClass,
    connectAndCreateExamByClassId,
    connectAndGetExamNotesOfStudents,
    connectAndUpdateStudentNotes,
    takeClass,
    dropClass,
    connectAndCreateClass,
    connectAndCreateStudent,
    connectAndCreateTeacher,
    checkTeacherExists,
    checkStudentExists,
    giveGrades
};

const getCurrentDate = () => {
    const date = new Date();
    return date.toISOString().split('T')[0];
};