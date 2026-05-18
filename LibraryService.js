const Book = require('./Book')
let books = []
 const findBook = (id) => {
    return books.find(book => book.bookCode === id);
}
const printAllBook  =() =>{ 
    for (const i in books) {
   console.log(books[i])
}
}
const addBook =(name , kind)=>{
  const  b=new Book(name,kind)
  books.push(b)
}
const deleteBook = (id) => {
    books = books.filter(book => book.bookCode !== id);
};

const updatingBook=(id)=>{
   let book = findBook(id);
   if (book != undefined)
    book.changeStatus()
}

 module.exports = { addBook, findBook, deleteBook, printAllBook, updatingBook };   
