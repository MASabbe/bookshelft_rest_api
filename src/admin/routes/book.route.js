const controller = require('../controllers/book.controller');
const Routes = [
  {
    method: 'GET',
    path: '/books',
    handler: controller.list,
  }, {
    method: 'POST',
    path: '/books',
    handler: controller.create,
  }, {
    method: 'GET',
    path: '/books/{bookId}',
    handler: controller.load,
  }, {
    method: 'PUT',
    path: '/books/{bookId}',
    handler: controller.update,
  }, {
    method: 'DELETE',
    path: '/books/{bookId}',
    handler: controller.remove,
  }
];
module.exports = Routes;
