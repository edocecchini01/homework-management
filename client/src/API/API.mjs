import { Homework } from "../models/homework.mjs";

const SERVER_URL = "http://localhost:3001";

// GET /api/homeworks
const getHomeworks = async () => {
  const response = await fetch(SERVER_URL + "/api/homeworks", {
    credentials: 'include'
  });
  if(response.ok) {
    const homeworksJson = await response.json();
    return homeworksJson.map(h => new Homework(h.id, h.question, h.answer, h.state, h.score));
  }else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// GET /api/homeworks?filter=ready
const getReadyHomeworks = async () => {
  const response = await fetch(SERVER_URL + "/api/homeworks?filter=ready", {
    credentials: 'include'
  });
  if(response.ok) {
    const homeworksJson = await response.json();
    return homeworksJson.map(h => new Homework(h.id, h.question, h.answer, h.state, h.score));
  }else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// GET /api/homeworks/<id>
const getHomework = async (homeworkId) => {
  const response = await fetch(`${SERVER_URL}/api/homeworks/${homeworkId}`, {
    credentials: 'include'
  });
  if(response.ok) {
    const homeworkJson = await response.json();
    return {
      ...new Homework(
        homeworkJson.id,
        homeworkJson.question,
        homeworkJson.answer,
        homeworkJson.state,
        homeworkJson.score,
        homeworkJson.teacherId
      ),
      teacherName: homeworkJson.teacherName,
      teacherSurname: homeworkJson.teacherSurname,
      group: homeworkJson.group
    };
  }else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// POST /api/homeworks
const createHomework = async (question, studentsIds) => {
  const response = await fetch(SERVER_URL + "/api/homeworks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      studentsIds
    }),
    credentials: 'include'
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    if (response.status === 422) {
      const message = errorData.errors && errorData.errors[0]?.msg 
        ? errorData.errors[0].msg
        : errorData.error || "Validation error";
      throw new Error(message);
    }
    throw new Error(errorData.error);
  }
  return null;
}

// GET /api/students
const getStudents = async () => {
  const response = await fetch(SERVER_URL + "/api/students", {
    credentials: 'include'
  });
  if(response.ok) {
    const studentsJson = await response.json();
    return studentsJson.map(s => ({
      id: s.id,
      name: s.name,
      surname: s.surname,
      email: s.email
    }));
  }else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// PATCH /api/homeworks/<id>/score
const gradeHomework = async (homeworkId, score) => {
  const response = await fetch(`${SERVER_URL}/api/homeworks/${homeworkId}/score`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({score}),
    credentials: 'include'
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    if (response.status === 422) {
      const message = errorData.errors && errorData.errors[0]?.msg 
        ? errorData.errors[0].msg
        : errorData.error || "Validation error";
      throw new Error(message);
    }
    throw new Error(errorData.error);
  }
}

// GET /api/students/stats
const getStudentsStats = async () => {
  const response = await fetch(SERVER_URL + "/api/students/stats", {
    credentials: 'include'
  });
  if(response.ok) {
    const statsJson = await response.json();
    return statsJson.map(s => ({
      id: s.id,
      name: s.name,
      surname: s.surname,
      email: s.email,
      openHomeworks: s.openHomeworks,
      closeHomeworks: s.closeHomeworks,
      averageScore: s.averageScore
    }));
  }else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// GET /api/students/<id>/homeworks
const getOpenHomeworks = async (studentId) => {
  const response = await fetch(`${SERVER_URL}/api/students/${studentId}/homeworks`, {
    credentials: 'include'
  });
  
  if (response.ok) {
    const homeworksJson = await response.json();
    return homeworksJson.map(h => ({
      id: h.id,
      question: h.question,
      answer: h.answer,
      state: "open",
      score: null
    }));
  } else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// PATCH /api/homeworks/<id>/answer
const answerHomework = async (homeworkId, answer) => {
  const response = await fetch(`${SERVER_URL}/api/homeworks/${homeworkId}/answer`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({answer}),
    credentials: 'include'
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    if (response.status === 422) {
      const message = errorData.errors && errorData.errors[0]?.msg 
        ? errorData.errors[0].msg
        : errorData.error || "Validation error";
      throw new Error(message);
    }
    throw new Error(errorData.error);
  }
}

// GET /api/students/<id>/homeworks/stats
const getClosedHomeworks = async (studentId) => {
  const response = await fetch(`${SERVER_URL}/api/students/${studentId}/homeworks/stats`, {
    credentials: 'include'
  });
  
  if (response.ok) {
    const statsJson = await response.json();
    console.log(statsJson);
    return {
      homeworks: statsJson.homeworks.map(h => ({
        id: h.id,
        question: h.question,
        answer: h.answer,
        state: "closed",
        score: h.score,
      })),
      averageScore: statsJson.averageScore
    };
  } else {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
}

// auth
const logIn = async (credentials) => {
  const response = await fetch(SERVER_URL + '/api/sessions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(credentials),
  });
  if(response.ok) {
    const user = await response.json();
    return user;
  }
  else {
    const errDetails = await response.text();
    throw errDetails;
  }
};

const getUserInfo = async () => {
  const response = await fetch(SERVER_URL + '/api/sessions/current', {
    credentials: 'include',
  });
  const user = await response.json();
  if (response.ok) {
    return user;
  } else {
    throw user;
  }
};

const logOut = async() => {
  const response = await fetch(SERVER_URL + '/api/sessions/current', {
    method: 'DELETE',
    credentials: 'include'
  });
  if (response.ok)
    return null;
}

const API = { logIn, getUserInfo, logOut, getHomeworks, getReadyHomeworks, getHomework, createHomework, getStudents, gradeHomework, getStudentsStats, getOpenHomeworks, answerHomework, getClosedHomeworks };
export default API;