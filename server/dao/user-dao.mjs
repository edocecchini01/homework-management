import sqlite from 'sqlite3';
import crypto from 'crypto';
import { User } from '../models/user.mjs';

//open the database
const db = new sqlite.Database('./db/homework.sqlite', (err) => {
    if (err) throw err;
});

// get all the students
export const listStudents = () => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM user WHERE role = "student"';
        db.all(sql, [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                const students = rows.map((student) => ({
                    id: student.id,
                    name: student.name,
                    surname: student.surname,
                    email: student.email
                }));
                resolve(students);
            }
        });
    });
}

// get all students stats
export const getStudentsStats = (teacherId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT 
                u.id AS studentId,
                u.name,
                u.surname,
                u.email,
                h.id AS homeworkId,
                h.state,
                h.score,
                h.teacherId,
                (
                    SELECT COUNT(*) 
                    FROM student_homework sh2 
                    WHERE sh2.homeworkId = h.id
                ) AS groupSize
            FROM user u
            LEFT JOIN student_homework sh ON u.id = sh.studentId
            LEFT JOIN homework h ON sh.homeworkId = h.id
            WHERE u.role = 'student'
            ORDER BY u.surname, u.name, h.id
        `;
        db.all(sql, [], (err, rows) => {
            if (err) return reject(err);
            
            //create the stats
            const stats = {};
            //group by student
            for (const row of rows){
                if(!stats[row.studentId]){
                    stats[row.studentId] = {
                        id: row.studentId,
                        name: row.name,
                        surname: row.surname,
                        email: row.email,
                        openHomeworks: 0,
                        closeHomeworks: 0,
                        totalWeightedScore: 0,
                        totalWeight: 0
                    };
                }
                
                if (row.teacherId === teacherId) {
                    if (row.state === "open") {
                        stats[row.studentId].openHomeworks++;
                    }
                    if (row.state === "close") {
                        stats[row.studentId].closeHomeworks++;
                        if (row.score !== null) {
                            const weight = (1/row.groupSize);
                            const weightedScore = row.score * weight;
                            stats[row.studentId].totalWeightedScore += weightedScore;
                            stats[row.studentId].totalWeight += weight;
                        }
                    }
                }
            }
            
            //make an array of stats 
            const result = Object.values(stats).map(student => {
                if(student.closeHomeworks <= 0){
                    student.averageScore = 0;
                }else{
                    student.averageScore = student.totalWeightedScore / student.totalWeight;
                }

                delete student.totalWeightedScore;
                delete student.totalWeight;

                return student;
            });
            
            resolve(result);
        });
    });
}

// get a teacher by its id
export const getTeacherById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM user WHERE id = ? AND role = "teacher"';
        db.get(sql, [id], (err, row) => {
            if (err) {
                reject(err);
            } else if (row === undefined) {
                resolve({ error: "Teacher not available, check the inserted id." });
            } else {
                resolve(new User(row.id, row.name, row.surname, row.email, undefined, undefined, undefined));
            }
        });
    });
};

// check pair of student in a group
export const checkPairsInGroup = async (studentIds, teacherId) => {
    const pairs = [];
    // generate all the possible pairs of student
    for(let i = 0; i<studentIds.length; i++){
        for(let j = i + 1; j < studentIds.length; j++){
            pairs.push([studentIds[i],studentIds[j]]);
        }
    }
    // one row for each homework where the pairs of students was together
    const sql = `
        SELECT
            COUNT(sh.studentId) as numStudents,
            sh.homeworkId 
        FROM student_homework sh
        JOIN homework h ON sh.homeworkId = h.id
        WHERE (sh.studentId = ? OR sh.studentId = ?)
        AND h.teacherId = ?
        GROUP BY sh.homeworkId
        HAVING COUNT(sh.studentId) >= 2
    `;
    
    for (const [id1, id2] of pairs) {
        const rows = await new Promise((resolve, reject) => {
            db.all(sql, [id1, id2, teacherId], (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            });
        });
        
        if (rows.length >= 2) {
            return { isValid: false, error: "Two or more students have already been in the same group for 2 homeworks" };
        }
    }
    
    return { isValid: true };
};

// Get stats for all closed homework of a student
export const getCloseHomeworkStatsOfStudent = (studentId) => {
    return new Promise((resolve, reject) => {
        const sqlCheck = 'SELECT id FROM user WHERE id = ? AND role = "student"';
        db.get(sqlCheck, [studentId], (err, row) => {
            if (err) return reject(err);
            if (!row) return resolve({ error: "Student not available, check the inserted id" });
            
            const sql = `
                SELECT
                    h.id, 
                    h.question,
                    h.answer,
                    h.state,
                    h.score,
                    u.name AS teacherName,
                    u.surname AS teacherSurname,
                    (
                        SELECT COUNT(*) 
                        FROM student_homework sh2 
                        WHERE sh2.homeworkId = h.id
                    ) AS groupSize
                FROM student_homework sh
                JOIN homework h ON sh.homeworkId = h.id
                JOIN user u ON h.teacherId = u.id
                WHERE sh.studentId = ?
                AND h.state = 'close'
            `;
            db.all(sql, [studentId], (err, rows) => {
                if (err) return reject(err);
                
                const homeworks = [];
                let weightedSum = 0;
                let totalWeight = 0;
                
                for (const row of rows) {
                    homeworks.push({
                        id: row.id,
                        question: row.question,
                        answer: row.answer,
                        state: row.state,
                        teacherName: row.teacherName,
                        teacherSurname: row.teacherSurname,
                        score: row.score,
                        groupSize: row.groupSize
                    });
                    
                    if (row.score !== null) {
                        const weight = (1 / row.groupSize);
                        weightedSum += row.score * weight;
                        totalWeight += weight;
                    }
                }
                
                const averageScore = totalWeight > 0 ? weightedSum / totalWeight : 0;
                
                resolve({ homeworks, averageScore });
            });
        });
    });
};

// login
export const getUser = (email, password) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM user WHERE email = ?';
        db.get(sql, [email], (err, row) => {
            if (err) { 
                reject(err); 
            }
            else if (row === undefined) { 
                resolve(false); 
            }
            else {
                const user = {
                    id: row.id,
                    name: row.name,
                    surname: row.surname,
                    email: row.email,
                    role: row.role,
                    salt: row.salt
                };
                
                crypto.scrypt(password, row.salt, 16, function(err, hashedPassword) {
                    if (err) reject(err);
                    if(!crypto.timingSafeEqual(Buffer.from(row.password, 'hex'), hashedPassword))
                        resolve(false);
                    else
                    resolve(user);
                });
            }
        });
    });
};

//DEV FUNCTION
export const createUser = (name, surname, email, password, role) => {
    return new Promise((resolve, reject) => {
        const salt = crypto.randomBytes(16).toString('hex');
        crypto.scrypt(password, salt, 16, (err, hashedPassword) => {
            if (err) return reject(err);
            const sql = `INSERT INTO user (name, surname, email, password, salt, role)
                         VALUES (?, ?, ?, ?, ?, ?)`;
            db.run(sql, [name, surname, email, hashedPassword.toString('hex'), salt, role], function (err) {
                if (err) return reject(err);
                resolve(this.lastID);
            });
        });
    });
};