// +++++++++++++++getter setter++++++++++
// class User {
//     constructor(email, password){
//         this.email = email;
//         this.password = password
//     }

//     get email(){
//         return this.email.toUpperCase()
//     }
// set email(value){
//      this._email = value
// }



//     get password(){
// return this._password.toUpperCase()
//     }

//     set password(value){
// this._password = value.toUpperCase()
//     }

// }
// const hitesh = new User("h@hitesh.ai", "abc")
// console.log(hitesh.password);

// ++++++++++++++++++++below used rarely++++++++++++++++++
const User = {
    _emaail: "h@hc.com",
    _password: "abc",

    get email(){
return this._email.toUpperCase

    },

set email(value){
    this._email = value
}
}
// ++++++++++++++++closer and lexicals scooping++++++++++++++++++++++++++++++++

// learn from chatgpt 
