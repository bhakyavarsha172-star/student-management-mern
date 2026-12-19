const createCrudRoutes = require('./createCrudRoutes');
const Parent = require('../models/Parent');

module.exports = createCrudRoutes(Parent);