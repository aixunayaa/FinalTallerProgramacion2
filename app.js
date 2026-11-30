const express = require('express');
const habitacionRoutes = require('./routes/habitacionRoutes');
const pokemonRoutes = require('./routes/pokemonRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

app.use('/api/v1/habitaciones', habitacionRoutes);
app.use('/api/v1/pokemon', pokemonRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
