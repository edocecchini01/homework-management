function User(id, name, surname, email, password, salt, role){
    this.id = id;
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.password = password;
    this.salt = salt;
    this.role = role;
}

export { User };