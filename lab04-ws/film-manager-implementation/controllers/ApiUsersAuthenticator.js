import * as utils from '../utils/writer.js';
import * as userService from '../service/UsersService.js';
import * as link from './link.js';
export function authenticateUser(req, res, next) {
  userService.authenticateUser(req, res, next)
    .then(function (response) {
      utils.writeJson(res, link.addToUser(response), 200);
    })
    .catch(function (err) {
      if(err === 'NO_USER') {
        utils.writeJson(res, { message: 'Unauthorized access.' }, 401);
      }
      else {
          utils.writeJson(res, { errors: [{ 'param': 'Server', 'msg': err }], }, 500);
      }
    });
}
