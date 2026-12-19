const express = require('express');
const mongoose = require('mongoose');

function createCrudRoutes(Model) {

    const router = express.Router();

    // CREATE ONE
    router.post('/', async (req, res) => {
        try {
            const data = await Model.create(req.body);

            res.status(201).json({
                message: "Added successfully",
                data
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    });

    // CREATE MANY
    router.post('/many', async (req, res) => {
        try {
            if (!Array.isArray(req.body) ||
                req.body.length === 0) {
                return res.status(400).json({
                    message: "Enter a valid JSON array"
                });
            }

            const data = await Model.insertMany(req.body);

            res.status(201).json({
                message: "Multiple records added",
                count: data.length,
                data
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    });

    // READ ALL
    router.get('/', async (req, res) => {
        try {
            const data = await Model.find();

            res.status(200).json({
                count: data.length,
                data
            });
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    });

    // READ BY ID
    router.get('/:id', async (req, res) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid ID"
                });
            }

            const data = await Model.findById(req.params.id);

            if (!data) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.json({ data });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    });

    // UPDATE
    router.put('/:id', async (req, res) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid ID"
                });
            }

            const data = await Model.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!data) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.json({
                message: "Updated successfully",
                data
            });

        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    });

    // DELETE
    router.delete('/:id', async (req, res) => {
        try {
            if (!mongoose.isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid ID"
                });
            }

            const data = await Model.findByIdAndDelete(
                req.params.id
            );

            if (!data) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.json({
                message: "Deleted successfully"
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    });

    return router;
}

module.exports = createCrudRoutes;