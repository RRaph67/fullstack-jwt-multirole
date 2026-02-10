import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1]
    if (!token) {
        return res.status(401).json({ msg: "Mohon login dahulu" })
    }

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decode) => {
        if (err) {
            return res.status(403).json({ msg: "Token tidak valid" })
        }
        req.userId = decode.userId
        req.role = decode.role
        next()
    })
}

export const adminOnly = (req, res, next) => {
    if (req.role !== "admin") {
        return res.status(403).json({ msg: "Akses Terlarang" })
    }
    next()
}
