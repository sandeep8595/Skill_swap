const userModel = require('../models/auth.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')


async function userRegister(req, res) {
    try {
        const { name, username, email, password, skillsOffered = [], skillsWanted = [], location = "", bio = "", avatar = "" } = req.body;


        if (!name || !username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const isUserAlreadyExits = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        })
        if (isUserAlreadyExits) {
            return res.status(409).json({
                message: "User is already exits"
            })
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            username,
            email,
            password: hash,
            skillsOffered,
            skillsWanted,
            location,
            bio,
            avatar
        })

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }

        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        res.status(201).json({
            message: "User created sucessfully",
            userData: {
                name: user.name,
                username: user.username,
                email: user.email,
            }
        })

    } catch (err) {
        console.log("Register Error: ", err)
        return res.status(500).json({

            message: "Internal Server Error"
        })

    }

}

async function userLogin(req, res) {

    try {
        const { username, email, password } = req.body;

        console.log("REQ BODY:", req.body);

        if ((!username && !email) || !password) {
            return res.status(400).json({
                message: "Plese Enter username or email and password"
            })
        }

        const user = await userModel.findOne({
            $or: [
                { username: username?.toLowerCase().trim() },
                { email: email?.toLowerCase().trim() }
            ]
        })

        if (!user) {
            return res.status(401).json({
                message: "Invalid email/username or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email/username or password"
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        res.status(200).json({
            message: "User logged",
            userData: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email

            }

        })
    } catch (err) {
        console.log("User Invailid")
        return res.status(500).json({
            message: "Internal server Error"
        })

    }

}

async function userLogOut(req, res) {
    try {

        const user = await userModel.findById(req.userId).select("name username email");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        })

        return res.status(200).json({

            message: `${user.username} logged out successfully`,
            loggedOutUser: user
        })
    } catch (err) {
        console.error("Logout Error")
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

module.exports = { userRegister, userLogin, userLogOut }