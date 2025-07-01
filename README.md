[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/F9jR7G97)
# Exam #N: "Compiti"
## Student: s339169 Cecchini Edoardo 

## React Client Application Routes

- Route `/`: page content and purpose
- Route `/something/:param`: page content and purpose, param specification
- ...

## API Server

### __List all homeworks__

URL: `/api/homeworks`

HTTP Method: GET.

Description: Retrieve all homeworks of the current teacher.

**Query Parameters:**
- `filter` (optional): `ready` to get only homeworks ready to be graded (with all answers submitted)

Response: `200 OK` (success) or `500 Internal Server Error` (generic error).

Response body:
```
[
  {
    "id": 1,
    "question": "Quanto fa 4 + 4?",
    "answer": "Fa 8!",
    "state": "close",
    "score": 20.0
  },
  ...
]
```

Authorization (user role): teacher

### __Create a new homework__

URL: `/api/homeworks`

HTTP Method: POST.

Description: Create a new homework for a group of students.

Request body:
```
{
  "question": "Quanto fa 4 + 4?",
  "studentsIds": [5,7,20]
}
```

Response: `201 Created` (succes, with the created id), or `500 Internal Server Error` (generic error). If the request body is not valid, `422 Unprocessable Entity` (validation error).

Response body: __None__

Authorization (user role): teacher

### __Get a homework__

URL: `/api/homeworks/<id>`

HTTP Method: GET.

Description: Retrieve the homework represented by `<id>`.

Response: `200 OK` (success), `404 Not Found` (wrong id), or `500 Internal Server Error` (generic error).

Response body:
```
{
  "id": 1,
  "question": "Quanto fa 4 + 4?",
  "answer": "Fa 8!",
  "state": "close",
  "score": 20.0,
  "teacherId": 1,
  "group": [
    {
      "id": 2,
      "name": "Mario",
      "surname": "Rossi"
    },
    {
      "id": 3,
      "name": "Edoardo",
      "surname": "Cecchini"
    }
    ...
  ]
}
```

Authorization (user role): teacher, student

### __Grade a homework__

URL: `/api/homeworks/<id>/score`

HTTP Method: PATCH.

Description: Insert a score for the homework represented by `<id>`.

Request body:
```
{
  "score": 0
}
```

Response: `204 No content` (succes), `400 Bad Request` (no answer), `404 Not Found` (wrong id) or `500 Internal Server Error` (generic error). If the request body is not valid, `422 Unprocessable Entity` (validation error).

Response body: __None__

Authorization (user role): teacher

### __List all students__

URL: `/api/students`

HTTP Method: GET.

Description: Retrieve all students.

Response: `200 OK` (success) or `500 Internal Server Error` (generic error).

Response body:
```
[
  {
    "id": 1,
    "name": "Edoardo",
    "surname": "Cecchini",
    "email": "s339169@studenti.polito.it",
  },
  ...
]
```

Authorization (user role): teacher

### __List all students stats__

URL: `/api/students/stats`

HTTP Method: GET.

Description: Retrieve for all the students, how many open homework, how many closed homework, and the average score they got in the homework assigned by the current teacher.

Response: `200 OK` (success) or `500 Internal Server Error` (generic error). In case of success, returns an array of questions in JSON format (see below). Else, returns an error message.

Response body:
```
[
  {
    "id": 1,
    "name": "Edoardo",
    "surname": "Cecchini",
    "email": "s339169@studenti.polito.it"
    "openHomeworks": 5,
    "closeHomeworks": 20,
    "averageScore": 27.5
  },
  ...
]
```

Authorization (user role): teacher

### __List all open homeworks for a student__

URL: `/api/students/<id>/homeworks`

HTTP Method: GET.

Description: Retrieve all the open homeworks assigned to the student represented by `<id>`. 

Response: `200 OK` (success), `404 Not Found` (wrong id), or `500 Internal Server Error` (generic error).

Response body:
```
[
  {
    "id": 1,
    "question": "Quanto fa 4 + 4?",
    "answer": "Fa 8!",
    "teacherName": "Mario",
    "teacherSurname": "Polidori"
  },
  ...
]
```

Authorization (user role): student

### __Insert an answer for a homework__

URL: `/api/homeworks/<id>/answer`

HTTP Method: PATCH.

Description: Send an answer for the homework identified by `<id>`.

Request body: A JSON object representing the action.
```
{
  "answer": "Fa 8!"
}
```

Response: `204 No content` (success), `400 Bad Request` (homework close), `404 Not Found` (wrong id) or `500 Internal Server Error` (generic error). If the request body is not valid, `422 Unprocessable Entity` (validation error).

Response body: __None__

Authorization (user role): student

### __List stats for all closed homework of a student__

URL: `/api/students/<id>/homeworks/stats`

HTTP Method: GET.

Description: Retrieve the scores and the total average score for all the closed homeworks assigned to the student represented by `<id>`.

Response: `200 OK` (success), `404 Not Found` (wrong id) or `500 Internal Server Error` (generic error). In case of success, returns an array of questions in JSON format (see below). Else, returns an error message.

Response body:
```
{
  "homeworks": [
    {
      "id": 1,
      "question": "Quanto fa 4 + 4?",
      "answer": "Fa 8!",
      "state": "close",
      "teacherName": "Mario",
      "teacherSurname": "Polidori",
      "score": 28
    },
    ...
  ],
  "averageScore": 27.5
}
```

Authorization (user role): student

## Database Tables

- Table `users` - contains xx yy zz
- Table `something` - contains ww qq ss
- ...

## Main React Components

- `ListOfSomething` (in `List.js`): component purpose and main functionality
- `GreatButton` (in `GreatButton.js`): component purpose and main functionality
- ...

(only _main_ components, minor ones may be skipped)

## Screenshot

![Screenshot](./img/screenshot.jpg)

## Users Credentials

- username, password (plus any other requested info)
- username, password (plus any other requested info)
