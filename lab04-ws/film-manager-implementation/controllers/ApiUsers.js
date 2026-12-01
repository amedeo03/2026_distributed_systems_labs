import * as utils from '../utils/writer.js';
import * as userService from '../service/UsersService.js';
import * as link from './link.js';
export function getUsers(req, res, next) {
  userService.getUsers()
    .then(function (response) {
      utils.writeJson(res, link.addToUser(response));
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
}
