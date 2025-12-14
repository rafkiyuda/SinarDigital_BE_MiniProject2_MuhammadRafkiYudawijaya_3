const prisma = require('../utils/prismaClient');
const response = require('../utils/response');
const fs = require('fs');
const path = require('path');

// Helper to delete file
const deleteFile = (filePath) => {
    const fullPath = path.resolve(__dirname, '../../', filePath);
    if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
    }
};

// Get All Books
exports.getAllBooks = async (req, res) => {
    try {
        const books = await prisma.book.findMany({
            include: { author: true },
        });
        response(200, books, 'Successfully fetched all books', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Get Book by ID
exports.getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await prisma.book.findUnique({
            where: { id: parseInt(id) },
            include: { author: true },
        });
        if (!book) {
            return response(404, null, 'Book not found', res);
        }
        response(200, book, 'Successfully fetched book', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Create Book
exports.createBook = async (req, res) => {
    try {
        const { title, description, publishDate, authorId } = req.body;
        let coverImage = null;
        if (req.file) {
            coverImage = req.file.path;
        }

        const book = await prisma.book.create({
            data: {
                title,
                description,
                publishDate: new Date(publishDate),
                coverImage,
                authorId: parseInt(authorId),
            },
        });
        response(201, book, 'Successfully created book', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};

// Update Book
exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, publishDate, authorId } = req.body;

        const existingBook = await prisma.book.findUnique({ where: { id: parseInt(id) } });
        if (!existingBook) {
            // If new file uploaded but book not found, delete new file to avoid orphans
            if (req.file) deleteFile(req.file.path);
            return response(404, null, 'Book not found', res);
        }

        let coverImage = existingBook.coverImage;
        if (req.file) {
            // Delete old image if exists
            if (existingBook.coverImage) {
                deleteFile(existingBook.coverImage);
            }
            coverImage = req.file.path;
        }

        const updatedBook = await prisma.book.update({
            where: { id: parseInt(id) },
            data: {
                title,
                description,
                publishDate: publishDate ? new Date(publishDate) : undefined,
                authorId: authorId ? parseInt(authorId) : undefined,
                coverImage,
            },
        });
        response(200, updatedBook, 'Successfully updated book', res);
    } catch (error) {
        if (req.file) deleteFile(req.file.path); // cleanup on error
        response(500, null, error.message, res);
    }
};

// Delete Book
exports.deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const existingBook = await prisma.book.findUnique({ where: { id: parseInt(id) } });
        if (!existingBook) {
            return response(404, null, 'Book not found', res);
        }

        // Delete image file
        if (existingBook.coverImage) {
            deleteFile(existingBook.coverImage);
        }

        await prisma.book.delete({
            where: { id: parseInt(id) },
        });
        response(200, null, 'Successfully deleted book', res);
    } catch (error) {
        response(500, null, error.message, res);
    }
};
