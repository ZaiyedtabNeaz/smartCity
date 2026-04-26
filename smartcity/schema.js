const Joi = require("joi");

module.exports.reportSchema = Joi.object({
  report: Joi.object({
    title: Joi.string()
      .regex(/^[a-zA-Z\s]+$/)
      .required()
      .messages({
        "string.pattern.base": "Title should contain letters and spaces only",
      }),

    description: Joi.string().required(),

    status: Joi.string()
      .valid("Pending", "In Progress", "Resolved")
      .default("Pending"),

    createdAt: Joi.date().default(() => new Date()),

    image: Joi.string(),

    country: Joi.string()
      .regex(/^[a-zA-Z\s]+$/)
      .required()
      .messages({
        "string.pattern.base": "Country should contain letters and spaces only",
      }),

    state: Joi.string()
      .regex(/^[a-zA-Z\s]+$/)
      .required()
      .messages({
        "string.pattern.base": "State should contain letters and spaces only",
      }),

    address: Joi.string().required(),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required(),
  }).required(),
});
