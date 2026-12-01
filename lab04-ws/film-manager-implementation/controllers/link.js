export function getFilmManager() {
  return {
    films: '/api/films/',
    privateFilms: '/api/films/private/',
    publicFilms: '/api/films/public/',
    invitedPublicFilms: '/api/films/public/invited',
    reviewAssignments: '/api/films/public/assignments',
    users: '/api/users/',
    usersAuthenticator: '/api/users/authenticator'
  };
}
export function addToFilm(response) {
  if (response == null) {
    return response;
  }

  if (Array.isArray(response)) {
    return response.map(function (film) {
      var basePath = film.private ? '/api/films/private/' : '/api/films/public/';
      var representation = {
        ...film,
        self: basePath + film.id
      };

      if (film.private == false) {
        representation.reviews = '/api/films/public/' + film.id + '/reviews';
      }

      return representation;
    });
  }

  var basePath = response.private ? '/api/films/private/' : '/api/films/public/';
  var representation = {
    ...response,
    self: basePath + response.id
  };

  if (response.private == false) {
    representation.reviews = '/api/films/public/' + response.id + '/reviews';
  }

  return representation;
}
export function addToUser(response) {
  if (response == null) {
    return response;
  }

  if (Array.isArray(response)) {
    return response.map(function (user) {
      return {
        ...user,
        self: '/api/users/' + user.id
      };
    });
  }

  return {
    ...response,
    self: '/api/users/' + response.id
  };
}
export function addToReview(response) {
  if (response == null) {
    return response;
  }

  if (Array.isArray(response)) {
    return response.map(function (review) {
      return {
        ...review,
        self: '/api/films/public/' + review.filmId + '/reviews/' + review.reviewerId
      };
    });
  }

  return {
    ...response,
    self: '/api/films/public/' + response.filmId + '/reviews/' + response.reviewerId
  };
}
