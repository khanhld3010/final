let bookArray = []


let book1 = new Book("12345", "Toán", "2000", 3, true);
let book2 = new Book("23456", "Văn", "1998", 5, true);
let book3 = new Book("37456", "Tiếng anh", "1999", 5, false);
bookArray.push(book1);
bookArray.push(book2);
bookArray.push(book3);


console.log(bookArray);

function updateTotalBook() {
    let targetUpdate = prompt("Nhập mã sách muốn thêm")
    for (let i = 0; i < bookArray.length; i++) {
        if (bookArray[i].bookId === targetUpdate) {
            let numberUpdate = +prompt("Nhập số lượng muốn thêm")
            bookArray[i].updateTotalBook(numberUpdate);
            break;
        } else {
            alert("không tìm thấy sách")
            return
        }
    }
    displayBook(bookArray)
}

function addNewBook() {
    let bookId
    do {
        bookId = prompt("nhập mã sách")
        if (!validateBooksId(bookId)) {
            alert("Mã sách không hợp lệ")
        }
    }while (validateBooksId(bookId) === false)


    // if (validateBooksId(bookId) === false) {
    //     alert("Mã sách không hợp lệ")
    //     return;
    // }

    let bookName = prompt("nhập tên sách")
    let bookYearOfPublish
    // if (validateYearOfPublish(bookYearOfPublish) === false) {
    //     return;
    // }
    do {
        bookYearOfPublish = prompt("nhập năm xuất bản")
        if (!validateYearOfPublish(bookYearOfPublish)) {
            alert("Năm không hợp lệ")
        }
    }while (validateYearOfPublish(bookYearOfPublish) === false)

    let bookTotalBooks = prompt("nhập số lượng")

    let newBook = new Book(bookId, bookName, bookYearOfPublish, bookTotalBooks, true)
    bookArray.push(newBook);
    displayBook(bookArray)
    //let bookStatus = prompt("nhập mã sách")
}

function validateBooksId(bookId) {
    if (bookId.length <= 5 && bookId.length >= 0 &&
            bookId[0] >= 1 && bookId[0] <= 5 &&
            bookId[1] >= 0 && bookId[1] <= 9 &&
            bookId[2] >= 0 && bookId[2] <= 9 &&
            bookId[3] >= 0 && bookId[3] <= 9 &&
            bookId[4] >= 0 && bookId[4] <= 9) {
        return true
    }
    return false
}

function validateYearOfPublish(bookYearOfPublish) {
    return bookYearOfPublish.length === 4;
}

function borrowBook() {
    let targetUpdate = prompt("Nhập mã sách muốn mượn")
    let findBook = null
    for (let i = 0; i < bookArray.length; i++) {
        if (bookArray[i].bookId === targetUpdate) {
            let numberUpdate = +prompt("Nhập số lượng muốn mượn")
            if (numberUpdate > bookArray[i].totalBooks) {
                alert("Không đủ số lượng sách")
                return;
            }
            bookArray[i].borrowBook(numberUpdate);
            findBook = bookArray[i]
            break;
        }
    }
    if (findBook == null) {
        alert("không tìm thấy sách")
    }
    displayBook(bookArray)
}

function findBookTotalBiggest() {
    let max = bookArray[0];
    for (let i = 0; i < bookArray.length; i++) {
        if (bookArray[i].totalBooks > max.totalBooks) {
            max = bookArray[i];
        }
    }
    let newArray = [];
    newArray.push(max);
    displayBook(newArray)
}


function displayBook(arr) {
    let tbody = document.getElementById("tbody");
    let results = ""
    for (let i = 0; i < arr.length; i++) {
        results += `<tr>
                       <td>${arr[i].bookId}</td>
                       <td>${arr[i].bookName}</td>
                       <td>${arr[i].yearOfPublisher}</td>
                       <td>${arr[i].totalBooks}</td>
                       <td>${arr[i].status}</td>
                    </tr>`;
    }
    tbody.innerHTML = results;
}

displayBook(bookArray)