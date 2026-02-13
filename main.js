const myLibrary = [];

bookSection = document.getElementById("bookSection");

const addBookButton = document.querySelector(".buttonBook")

addBookButton.addEventListener("click", buttonClick);


bookSection.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-btn")) {
        const id = event.target.dataset.id;
        removeBook(id);
    }
});


function buttonClick(event) {
    
    event.preventDefault();

    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");
    const pagesInput = document.getElementById("pages");

    addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value);
    renderBooks();
    titleInput.value = "";
    authorInput.value = "";
    pagesInput.value = "";
}

function renderBooks() {

    bookSection.innerHTML = "";

    for (let i = 0; i < myLibrary.length; i++){
        let book = myLibrary[i];
        let card = document.createElement("div");

        card.classList.add("book-card");

        card.innerHTML = `
            <h3>Title: ${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <button class="remove-btn" data-id="${book.id}">Remove</button>
            `
            bookSection.appendChild(card);
    }
}

function Book(title, author, pages) {
  // the constructor of the main book object
  // title {string}-title of book
  //author {string}- the author of the book
  //pages {number}- the number of pages
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages) {
  //add a book to the library after creating the book
  // title {string}-title of book
  //author {string}- the author of the book
  //pages {number}- the number of pages

  const currentBook = new Book(title, author, pages);
  myLibrary.push(currentBook);
}

function removeBook(id) {
    const index = myLibrary.findIndex(book => book.id === id);

    if (index !== -1) {
        myLibrary.splice(index, 1);
        renderBooks();
    }
}
