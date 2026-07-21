const jwt = require('jsonwebtoken');

exports.authenticate = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: "Need a authentication" })
    }
    try {
        const decoded = jwt.verify(token, process.env.secret_key);
        req.user = decoded;
        next();

    } catch (err) {
        return res.status(400).json({ message: "token is invalid" })
    }
}