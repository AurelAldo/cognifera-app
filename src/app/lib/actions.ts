"use server";

let books = [
  { id: 1, title: "Research on Renewable Energy" },
  { id: 2, title: "AI for Education" },
  { id: 3, title: "Digital Publishing Systems" },
];

export async function getBooks() {
  return books;
}

export async function deleteBookAction(bookId: number) {
  books = books.filter((book) => book.id !== bookId);
}
