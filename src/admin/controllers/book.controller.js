const Boom = require('@hapi/boom');
const service = require('../services/book.service');
const { create : createBook, update : updateBook } = require('../validations/book.validation');
const load = (request, h) => {
  try {
    const book = service.findById(request.params.bookId);
    if (book.length <= 0) {
      return h.response({
        status: 'fail',
        message: 'Buku tidak ditemukan'
      }).code(404);
    }
    return h.response({
      status: 'success',
      data: {
        book: book[0]
      }
    }).code(200);
  } catch (e) {
    return h.response(new Boom.Boom(Boom.boomify(e)));
  }
};
const list = (request, h) => {
  try {
    const books = service.find(request.query);
    return h.response({
      status: 'success',
      data: {
        books
      }
    }).code(200);
  } catch (e) {
    return h.response(new Boom.Boom(Boom.boomify(e)));
  }
};
const create = (request, h) => {
  try {
    const { error, value: v } = createBook.validate(request.payload);
    if (!error) {
      const bookId = service.save(v);
      return h.response({
        status: 'success',
        message: 'Buku berhasil ditambahkan',
        data: {
          bookId
        }
      }).code(201);
    }
    return h.response({
      status: 'fail',
      message: error.details[0].message
    }).code(400);
  } catch (e) {
    return h.response(new Boom.Boom(Boom.boomify(e)));
  }
};
const update = (request, h) => {
  try {
    const { error, value: v } = updateBook.validate(request.payload);
    if (!error) {
      const book = service.findById(request.params.bookId);
      if (book.length <= 0) {
        return h.response({
          status: 'fail',
          message: 'Gagal memperbarui buku. Id tidak ditemukan'
        }).code(404);
      }
      const update = service.update(request.params.bookId, v);
      return h.response({
        status: 'success',
        message: 'Buku berhasil diperbarui',
        data: update
      }).code(200);
    }
    return h.response({
      status: 'fail',
      message: error.details[0].message
    }).code(400);
  } catch (e) {
    return h.response(new Boom.Boom(Boom.boomify(e)));
  }
};
const remove = (request, h) => {
  try {
    const book = service.findById(request.params.bookId);
    if (book.length <= 0) {
      return h.response({
        status: 'fail',
        message: 'Buku gagal dihapus. Id tidak ditemukan'
      }).code(404);
    }
    service.remove(request.params.bookId);
    return h.response({
      status: 'success',
      message: 'Buku berhasil dihapus'
    }).code(200);
  } catch (e) {
    return h.response(new Boom.Boom(Boom.boomify(e)));
  }
};
module.exports = {
  load,
  list,
  create,
  update,
  remove
};
