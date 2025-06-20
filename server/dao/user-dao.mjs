import sqlite from 'sqlite3';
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
                const students = rows.map((student) => new User(student.id, student.name, student.surname,student.email,"",student.role));
                resolve(students);
            }
        });
    });
}

// get all students stats
export const getStudentsStats = () => {
    const sql = `
        SELECT 
            u.id AS studentId,
            u.name,
            u.surname,
            h.id AS homeworkId,
            h.state,
            h.score,
            (
                SELECT COUNT(*) 
                FROM student_homework sh2 
                WHERE sh2.homeworkId = h.id
            ) AS groupSize
        FROM user u
        JOIN student_homework sh ON u.id = sh.studentId
        JOIN homework h ON sh.homeworkId = h.id
        WHERE u.role = 'student'
        ORDER BY u.surname, u.name, h.id
    `;
    return new Promise((resolve, reject) => {
        db.all(sql, [], (err, rows) => {
            if (err) return reject(err);

            //create the stats
            const stats = {};
            //group by student
            for (const row of rows){
                if(!stats[row.studentId]){
                    stats[row.studentId] = {
                        name: row.name,
                        surname: row.surname,
                        openHomeworks: 0,
                        closeHomeworks: 0,
                        averageScore: 0
                    };
                }
                if (row.state === "open") stats[row.studentId].openHomeworks++;
                if (row.state === "close"){
                    stats[row.studentId].closeHomeworks++;
                    if (row.score !== null){
                        const weightScore = row.score * (1/row.groupSize);
                        stats[row.studentId].averageScore += weightScore;
                    }
                }
            }

            //make an array of stats 
            const result = Object.values(stats).map(student => {
                if(student.closeHomeworks <= 0){
                    student.averageScore = 0;
                }else{
                    student.averageScore /= student.closeHomeworks;
                }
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
                resolve(new User(row.id, row.name, row.surname, row.email, row.password, row.role));
            }
        });
    });
};