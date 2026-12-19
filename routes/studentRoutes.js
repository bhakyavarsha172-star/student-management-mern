const createCrudRoutes = require('./createCrudRoutes');
const Student = require('../models/Student');

module.exports = createCrudRoutes(Student);