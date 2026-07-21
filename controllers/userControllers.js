const userModel = require("../models/userModels");
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");

const userRegister = async (req, res) => {
    try {
        const { first_name,
            last_name,
            email,
            phone_no,
            address,
            password } = req.body;

        if (!first_name || !last_name || !email || !phone_no || !address || !password) {
            return res.status(400).json({ message: "Enter all details" })
        }
        const isAlreadyExist = await userModel.findOne({ email: email });
        if (isAlreadyExist) {
            return res.status(409).json({ message: "Email already exist" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            first_name,
            last_name,
            email,
            phone_no,
            address,
            password: hashedPassword
        }

        const addUser = new userModel(newUser);
        await addUser.save();
        return res.status(201).json({ message: "User registered successfully", data: newUser })

    } catch (err) {
        return res.status(500).json({ message: `Something went wrong ${err.message}` })
    }
}

const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(404).json({ message: "Provide all credentials" })
        }
        const emailExist = await userModel.findOne({ email: email });
        if (!emailExist) {
            return res.status(404).json({ message: "User not registered.Please register" })
        }

        const passwordCheck = await bcrypt.compare(password, emailExist.password);

        if (!passwordCheck) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        const token = jwt.sign({ id: emailExist._id, name: emailExist.first_name }, process.env.secret_key, { expiresIn: '1hr' })

        return res.status(200).json({ token: token, message: "Login successfully" })
    } catch (err) {
        return res.status(500).json({ message: "Something went wrong with login", error: err.message })
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(404).json({ message: "Id not found" });
        }
        const deletedUser = await userModel.findByIdAndDelete({ _id: id });
        if (!deletedUser) {
            return res.status(400).json({ message: "User not found" })
        }
        return res.status(200).json({ message: "Deleted successfully" })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

const getUser = async (req, res) => {
    try {
        const users = await userModel.find();
        if (!users) {
            return res.status(404).json({ message: "no user found" })
        }
        return res.status(200).json({ data: users })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}


const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(404).json({ message: "Id not found" })
        }
        const user = await userModel.findOne({ _id: id });
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        return res.status(200).json({ message: "user found", dats: user })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedUser = req.body;

        const dataUpdate = await userModel.findByIdAndUpdate(id, updatedUser, { new: true, runValidators: true });
        if (!dataUpdate) {
            return res.status(400).json({ message: "Not updated" })
        }

        return res.status(200).json({ message: "User updated", data: dataUpdate });

    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { userRegister , userLogin, deleteUser, getUser, getUserById ,updateUser}