const { nanoid } = require('nanoid');
const Books = require('../models/book.model');
const findById = (id) => Books.filter((v)=> v.id === id);
const find = (query) => {
  const { name, reading, finished } = query;
  let filteredBooks = [...Books];
  if (name) {
    filteredBooks = filteredBooks.filter((v)=> v.name.toLowerCase().includes(name.toLowerCase()));
  }
  if (reading) {
    filteredBooks = filteredBooks.filter((v)=> v.reading === (reading === '1'));
  }
  if (finished) {
    filteredBooks = filteredBooks.filter((v)=> v.finished === (finished === '1'));
  }
  return filteredBooks.map((v) => ({
    id: v.id,
    name: v.name,
    publisher: v.publisher
  }));
};
const save = (data) => {
  const newBook = {
    id: nanoid(16),
    ...data,
    finished: data.pageCount === data.readPage,
    insertedAt: new Date().toISOString(),
    updatedAt: null
  };
  Books.push(newBook);
  return newBook.id;
};
const update = (id, data) => {
  const book = findById(id)[0];
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = data;
  const updatedAt = new Date().toISOString();
  Object.assign(book, { name, year, author, summary, publisher, pageCount, readPage, reading, updatedAt });
  return book;
};
const remove = (id, h) => {
  const index = Books.findIndex((v)=> v.id === id);
  if (index === -1) {
    return h.response({
      status: 'fail',
      message: 'Buku gagal dihapus. Id tidak ditemukan'
    }).code(404);
  }
  Books.splice(index, 1);
  return true;
};
module.exports = {
  findById,
  find,
  save,
  update,
  remove,
};
