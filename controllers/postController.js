const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const Post = require("../models/Post");
const Category = require("../models/Category");

const seedCategories = async () => {
  const defaultCategories = ["전자기기", "지갑/카드", "의류/악세사리", "문서/학생증", "기타"];

  await Promise.all(defaultCategories.map((name) => (
    Category.findOneAndUpdate(
      { name },
      { name },
      { upsert: true, new: true }
    )
  )));
};

const getHome = asyncHandler(async (req, res) => {
  await seedCategories();

  const posts = await Post.find()
    .populate("category")
    .populate("writer", "name phone")
    .sort({ createdAt: -1 })
    .limit(6);

  res.render("index", { title: "Lostfinder", posts });
});

const getPosts = asyncHandler(async (req, res) => {
  await seedCategories();

  const categoryId = req.query.categoryId || "";
  const categories = await Category.find().sort({ name: 1 });
  const filter = categoryId ? { category: categoryId } : {};

  const posts = await Post.find(filter)
    .populate("category")
    .populate("writer", "name phone")
    .sort({ createdAt: -1 });

  res.render("posts/list", {
    title: "분실물 목록",
    posts,
    categories,
    selectedCategory: categoryId,
    user: req.user || null,
  });
});

const getPostDetail = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate("category")
    .populate("writer", "name phone email");

  if (!post) return res.status(404).send("게시글을 찾을 수 없습니다.");

  let isOwner = false;
  if (post.writer && req.cookies && req.cookies.token) {
    try {
      const decoded = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
      isOwner = String(post.writer._id) === String(decoded.id);
    } catch (error) {
      isOwner = false;
    }
  }

  res.render("posts/detail", { title: post.title, post, isOwner });
});

const getAddForm = asyncHandler(async (req, res) => {
  await seedCategories();
  const categories = await Category.find().sort({ name: 1 });
  res.render("posts/add", { title: "분실물 등록", categories, error: null });
});

const createPost = asyncHandler(async (req, res) => {
  const { title, content, foundLocation, categoryId } = req.body;

  if (!title || !content || !foundLocation) {
    const categories = await Category.find().sort({ name: 1 });
    return res.render("posts/add", {
      title: "분실물 등록",
      categories,
      error: "제목, 내용, 습득장소는 필수입니다.",
    });
  }

  await Post.create({
    title,
    content,
    foundLocation,
    category: categoryId || undefined,
    writer: req.user._id,
  });

  res.redirect("/posts");
});

const getEditForm = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  const categories = await Category.find().sort({ name: 1 });

  if (!post) return res.status(404).send("게시글을 찾을 수 없습니다.");
  if (!post.writer || String(post.writer) !== String(req.user._id)) {
    return res.status(403).send("작성자만 수정할 수 있습니다.");
  }

  res.render("posts/edit", { title: "분실물 수정", post, categories, error: null });
});

const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).send("게시글을 찾을 수 없습니다.");
  if (!post.writer || String(post.writer) !== String(req.user._id)) {
    return res.status(403).send("작성자만 수정할 수 있습니다.");
  }

  const { title, content, foundLocation, categoryId } = req.body;

  await Post.findByIdAndUpdate(
    req.params.id,
    { title, content, foundLocation, category: categoryId || undefined },
    { new: true }
  );

  res.redirect(`/posts/${req.params.id}`);
});

const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).send("게시글을 찾을 수 없습니다.");
  if (!post.writer || String(post.writer) !== String(req.user._id)) {
    return res.status(403).send("작성자만 삭제할 수 있습니다.");
  }

  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/posts");
});

module.exports = {
  getHome,
  getPosts,
  getPostDetail,
  getAddForm,
  createPost,
  getEditForm,
  updatePost,
  deletePost,
};
