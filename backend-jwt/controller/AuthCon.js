import User from "../models/UserModel.js"
import argon2 from "argon2"
import jwt from 'jsonwebtoken'

// REGISTER
export const Register = async (req, res) => {
    const { name, email, password, confPassword, role } = req.body
    if (password !== confPassword) {
        return res.status(400).json({ msg: "Password dan Confirm Password tidak sesuai" })
    }
    try {
        const hashPw = await argon2.hash(password)
        await User.create({
            name,
            email,
            password: hashPw,
            role:role || 'user'
        })
        res.json({ msg: "Sukses Register" })
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: err })

    }
}

// LOGIN
export const Login = async (req, res) => {
    try {
        const user = await User.findOne({
            where: {
                email: req.body.email
            }
        })
        if (!user) return res.status(404).json({ msg: "Email tidak ditemukan" })
        const match = await argon2.verify(user.password, req.body.password)
        if (!match) return res.status(400).json({ msg: "Password Salah" })

        const accessToken = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        )
        const refreshToken = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '1d' }
        )

        user.refreshToken = refreshToken
        await user.save()

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        res.status(200).json({ accessToken })
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error - Login" })
    }
}

// REFRESH TOKEN
export const refreshToken = async (req, res) => {
    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) return res.sendStatus(401)
    const user = await User.findOne({ where: { refreshToken: refreshToken } })
    if (!user) return res.sendStatus(403)
    jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
        if (err) return res.sendStatus(403)

        const accessToken = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        )
        res.status(200).json({ accessToken })
    })
}

// LOGOUT
export const Logout = async (req, res) => {
    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) return res.sendStatus(204)

    const user = await User.findOne({ where: { refreshToken: refreshToken } })
    if (!user) return res.sendStatus(204)

    user.refreshToken = null
    await user.save()

    res.clearCookie("refreshToken")
    res.status(200).json({ msg: "Sukses Logout" })
}

// ME
export const Me = async (req, res) => {
    try {
        const user = await User.findOne({
            attributes: ['id', 'name', 'email', 'role'],
            where: {
                id: req.userId
            }
        })
        if (!user) return res.status(404).json({ msg: 'User not found' })
        res.json({ user })
    } catch (err) {
        res.status(500).json({ msg: "Server error - Me" })

    }
}