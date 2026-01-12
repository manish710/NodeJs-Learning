const { validateToken } = require("../services/authentication");

// Using Cookie Parser -> search on google for cookie parser for NPM package
function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        const tokenCookieValue = req.cookies[cookieName];
        console.log("tokenCookieValue",tokenCookieValue);
        if(!tokenCookieValue) {
            console.log("tokenCookieValue IN IF",tokenCookieValue);
            next();
        }

        try {
            const userPayload = validateToken(tokenCookieValue);
            req.user = userPayload;
        } catch(error) {
            console.log("tokenCookieValue IN CATCH: ",error);
        }

        next();
    };
}

module.exports = {
    checkForAuthenticationCookie,
};