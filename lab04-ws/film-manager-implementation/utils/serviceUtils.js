import db from '../components/db.js';
import Film from '../components/film.js';
import User from '../components/user.js';
import Review from '../components/review.js';
import bcrypt from 'bcrypt';


import * as constants from './constants.js';


/**
 * Service Utility functions
 */
export function getFilmPagination(pageNo) {
    var pageNumber = parseInt(pageNo);
    if (isNaN(pageNumber)) pageNumber = 1;
    var size = parseInt(constants.ELEMENTS_IN_PAGE);
    var limits = [];
    if (pageNo == null) {
        pageNumber = 1;
    }
    limits.push(size * (pageNumber - 1));
    limits.push(size);
    return limits;
}
export function createFilm(row) {
    var privateFilm = (row.private === 1) ? true : false;
    var favoriteFilm;
    if (row.favorite == null) favoriteFilm = undefined;
    else favoriteFilm = (row.favorite === 1) ? true : false;
    return new Film(row.fid, row.title, row.owner, privateFilm, row.watchDate, row.rating, favoriteFilm);
}

/**
 *  Review Utility functions
 */
export function getReviewPagination(pageNo, filmId) {
    var pageNumber = parseInt(pageNo);
    if (isNaN(pageNumber)) pageNumber = 1;
    var size = parseInt(constants.ELEMENTS_IN_PAGE);
    var limits = [];
    limits.push(filmId);
    limits.push(filmId);
    if (pageNo == null) {
        pageNumber = 1;
    }
    limits.push(size * (pageNumber - 1));
    limits.push(size);
    return limits;
}
export function createReview(row) {
    var completedReview = (row.completed === 1) ? true : false;
    return new Review(row.fid, row.rid, completedReview, row.reviewDate, row.rating, row.review);
}

/**
 * User Utility functions
 */
export function createUser(row) {
    const id = row.id;
    const name = row.name;
    const email = row.email;
    const hash = row.hash;
    return new User(id, name, email, hash);
}
export function checkPassword(user, password) {
    let hash = bcrypt.hashSync(password, 10);
    return bcrypt.compareSync(password, user.hash);
}

/**
 * Retrieve a user by her email
 * 
 * Input:
 * - email: email of the user
 * Output:
 * - the user having the specified email
 * 
 */
export function getUserByEmail(email) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM users WHERE email = ?";
        db.all(sql, [email], (err, rows) => {
            if (err) {
                reject(err);
            }
            else if (rows.length === 0) {
                resolve(undefined);
            }
            else {
                const user = createUser(rows[0]);
                resolve(user);
            }
        });
    });
}
