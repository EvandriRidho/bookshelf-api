const Hapi = require('@hapi/hapi');
const routes = require('./routes.js');

const init = async () => {

  const server = Hapi.server({
    port: 9000,
    host: 'localhost',
    routes: {
      cors: { origin: ['*'] },
      payload: {
        parse: true,
        allow: 'application/json',
      },
    },
  });


  server.route(routes);


  await server.start();
  console.log('Server running on %s', server.info.uri);
};

init();