const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const adapter = new FileSync(path.join(__dirname, 'db.json'));
const db = low(adapter);

function initDB() {
  db.defaults({
    posts: [],
    admin: null
  }).write();

  // Create default admin if none exists
  if (!db.get('admin').value()) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.set('admin', { username: 'taqi', password: hash }).write();
    console.log('Default admin created — username: taqi, password: admin123');
  }
}

// ── Posts ──
function getAllPosts(onlyPublished = true) {
  let posts = db.get('posts');
  if (onlyPublished) posts = posts.filter({ published: true });
  return posts.orderBy('createdAt', 'desc').value();
}

function getPostBySlug(slug) {
  return db.get('posts').find({ slug }).value();
}

function getPostById(id) {
  return db.get('posts').find({ id }).value();
}

function createPost({ title, body, tags, published }) {
  const slug = slugify(title) + '-' + Date.now();
  const post = {
    id: uuidv4(),
    title,
    slug,
    body,
    tags: tags || [],
    published: published === true || published === 'true',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.get('posts').push(post).write();
  return post;
}

function updatePost(id, { title, body, tags, published }) {
  const post = db.get('posts').find({ id });
  if (!post.value()) return null;
  const updates = {
    body,
    tags: tags || [],
    published: published === true || published === 'true',
    updatedAt: new Date().toISOString()
  };
  if (title) {
    updates.title = title;
    updates.slug = slugify(title) + '-' + Date.now();
  }
  post.assign(updates).write();
  return post.value();
}

function deletePost(id) {
  db.get('posts').remove({ id }).write();
}

// ── Auth ──
function getAdmin() {
  return db.get('admin').value();
}

function slugify(str) {
  return str.toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

module.exports = { initDB, getAllPosts, getPostBySlug, getPostById, createPost, updatePost, deletePost, getAdmin };
