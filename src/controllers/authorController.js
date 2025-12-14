const prisma = require('../utils/prismaClient');
const response = require('../utils/response');

// Get All Authors
exports.getAllAuthors = async (req, res) => {
    try {
        const authors = await prisma.author.findMany({
            include: { books: true },
        });
        response(200, authors, 'Successfully fetched all authors', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Get Author by ID
exports.getAuthorById = async (req, res) => {
    try {
        const { id } = req.params;
        const author = await prisma.author.findUnique({
            where: { id: parseInt(id) },
            include: { books: true },
        });
        if (!author) {
            return response(404, null, 'Author not found', res);
        }
        response(200, author, 'Successfully fetched author', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Create Author
exports.createAuthor = async (req, res) => {
    try {
        const { name, bio, birthDate } = req.body;
        const author = await prisma.author.create({
            data: {
                name,
                bio,
                birthDate: new Date(birthDate),
            },
        });
        response(201, author, 'Successfully created author', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Update Author
exports.updateAuthor = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, bio, birthDate } = req.body;

        // Check if author exists
        const existingAuthor = await prisma.author.findUnique({ where: { id: parseInt(id) } });
        if (!existingAuthor) {
            return response(404, null, 'Author not found', res);
        }

        const updatedAuthor = await prisma.author.update({
            where: { id: parseInt(id) },
            data: {
                name,
                bio,
                birthDate: birthDate ? new Date(birthDate) : undefined,
            },
        });
        response(200, updatedAuthor, 'Successfully updated author', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Delete Author
exports.deleteAuthor = async (req, res) => {
    try {
        const { id } = req.params;

        const existingAuthor = await prisma.author.findUnique({ where: { id: parseInt(id) } });
        if (!existingAuthor) {
            return response(404, null, 'Author not found', res);
        }

        await prisma.author.delete({
            where: { id: parseInt(id) },
        });
        response(200, null, 'Successfully deleted author', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};
