const upload = require('../config/multer');
const response = require('../utils/response');

const uploadMiddleware = (req, res, next) => {
    const uploadSingle = upload.single('coverImage');

    uploadSingle(req, res, (err) => {
        if (err) {
            return response(400, null, err.message, res);
        }
        next();
    });
};

module.exports = uploadMiddleware;
