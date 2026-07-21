const prisma = require("../config/prisma");

async function findByEmail(email) {
    return await prisma.user.findUnique({
        where: {
            email,
        },
    });
}

async function create(userData) {
    return await prisma.user.create({
        data: userData,
    });
}

module.exports = {
    findByEmail,
    create,
};