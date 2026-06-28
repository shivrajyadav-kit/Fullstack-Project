const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next){

    const token = req.headers.token;

    if(!token){
        res.status(403).send({
            message:"You are not looged In"
        });

        return;
    }

    const decoded = jwt.verify(token, "shivraj0109")
    const username = decoded.username;

    if(!username){
        res.status(403).res.json({
                message:"malformed token"
            })

        return;

    }

    req.username = username;
    next();

}

module.exports = {authMiddleware}