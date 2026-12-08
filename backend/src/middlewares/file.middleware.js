const multer = require("multer")
const { file } = require("zod")
const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize: 3 * 1024 * 1024
    }
})
module.exports = upload