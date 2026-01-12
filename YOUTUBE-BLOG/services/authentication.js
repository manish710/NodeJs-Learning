const JWT = require("jsonwebtoken");

const secret = "$uperM@n#357";

function createTokenForUser(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageURL: user.profileImageURL,
        role: user.role,
    };
    const token = JWT.sign(payload, secret, {
        expiresIn:'1h'
    });
    return token;
}

function validateToken(token) {
    if(!token)
        return "";
    console.log("validateToken : ", token);
    const payload= JWT.verify(token,secret);
    return payload;
}

module.exports = {
    createTokenForUser,
    validateToken,
} 