import Ajv from 'ajv';
import addFormats from 'ajv-formats';

import filmSchema from '../json-schemas/film_schema.json' with { type: 'json' };
import userSchema from '../json-schemas/user_schema.json' with { type: 'json' };
import reviewSchema from '../json-schemas/review_schema.json' with { type: 'json' };

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validateFilm = ajv.compile(filmSchema);
const validateUser = ajv.compile(userSchema);
const validateReview = ajv.compile(reviewSchema);

export {
  validateFilm,
  validateUser,
  validateReview
};