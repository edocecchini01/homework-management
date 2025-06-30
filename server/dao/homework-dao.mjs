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
            const sql = 'INSERT INTO homework(question,state,teacherId) VALUES (?, ?, ?)';
            db.run(sql, [homework.question, "open", homework.teacherId], function (err) {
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

// get all the homeworks of a teacher
export const listHomeworks = (teacherId) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM homework WHERE teacherId = ?';
        db.all(sql, [teacherId], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                const homeworks = rows.map((row) => new Homework(
                    row.id,
                    row.question,
                    row.answer,
                    row.state,
                    row.score,
                    row.teacherId
                ));
                resolve(homeworks);
            }
        });
    });
}

// get all the homeworks of a teacher that can be evaluated DA AGGIUNGERE NEL README
export const listReadyHomeworks = (teacherId) => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM homework WHERE teacherId = ? AND state = "open" AND answer IS NOT NULL';
        db.all(sql, [teacherId], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                const homeworks = rows.map((row) => new Homework(
                    row.id,
                    row.question,
                    row.answer,
                    row.state,
                    row.score,
                    row.teacherId
                ));
                resolve(homeworks);
            }
        });
    });
}

//get an homework given its id DA FIXARE NEL README AGGIUNGI GRUPPO
export const getHomeworkById = (id) => {
    return new Promise((resolve, reject) => {
        const sqlHomework = 'SELECT * FROM homework WHERE id = ?';
        db.get(sqlHomework, [id], (err, row) => {
            if (err) {
                reject(err);
            } else if (row === undefined) {
                resolve({ error: "Homework not available, check the inserted id." });
            } else {
                const sqlGroup = `
                    SELECT u.id, u.name, u.surname
                    FROM student_homework sh
                    JOIN user u ON sh.studentId = u.id
                    WHERE sh.homeworkId = ?
                `;
                db.all(sqlGroup, [id], (err, students) => {
                    if (err) {
                        reject(err);
                    } else {
                        const homework = {
                            id: row.id,
                            question: row.question,
                            answer: row.answer,
                            state: row.state,
                            score: row.score,
                            teacherId: row.teacherId,
                            group: students
                        };
                        resolve(homework);
                    }
                });
            }
        });
    });
};

// grade an homework
export const gradeHomework = (homeworkId, score, teacherId) => {
    return new Promise((resolve, reject) => {
        const sqlCheck = 'SELECT id, state, answer FROM homework WHERE id = ? AND teacherId = ?';
        db.get(sqlCheck, [homeworkId, teacherId], (err, row) => {
            if (err) return reject(err);
            if(!row){
                return resolve({status: 'not_found'});
            }
            if(row.state !== 'open'){
                return resolve({status: 'not_open'});
            }
            if(row.answer == null){
                return resolve({status: 'no_answer'});
            }
            
            const sqlUpdate = 'UPDATE homework SET score = ?, state = ? WHERE id = ?';
            db.run(sqlUpdate, [score, "close", homeworkId], function (err) {
                if (err) reject(err);
                else resolve({ status: 'ok', changes: this.changes });
            });
        });
    });
}

// get all open homeworks for a student
export const listOpenHomeworksOfAStudent = (studentId) => {
    return new Promise ((resolve, reject) => {
        const sqlCheck = 'SELECT id FROM user WHERE id = ? AND role = "student"';
        db.get(sqlCheck, [studentId], (err, row) => {
            if (err) return reject(err);
            if (!row) return resolve({ error: "Student not available, check the inserted id" });
            
            const sql = `
                SELECT 
                    h.id,
                    h.question,
                    h.answer,
                    u.name AS teacherName,
                    u.surname AS teacherSurname
                FROM student_homework sh
                JOIN homework h ON sh.homeworkId = h.id
                JOIN user u ON h.teacherId = u.id
                WHERE sh.studentId = ?
                AND h.state = 'open'
            `;
            db.all(sql, [studentId], (err, rows) => {
                if (err) reject(err);
                
                const homeworks = [];
                for (const row of rows) {
                    homeworks.push({
                        id: row.id,
                        question: row.question,
                        answer: row.answer,
                        teacherName: row.teacherName,
                        teacherSurname: row.teacherSurname,
                    });
                }
                resolve(homeworks);
            });
        });
    });
}

// answer an homework
export const answerHomework = (homeworkId, answer) => {
    return new Promise((resolve, reject) => {
        const sqlCheck = 'SELECT id, state FROM homework WHERE id = ?';
        db.get(sqlCheck, [homeworkId], (err, row) => {
            if (err) return reject(err);
            if(!row){
                return resolve({status: 'not_found'});
            }
            if(row.state !== 'open'){
                return resolve({status: 'not_open'});
            }
            
            const sql = 'UPDATE homework SET answer = ? WHERE id = ?';
            db.run(sql, [answer, homeworkId], function (err) {
                if (err) reject(err);
                else resolve({ status: 'ok', changes: this.changes });
            });
        });
    });
}