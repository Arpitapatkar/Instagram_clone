const Joi = require("joi");

exports.signup = Joi.object({
  username: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

exports.login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
