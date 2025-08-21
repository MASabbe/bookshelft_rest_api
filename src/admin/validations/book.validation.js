const Joi = require('joi');

module.exports = {
  create: Joi.object({
    name: Joi.string().required().trim().messages({
      'any.required': 'Gagal menambahkan buku. Mohon isi nama buku',
      'string.empty': 'Gagal menambahkan buku. Mohon isi nama buku'
    }),
    year: Joi.number().integer().required().messages({
      'any.required': 'Tahun harus diisi',
      'number.base': 'Tahun harus berupa angka',
      'number.integer': 'Tahun harus berupa bilangan bulat'
    }),
    author: Joi.string().required().trim().messages({
      'any.required': 'Penulis harus diisi',
      'string.empty': 'Penulis harus diisi'
    }),
    summary: Joi.string().required().trim().messages({
      'any.required': 'Ringkasan harus diisi',
      'string.empty': 'Ringkasan harus diisi'
    }),
    publisher: Joi.string().required().trim().messages({
      'any.required': 'Penerbit harus diisi',
      'string.empty': 'Penerbit harus diisi'
    }),
    pageCount: Joi.number().integer().required().messages({
      'any.required': 'Jumlah halaman harus diisi',
      'number.base': 'Jumlah halaman harus berupa angka',
      'number.integer': 'Jumlah halaman harus berupa bilangan bulat'
    }),
    readPage: Joi.number().integer().max(Joi.ref('pageCount')).required().messages({
      'any.required': 'Jumlah halaman dibaca harus diisi',
      'number.base': 'Jumlah halaman dibaca harus berupa angka',
      'number.integer': 'Jumlah halaman dibaca harus berupa bilangan bulat',
      'number.max': 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
    }),
    reading: Joi.boolean()
  }),
  update: Joi.object({
    name: Joi.string().required().trim().messages({
      'any.required': 'Gagal memperbarui buku. Mohon isi nama buku',
      'string.empty': 'Gagal memperbarui buku. Mohon isi nama buku'
    }),
    year: Joi.number().integer(),
    author: Joi.string().trim(),
    summary: Joi.string().trim(),
    publisher: Joi.string().trim(),
    pageCount: Joi.number().integer(),
    readPage: Joi.number().integer().max(Joi.ref('pageCount')).messages({
      'number.max': 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
    }),
    reading: Joi.boolean()
  })
};
