# Student Information System (SIS)

A comprehensive web-based student information management system built with **Node.js**, **Express**, and **SQL Server**.

## 📋 Features

- **Student Management**: Add, edit, delete, and view student information
- **Teacher Management**: Manage teacher profiles and assignments
- **Class Scheduling**: View and manage class schedules
- **Exam Management**: Create exams, enter exam notes, and track grades
- **Student Dashboard**: View taken classes, exam notes, and class schedules
- **Teacher Dashboard**: Manage classes, enter exam grades, and view student information
- **Admin Dashboard**: Full control over students, teachers, and classes

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (SCSS), JavaScript
- **Backend**: Node.js, Express.js
- **Database**: SQL Server
- **Other**: Responsive Design

## 📦 Prerequisites

- **Node.js** (v14+) and npm
- **SQL Server** (with `SISDatabase.bak` restored)
- A SQL Server user with credentials: `sisUser` / `123456`

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/Student-Information-System.git
cd Student-Information-System
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### 4. Database Setup

- **Restore the database**: Restore `SISDatabase.bak` to your SQL Server instance
- **Create database user**: 
  ```sql
  CREATE LOGIN sisUser WITH PASSWORD = '123456'
  CREATE USER sisUser FOR LOGIN sisUser
  GRANT CONTROL ON DATABASE::StudentInformationSystem TO sisUser
  ```

### 5. Configure Database Connection

Edit `/backend/db-connection/db-connection.js` and update the server name on line 7:

```javascript
const config = {
    user: 'sisUser',
    password: '123456',
    server: 'YOUR_SERVER_NAME', // Update this with your SQL Server name
    database: 'StudentInformationSystem',
    authentication: {
        type: 'default'
    },
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};
```

### 6. Start the Application

```bash
npm start
```

The application will run on `http://localhost:5500`

## 📂 Project Structure

```
Student-Information-System/
├── backend/
│   ├── app.js                 # Main Express server
│   └── db-connection/         # Database connection & queries
├── frontend/
│   ├── pages/                 # HTML pages
│   ├── components/            # Reusable HTML components
│   ├── js/                    # JavaScript files
│   ├── scss/                  # SCSS stylesheets
│   ├── styles/                # Compiled CSS files
│   └── images/                # Image assets
├── SISDatabase.bak            # SQL Server database backup
├── package.json               # Backend dependencies
└── README.md                  # This file
```

## 👥 User Roles

### Admin
- Manage students, teachers, and classes
- View system statistics
- Access all administrative functions

### Teacher
- View assigned classes
- Enter exam grades
- View student information in classes

### Student
- View enrolled classes
- Check exam notes and grades
- View class schedules
- Enroll in available classes

## 🔑 Default Credentials

- **Admin**: Username: `admin` | Password: `admin123`
- **Test Student**: Username: `STU001` | Password: `student123`
- **Test Teacher**: Username: `TCH001` | Password: `teacher123`

## 📝 API Endpoints

### Students
- `GET /api/students/all` - Get all students (paginated)
- `GET /api/students/get-one/:num` - Get student info
- `POST /api/students` - Create student
- `PUT /api/students/update` - Update student
- `DELETE /api/students/:id` - Delete student

### Teachers
- `GET /api/teachers/all` - Get all teachers (paginated)
- `POST /api/teachers` - Create teacher
- `PUT /api/teachers/update` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### Classes
- `GET /api/classes/all` - Get all classes (paginated)
- `POST /api/classes` - Create class
- `PUT /api/classes/update` - Update class
- `DELETE /api/classes/:id` - Delete class

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your SQL Server is running
- Check server name in `db-connection.js`
- Ensure the database user has proper permissions
- Try using `localhost` or `.` for local instances

### Port Already in Use
If port 5500 is busy, modify in `backend/app.js`:
```javascript
app.listen(YOUR_PORT_HERE)
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see `package.json` for details.

## 👤 Author

Created with ❤️ by [Your Name]

## 📧 Contact

For questions or support, please contact: [your-email@example.com]

---

**Note**: This is an educational project. For production use, implement proper authentication, input validation, and security measures.
