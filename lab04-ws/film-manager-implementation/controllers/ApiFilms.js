import { validateFilm } from './validator.js';
import * as link from './link.js';

import * as utils from '../utils/writer.js';
import * as filmService from '../service/FilmsService.js';
export function createFilm(req, res, next) {
  if (!validateFilm(req.body)) {
    return utils.writeJson(
      res,
      { errors: validateFilm.errors },
      400
    );
  }

  var film = req.body;
  var owner = req.user.id;
  filmService.createFilm(film, owner)
    .then(function (response) {
      utils.writeJson(res, link.addToFilm(response), 201);
    })
    .catch(function (response) {
      utils.writeJson(res, { errors: [{ 'param': 'Server', 'msg': response }], }, 500);
    });
}
