const books = [
  { title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", year: 1943 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "Moby Dick", author: "Herman Melville", year: 1851 },
];

localStorage.setItem("books", JSON.stringify(books));

const storedStringBooks = localStorage.getItem("books");
const storedParseBooks = JSON.parse(storedStringBooks);

const list = document.createElement("ul");

storedParseBooks.forEach((book) => {
  const item = document.createElement("li");
  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = "Supprimer";

  item.innerHTML = `<strong>${book.title}</strong>, ${book.author}, <em>${book.year}</em>`;

  item.appendChild(deleteButton);
  list.appendChild(item);

  deleteButton.addEventListener("click", () => {
    item.remove();
    localStorage.removeItem(book);
  });
});

document.body.appendChild(list);
