import { Homework } from "../models/homework.mjs";

const SERVER_URL = "http://localhost:3001";

// GET /api/homeworks
const getHomeworks = async () => {
  const response = await fetch(SERVER_URL + "/api/homeworks", {
    credentials: 'include'
  });
  if(response.ok) {
    const homeworksJson = await response.json();
    console.log(homeworksJson);
    return homeworksJson.map(h => new Homework(h.id, h.question, h.answer, h.state, h.score));
  }
  else
    throw new Error("Internal server error");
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

const API = { logIn, getUserInfo, logOut, getHomeworks };
export default API;