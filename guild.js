const title = document.querySelector("#library-title");
const description = document.querySelector("#library-description");
const link = document.querySelector("#library-link");
const booksList = document.querySelector("#books");

title.textContent = "Моя библиотека";
title.classList.add("ready");

link.textContent = "Посмотреть книги";
link.href = "#books";

const books = [
  { title: "Хоббит", author: "Толкин" },
  { title: "Ведьмак", author: "Анджей Сапковский" },
  { title: "Алиса в Стране чудес", author: "Кэрролл" }
];

booksList.replaceChildren();

books.forEach(book => {
  const card = document.createElement("article");
  card.classList.add("hero-card");

  const heading = document.createElement("h3");
  heading.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  card.append(heading, author);
  booksList.append(card);
});