import jwt from 'jsonwebtoken'

export const signToken = (userId) => {
    return jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    })
}

export const veriifyToken = (token) => {
    return jwt.veriify(token, process.env.JWT_SECRET)
}