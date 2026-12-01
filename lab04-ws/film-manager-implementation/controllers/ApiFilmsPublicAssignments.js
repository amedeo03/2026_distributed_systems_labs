import * as utils from '../utils/writer.js';
import * as filmService from '../service/FilmsService.js';
import * as link from './link.js';
export function assignReviewBalanced(req, res, next) {
  filmService.assignReviewBalanced()
    .then(function (response) {
      utils.writeJson(res, link.addToReview(response));
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
}
