const createCrudRoutes = require('./createCrudRoutes');
const Staff = require('../models/Staff');

module.exports = createCrudRoutes(Staff);