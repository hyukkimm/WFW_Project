const express = require("express");
const router = express.Router();
const checkLogin = require("../middlewares/checkLogin");

const {
  getHome,
  getPosts,
  getPostDetail,
  getAddForm,
  createPost,
  getEditForm,
  updatePost,
  deletePost
} = require("../controllers/postController");

router.route("/")
  .get(getHome);

router.route("/posts")
  .get(getPosts)
  .post(checkLogin, createPost);

router.route("/posts/add")
  .get(checkLogin, getAddForm);

router.route("/posts/:id")
  .get(getPostDetail)
  .put(checkLogin, updatePost)
  .delete(checkLogin, deletePost);

router.route("/posts/:id/edit")
  .get(checkLogin, getEditForm);

module.exports = router;
