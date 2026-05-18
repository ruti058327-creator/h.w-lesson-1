class Book {
      static id=0;
    constructor( name , kind) {
        Book.id++;
        this.bookCode = Book.id;
        this.name = name;
        this.kind=kind ;
        this.isBorrowed=false ;

    }
}
// בתוך ה-Class Book
changeStatus =() =>{
    this.isBorrowed = !this.isBorrowed; 
}


module.exports = Book;