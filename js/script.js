// Array to store all books
const myLibrary = [];

// Book constructor — a blueprint for creating book objects
function Book(title, author, pages, isRead) {
  this.id = crypto.randomUUID(); // gives each book a unique ID
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

// Prototype method — toggles read status between true/false
Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

// Creates a book object and adds it to the array
function addBookToLibrary(title, author, pages, isRead) {
  const book = new Book(title, author, pages, isRead);
  myLibrary.push(book); // push adds item to end of array
  displayBooks();
}

// Loops through the array and renders each book as a card
function displayBooks() {
  const grid = document.getElementById("libraryGrid");
  grid.innerHTML = ""; // clear the grid before re-rendering

  myLibrary.forEach((book) => {
    // Create a div for each book
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id; // link the card to the book object via id

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <button class="read-btn ${book.isRead ? "read" : "unread"}">
        ${book.isRead ? "✅ Read" : "❌ Not Read"}
      </button>
      <button class="remove-btn">🗑 Remove</button>
    `;

    // Toggle read status when button is clicked
    card.querySelector(".read-btn").addEventListener("click", () => {
      book.toggleRead();
      displayBooks();
    });

    // Remove book from array and re-render
    card.querySelector(".remove-btn").addEventListener("click", () => {
      const index = myLibrary.findIndex((b) => b.id === book.id);
      myLibrary.splice(index, 1);
      displayBooks();
    });

    grid.appendChild(card); // add the card to the page
  });
}

// Open the dialog when "+ New Book" is clicked
document.getElementById("newBookBtn").addEventListener("click", () => {
  document.getElementById("bookDialog").showModal();
});

// Close the dialog when "Cancel" is clicked
document.getElementById("cancelBtn").addEventListener("click", () => {
  document.getElementById("bookDialog").close();
  document.getElementById("bookForm").reset();
});

// Handle form submission
document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault(); // stops the page from reloading!
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;
  addBookToLibrary(title, author, pages, isRead);
  document.getElementById("bookDialog").close();
  document.getElementById("bookForm").reset();
});

// Add 2 sample books so the page isn't empty at start
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);