import sqlite from 'sqlite3';
import { Homework } from '../models/homework.mjs';

//open the database
const db = new sqlite.Database('./db/homework.sqlite', (err) => {
    if (err) throw err;
});

// create an association student-homework
const addStudentHomework = (studentId, homeworkId) => {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO student_homework(studentId, homeworkId) VALUES (?, ?)';
        db.run(sql, [studentId, homeworkId], function (err) {
            if (err) reject(err);
            else resolve();
        });
    });
};

// create a new homework
export const createHomework = (homework, studentsIds) => {
    return new Promise((resolve, reject) => {
        // query executed in order
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            const sql = 'INSERT INTO homework(question,answer,state,score,teacherId) VALUES (?, ?, ?, ?, ?)';
            db.run(sql, [homework.question, homework.answer, homework.state, homework.score, homework.teacherId], function (err) {
                if (err) {
                    db.run('ROLLBACK');
                    reject(err);
                } else {
                    const homeworkId = this.lastID;
                    Promise.all(studentsIds.map(studentId => addStudentHomework(studentId, homeworkId)))
                    .then(() => {
                        db.run('COMMIT');
                        resolve(homeworkId);
                    })
                    .catch(error => {
                        db.run('ROLLBACK');
                        reject(error);
                    });
                }
            });
        });
    });
};

//get an homework given its id
export const getHomeworkById = (id) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM homework WHERE id = ?';
        db.get(sql, [id], (err, row) => {
            if (err){ 
                reject(err);
            }else if(row === undefined){
                resolve({error: "Homework not available, check the inserted id."});
            }else{ 
                resolve(new Homework(row.id, row.question, row.answer, row.state, row.score, row.teacherId));
            }
        });
    });
};

// grade an homework
export const gradeHomework = (homeworkId, score) => {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE homework SET score = ? WHERE id = ?';
        db.run(sql, [score, homeworkId], function (err) {
            if (err)
                reject(err);
            else
            resolve(this.changes);
        });
    });
}

// get all open homeworks for a student
export const listOpenHomeworksOfAStudent = (studentId) => {
    return new Promise ((resolve, reject) => {
        const sql = `
        SELECT h.*
        FROM student_homework sh
        JOIN homework h ON sh.homeworkId = h.id
        JOIN user u ON h.teacherId = u.id
        WHERE sh.studentId = ?
        AND h.state = 'open'
    `;
        db.all(sql, [studentId], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                const homeworks = rows.map((homework) => new Homework(homework.id, homework.question, homework.answer, homework.state, homework.score, homework.teacherId));
                resolve(homeworks);
            }
        });
    });
}

// answer an homework
export const answerHomework = (homeworkId, answer) => {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE homework SET answer = ? WHERE id = ?';
        db.run(sql, [answer, homeworkId], function (err) {
            if (err)
                reject(err);
            else
            resolve(this.changes);
        });
    });
}

// Get stats for all closed homework of a student
export const getCloseHomeworkStatsOfStudent = (studentId) => {
    const sql = `
        SELECT 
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
    return new Promise((resolve, reject) => {
        db.all(sql, [studentId], (err, rows) => {
            if (err) return reject(err);

            const homeworks = [];
            let weightedSum = 0;
            let homeworkWithScores = 0;
            
            for (const row of rows) {
                homeworks.push({
                    question: row.question,
                    answer: row.answer,
                    state: row.state,
                    teacherName: row.teacherName,
                    teacherSurname: row.teacherSurname,
                    score: row.score,
                    groupSize: row.groupSize
                });

                if (row.score !== null) {
                    weightedSum += row.score * (1 / row.groupSize);
                    homeworkWithScores++;
                }
            }
            
            const averageScore = homeworkWithScores > 0 ? weightedSum / homeworkWithScores : 0;
            
            resolve({ homeworks, averageScore });
        });
    });
};