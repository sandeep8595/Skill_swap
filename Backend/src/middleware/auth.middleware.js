const jwt = require('jsonwebtoken')


async function authUser(req, res, next) {


    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({
                message: "Unauthrized Plese Login first"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = decoded.id;

        next();
    }catch(err){
        console.error("Login Error",err);
        return res.status(401).json({
            message:"User Invailid",
        })
    }
}

module.exports = {authUser}