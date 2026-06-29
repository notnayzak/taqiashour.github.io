const express = require('express');
const router = express.Router();
const marked = require('marked');
const { requireAuth } = require('../middleware/auth');
const db = require('../db/database');

// GET all published posts
router.get('/', (req, res) => {
  const posts = db.getAllPosts(true);
  res.json(posts.map(p => ({
    id: p.id, title: p.title, slug: p.slug,
    tags: p.tags, createdAt: p.createdAt,
    excerpt: p.body.replace(/[#*`]/g, '').slice(0, 180) + '...'
  })));
});

// GET all posts (admin)
router.get('/admin/all', requireAuth, (req, res) => {
  const posts = db.getAllPosts(false);
  res.json(posts);
});

// GET single post by slug
router.get('/:slug', (req, res) => {
  const post = db.getPostBySlug(req.params.slug);
  if (!post || !post.published) return res.status(404).json({ error: 'Not found' });
  res.json({ ...post, html: marked.parse(post.body) });
});

// GET single post by id (admin)
router.get('/admin/:id', requireAuth, (req, res) => {
  const post = db.getPostById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

// POST create post
router.post('/', requireAuth, (req, res) => {
  const { title, body, tags, published } = req.body;
  if (!title || !body) return res.status(400).json({ error: 'Title and body required' });
  const tagList = typeof tags === 'string' ? tags.split(',').map(t => t.trim()).filter(Boolean) : (tags || []);
  const post = db.createPost({ title, body, tags: tagList, published });
  res.status(201).json(post);
});

// PUT update post
router.put('/:id', requireAuth, (req, res) => {
  const { title, body, tags, published } = req.body;
  const tagList = typeof tags === 'string' ? tags.split(',').map(t => t.trim()).filter(Boolean) : (tags || []);
  const post = db.updatePost(req.params.id, { title, body, tags: tagList, published });
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

// DELETE post
router.delete('/:id', requireAuth, (req, res) => {
  db.deletePost(req.params.id);
  res.json({ success: true });
});

module.exports = router;
