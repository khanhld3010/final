function Book(bookId, bookName, yearOfPublisher, totalBooks,status) {
    this.bookId = bookId;
    this.bookName = bookName;
    this.yearOfPublisher = yearOfPublisher;
    this.totalBooks = totalBooks;
    this.status = status;


    this.updateTotalBook = function (number){
        this.totalBooks += number;
        if (this.totalBooks <= 0){
            this.status = false;
        }
    }
    this.borrowBook = function (number){
        this.totalBooks -= number;
        if (this.totalBooks <= 0){
            this.status = false;
        }
    }
}