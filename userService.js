const user=require('./user')

let users = []
 const findUser = (id) => {
    return users.find(user => user.id === id);
}
const printAllusers  =() =>{ 
    for (const i in users) {
   console.log(users[i])
}
}
const adduser =(id,name , kind)=>{
  const  u=new user(id,name,kind)
  users.push(u);
}
const deleteUser = (id) => {
    users = users.filter(user => user.id !== id);
};

const updatinguser=(id)=>{
   let user = findUser(id);
   if (user != undefined)
    user.changeStatus()
}
module.exports = { adduser, findUser, deleteUser, printAllusers, updatinguser };

    
