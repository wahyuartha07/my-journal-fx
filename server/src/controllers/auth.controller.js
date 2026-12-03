import bcrypt from 'bcryptjs'
import { prisma } from '../lib/prisma.js'
import { AppError } from '../utils/AppError.js'
import { signToken } from '../utils/jwt.js'

const toPublicUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
});

export const register = async (req, res) => {
    const { name, password } = req.body;
    const email = req.body.email.toLowerCase();

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
        throw new AppError(400, 'Validation failed', {
            email: ['Email is already registered'],
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: { name, email, password: hashedPassword },
    });

    res.status(201).json({
        message: 'Registered successfully',
        data: { user: toPublicUser(user) },
        token: signtToken(user.id)
    });
};

export const login = async (req, res) => {
    const email = req.body.email.toLowerCase()

    const user = await prisma.user.findUnique({ where: { email } })

    const isPasswordValid = user
        ? await bcrypt.compare(req.body.password, user.password)
        : false

    if (!isPasswordValid) {
        throw new AppError(401, 'Invalid email or password')
    }

    res.json({
        message: 'Logged in successfully',
        data: {
            user: toPublicUser(user),
            token: signToken(user.id)
        }
    })
}

export const getMe = (req, res) => {
  res.json({
    message: 'OK',
    data: { user: toPublicUser(req.user) },
  });
};