import * as utils from '../utils/writer.js';
import * as userService from '../service/UsersService.js';
import * as link from './link.js';
export function getSingleUser(req, res, next) {
  userService.getUserById(req.params.userId)
    .then(function (response) {
      if(!response){
        utils.writeJson(res, response, 404);
     } else {
       utils.writeJson(res, link.addToUser(response));
    }
    })
    .catch(function (response) {
      utils.writeJson(res, {errors: [{ 'param': 'Server', 'msg': response }],}, 500);
    });
}
