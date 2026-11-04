const { comparePassword } = require("../helpers/bcrypt")
const { signToken } = require("../helpers/jwt")
const { User } = require("../models")

class AuthController {
    static async register(req, res, next) {
        try {
            const { username, email, password } = req.body

            if (!username || !email || !password) throw { name: "BadReq" }
            const newUser = await User.create({ username, email, password })

            res.status(201).json({
                message: "Succeed create new user",
                data: {
                    username: newUser.username,
                    email: newUser.email,
                }
            })

        } catch (error) {
            next(error)
        }
    }

    static async login(req, res, next) {
        try {
            const { email, password } = req.body
            if (!email || !password) throw { name: "BadReq" }

            const user = await User.findOne({
                where: {
                    email
                }
            })

            if (!user) throw { name: "LoginError" }

            if (!comparePassword(password, user.password)) throw { name: "LoginError" }

            // if email and password correct, store user information and create access token
            const payload = {
                id: user.id,
                email: user.email
            }

            const access_token = signToken(payload)

            res.status(200).json({
                access_token
            })


        } catch (error) {
            console.log(error);
            next(error)
        }
    }

    static async googleLogin(req, res, next) {
        try {
            const { OAuth2Client } = require('google-auth-library');
            const client = new OAuth2Client();
            const { token } = req.headers

            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID
            });
            const gPayload = ticket.getPayload();

            if(!gPayload.email_verified) throw {name: "LoginError"}

            // save user info (using findOrCreate)
            const [user, created] = await User.findOrCreate({
                where: { 
                    email: gPayload.email 
                },
                defaults: {
                    username: gPayload.name,
                    email: gPayload.email,
                    password: "google_password"
                },
            });

            const payload = {
                id: user.id,
                email: user.email
            }

            const access_token = signToken(payload)

            res.status(200).json({
                access_token
            })


        } catch (error) {
            console.log(error);
            next(error)

        }
    }
}

module.exports = AuthController