const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    body: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        default: "기타",
    },
    foundPlace: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        default: "",
    },
    imageData: {
        type: String,
        default: "",
    },
    imageContentType: {
        type: String,
        default: "",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Post", PostSchema);