import User from '../models/UserModel.js'
import argon2 from 'argon2'

// CRUD USERS
export const getUser = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email'],
        })
        res.status(200).json(users)
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error - Get User' })
    }
}

export const getUserById = async (req, res) => {
    try {
        const users = await User.findOne({
            attributes: ['id', 'name', 'email'],
            where: {
                id: req.params.id
            }
        })
        res.status(200).json(users)
    } catch (err) {
        res.status(500).json({ msg: 'Server error - Get User By Id' })
    }
}

export const createUser = async (req, res) => {
    const { name, email, password, confPassword, role } = req.body
    if (password !== confPassword) return res.status(401).json({ msg: 'Password dan Confirm Pasword tidak sesuai' })
    const hashPw = await argon2.hash(password)
    try {
        await User.create({
            name:name,
            email:email,
            password:hashPw,
            role:role,
        })
        res.status(200).json({msg:'Sukses create users'})
    } catch (err) {
        res.status(500).json({ msg: err })
    }
}

export const updateUserId = async (req, res) => {
    const user = await User.findOne({
        where: {
            id:req.params.id
        }
    })
    if (!user) return res.status(404).json({ msg: 'User not found' })
    const { name, email, password, confPassword, role } = req.body
    let hashPw
    if (password === '' || password === null) {
        hashPw=user.password
    } else {
        hashPw = await argon2.hash(password)
    }
    if (password !== confPassword) {
        return res.status(401).json({ msg: 'Password dan Confirm Pasword tidak sesuai' })
    }
    try {
        await User.update({
            name: name,
            email: email,
            password: hashPw,   // ✅ gunakan hashPw, bukan password plain
            role: role,
        }, {
            where: {
                id: user.id
            }
        })
        res.status(200).json({ msg: 'Sukses update users' })
    } catch (err) {
        res.status(500).json({ msg: 'Server error - Update Users' })

    }
}

export const deleteUserId = async (req, res) => {
    const user = await User.findOne({
        where: {
            id:req.params.id
        }
    })
    if (!user) return res.status(404).json({ msg: 'User not found' })
    try {
        await User.destroy({
            where: {
                id:user.id
            }
        })
        res.status(200).json({ msg: 'Sukses delete users' })
    } catch (err) {
        res.status(500).json({ msg: 'Server error - Delete Users' })
    }
}
