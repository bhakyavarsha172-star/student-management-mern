const createCrudRoutes = require('./createCrudRoutes');
const Department = require('../models/Department');

module.exports = createCrudRoutes(Department);