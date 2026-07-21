exports.authorize = (...names) => {
    return ((req, res, next) => {
        if (!names.includes(req.user.name)) {
            return res.json({ message: "Access denined" })
        };
        next();
    })
}