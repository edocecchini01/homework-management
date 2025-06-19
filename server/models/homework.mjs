function Homework(id, question, answer, state = "open", score = null, teacherId){
    this.id = id;
    this.question = question;
    this.answer = answer;
    this.state = state;
    this.score = score;
    this.teacherId = teacherId;
}

export { Homework };