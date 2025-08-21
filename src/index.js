'use strict';
const { ENV, HOST, PORT } = require('./configs');
const Hapi = require('@hapi/hapi');
const Qs = require('qs');
const routes = require('./app.route');
const init = async () => {
  const options = {
    port: PORT,
    host: HOST,
    query: {
      parser: (query) => Qs.parse(query)
    },
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  };
  if (ENV !== 'production') {
    options.debug = {
      request: ['error']
    };
  }
  const server = Hapi.server(options);
  server.route(routes);
  await server.start();
  console.log('Server running on %s', server.info.uri);
};
process.on('unhandledRejection', (err) => {
  console.log(err);
  process.exit(1);
});

init();
