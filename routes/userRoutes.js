const express = require("express");
const { userRegister, userLogin, deleteUser, getUser, getUserById, updateUser } = require("../controllers/userControllers");
const { authenticate } = require("../middleware/authenticate");
const { authorize } = require("../middleware/authorize");

const route = express.Router();

route.post('/register', userRegister);
route.post('/login', userLogin);
route.delete("/user/:id", authenticate, authorize('deepa'), deleteUser);
route.get("/users", getUser);
route.get("/user/:id", getUserById);
route.put("/user/:id",updateUser)

module.exports = route;