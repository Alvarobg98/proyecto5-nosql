const express = require('express');
const {connect} = require('./Utils/db')

connect();

const PORT = 3000;
const server = express();

server.use(express.json());

const movieRoutes = require('./Routes/movie.routes');

server.use('/', movieRoutes);

server.listen(PORT, () => {
  console.log(`Server running in <http://localhost>:${PORT}`);
});