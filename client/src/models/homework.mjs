function Homework(id, question, answer = null, state = "open", score = null, teacherId = null){
    this.id = id;
    this.question = question;
    this.answer = answer;
    this.state = state;
    this.score = score;
    this.teacherId = teacherId;
}

export { Homework };