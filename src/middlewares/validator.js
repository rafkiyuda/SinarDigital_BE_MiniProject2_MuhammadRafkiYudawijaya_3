const Joi = require('joi');
const response = require('../utils/response');

const schemas = {
    author: Joi.object({
        name: Joi.string().required(),
        bio: Joi.string().optional(),
        birthDate: Joi.date().iso().required(),
    }),
    book: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().optional(),
        publishDate: Joi.date().iso().required(),
        authorId: Joi.number().integer().required(),
    }),
};

const validate = (schemaType) => {
    return (req, res, next) => {
        const { error } = schemas[schemaType].validate(req.body);
        if (error) {
            // If validation fails and a file was uploaded, remove it
            if (req.file && require('fs').existsSync(req.file.path)) {
                require('fs').unlinkSync(req.file.path);
            }
            return response(400, null, error.details[0].message, res);
        }
        next();
    };
};

module.exports = validate;
