import sqlite from 'sqlite3';
import { Homework } from '../models/homework.mjs';

//open the database
const db = new sqlite.Database('homeworks.sqlite', (err) => {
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