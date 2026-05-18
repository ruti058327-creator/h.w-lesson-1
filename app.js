const readline = require('readline');
const bookService = require('./LibraryService'); 
const userService = require('./userService');  


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
bookService.addBook("The Hobbit", "Fantasy");
userService.adduser(1, "Yossi", "Fantasy");

console.log("--- Welcome to the Library System ---");

rl.question("Enter Book ID to borrow: ", (bookId) => {
    rl.question("Enter User ID: ", (userId) => {
        let book = bookService.findBook(parseInt(bookId));
        let user = userService.findUser(parseInt(userId));

        if (book && user) {
            bookService.updatingBook(book.bookCode);
            userService.updatinguser(user.id);
            
            console.log("Success! Borrowing complete.");
            console.log("Updated Book Status:", book);
            console.log("Updated User Status:", user);
        } else {
            console.log("Error: Book or User not found.");
        }

        rl.close();
    });
});





