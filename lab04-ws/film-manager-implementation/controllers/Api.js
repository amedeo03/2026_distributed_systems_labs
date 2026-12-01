import * as utils from '../utils/writer.js';
import * as link from './link.js';
export function getFilmManager(req, res, next) {
  utils.writeJson(res, link.getFilmManager());
}
