const Joi = require('joi');

const createUser = {
    body: Joi.object().keys({
        email: Joi.string().required().email(),
        password: Joi.string().required().min(8),
        name: Joi.string().required(),
        role: Joi.string().valid('user', 'admin'),
    }),
};

const getUser = {
    params: Joi.object().keys({
        userId: Joi.number().integer().required(),
    }),
};

const updateUser = {
    params: Joi.object().keys({
        userId: Joi.number().integer().required(),
    }),
    body: Joi.object()
        .keys({
            email: Joi.string().email(),
            password: Joi.string().min(8),
            name: Joi.string(),
        })
        .min(1),
};

const deleteUser = {
    params: Joi.object().keys({
        userId: Joi.number().integer().required(),
    }),
};

module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser,
};
