const prisma = require("../config/prisma");

async function findById(id) {
    return prisma.user.findUnique({
        where: {
            id,
        },
         select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        },
    });
}

async function findByEmail(email) {
    return prisma.user.findUnique({
        where: {
            email,
        },
    });
}

async function create(user) {
    return prisma.user.create({
        data: user,
    });
}

module.exports = {
    findById,
    findByEmail,
    create,
};