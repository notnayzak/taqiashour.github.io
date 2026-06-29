/* ── Router ── */
const routes = {
  home: renderHome,
  resume: renderResume,
  blog: renderBlog,
  post: renderPost,
  contact: renderContact,
  admin: renderAdmin,
};

let currentPage = 'home';

function navigate(page, params = {}) {
  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateNavActive(page);
  const fn = routes[page] || renderHome;
  fn(params);
}

function updateNavActive(page) {
  document.querySelectorAll('.nav-link').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ── Helpers ── */
const app = () => document.getElementById('app');

function setHTML(html) {
  app().innerHTML = html;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

async function api(method, path, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch('/api' + path, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

/* ═══════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════ */
function renderHome() {
  setHTML(`
    <div class="page">
      <div class="hero">
        <div class="hero-left">
          <div class="hero-eyebrow">Mechatronics Engineer · Cairo, Egypt</div>
          <h1 class="hero-name">Taqi<br><em>Ashour</em></h1>
          <p class="hero-bio">
            Fresh mechatronics engineering graduate from 6th of October University, passionate about thermodynamics, structural analysis, and building things that work beautifully under pressure. Looking for my first role where engineering meets real-world impact.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="navigate('resume')">View Resume</button>
            <button class="btn btn-ghost" onclick="navigate('contact')">Get in Touch</button>
          </div>
        </div>
        <div class="hero-avatar">ت</div>
      </div>

      <div class="divider"></div>

      <div class="home-sections">
        <div class="home-card" onclick="navigate('resume')" style="cursor:pointer">
          <div class="home-card-label">// Career</div>
          <h3>My Resume</h3>
          <p>Education at 6th of October University, two summer internships, graduation projects in CFD and robotics, and a SolidWorks certification.</p>
          <button class="btn btn-ghost btn-sm">See Resume →</button>
        </div>

        <div class="home-card" onclick="navigate('blog')" style="cursor:pointer">
          <div class="home-card-label">// Writing</div>
          <h3>The Blog</h3>
          <p>Thoughts on engineering, learning, life in Cairo, and whatever is on my mind. Written in plain language, no jargon overload.</p>
          <button class="btn btn-ghost btn-sm">Read Posts →</button>
        </div>

        <div class="home-card">
          <div class="home-card-label">// Stack</div>
          <h3>Tools I Use</h3>
          <p>SolidWorks · AutoCAD · ANSYS · CATIA · MATLAB · Python · LabVIEW · GD&T · FEA · CFD</p>
        </div>

        <div class="home-card" onclick="navigate('contact')" style="cursor:pointer">
          <div class="home-card-label">// Connect</div>
          <h3>Say Hello</h3>
          <p>Open to internship offers, collaboration, or just a good conversation about engineering.</p>
          <button class="btn btn-ghost btn-sm">Contact Me →</button>
        </div>
      </div>
    </div>
  `);
}

/* ═══════════════════════════════════════════
   RESUME PAGE
═══════════════════════════════════════════ */
function renderResume() {
  setHTML(`
    <div class="page-narrow">
      <div class="download-bar">
        <p>📄 Download a PDF copy of my resume</p>
        <button class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
      </div>

      <div class="resume-header">
        <div class="section-label">Curriculum Vitae</div>
        <h1 class="resume-title">Taqi Ashour</h1>
        <p class="resume-subtitle">Mechatronics Engineer — Fresh Graduate · B.Sc. 6th of October University, 2024</p>
        <div class="resume-contact">
          <span class="resume-contact-item">📍 Cairo, Egypt</span>
          <span class="resume-contact-item">✉️ taqi.almasri@email.com</span>
          <span class="resume-contact-item">📞 +20 10 1234 5678</span>
          <span class="resume-contact-item">🔗 linkedin.com/in/taqialmasri</span>
        </div>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Objective</h2>
        <p style="font-size:15px;color:var(--ink-muted);line-height:1.8;">
          Motivated mechatronics engineering graduate seeking an entry-level role where I can apply my academic foundation in CAD, thermodynamics, and structural analysis. Eager to contribute to innovative engineering teams and grow through real-world challenges.
        </p>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Education</h2>
        <div class="edu-item">
          <div class="edu-degree">B.Sc. Mechatronics Engineering</div>
          <div class="edu-school">6th of October University, Faculty of Engineering</div>
          <div class="edu-detail">Graduated June 2024 · GPA: 3.6 / 4.0 · Very Good with Honors</div>
          <div class="edu-detail" style="margin-top:6px;">Graduation Project: Compact heat exchanger for automotive cooling — 21% thermal efficiency improvement using ANSYS CFD</div>
        </div>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Internships</h2>
        <div class="exp-item">
          <div class="exp-top">
            <div class="exp-role">Engineering Intern</div>
            <div class="exp-date">Jul – Sep 2023</div>
          </div>
          <div class="exp-company">Arab Contractors (Osman Ahmed Osman & Co.) · Cairo</div>
          <ul class="exp-bullets">
            <li>Assisted senior engineers reviewing mechanical drawings and structural blueprints for an infrastructure project in 6th of October City</li>
            <li>Observed installation of HVAC ductwork and piping systems, gaining hands-on exposure to construction sequencing</li>
            <li>Prepared daily engineering progress reports and material quantity take-offs</li>
          </ul>
        </div>
        <div class="exp-item">
          <div class="exp-top">
            <div class="exp-role">Maintenance Intern</div>
            <div class="exp-date">Jul – Aug 2022</div>
          </div>
          <div class="exp-company">Egyptian Iron & Steel Company (Hadisolb) · Helwan</div>
          <ul class="exp-bullets">
            <li>Shadowed plant maintenance engineers on the rolling mill line, learning about rotating machinery and preventive maintenance schedules</li>
            <li>Participated in hydraulic press component inspections and prepared fault-finding checklists</li>
            <li>Gained practical understanding of industrial safety protocols and ISO 9001 quality documentation</li>
          </ul>
        </div>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Projects</h2>
        <div class="exp-item">
          <div class="exp-role" style="margin-bottom:6px;">Compact Automotive Heat Exchanger — Graduation Project</div>
          <ul class="exp-bullets">
            <li>Designed a cross-flow heat exchanger in SolidWorks; ran transient thermal simulations in ANSYS Fluent</li>
            <li>Optimized fin geometry — 21% thermal efficiency gain, 14% pressure drop reduction; graded Excellent</li>
          </ul>
        </div>
        <div class="exp-item">
          <div class="exp-role" style="margin-bottom:6px;">3-DOF Robotic Arm — Team Project</div>
          <ul class="exp-bullets">
            <li>Collaborated in a 4-member team; designed arm in SolidWorks, conducted stress analysis on joints under max load</li>
            <li>3D-printed a scaled prototype and programmed servo control via Arduino</li>
          </ul>
        </div>
        <div class="exp-item">
          <div class="exp-role" style="margin-bottom:6px;">Wind Turbine Blade Optimization — Personal</div>
          <ul class="exp-bullets">
            <li>Used MATLAB and ANSYS to compare NACA airfoil profiles; achieved 9% lift-to-drag improvement</li>
          </ul>
        </div>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Technical Skills</h2>
        <div class="skills-grid">
          <div>
            <div class="skill-group-label">CAD & Simulation</div>
            <div class="skill-tags">
              ${['SolidWorks','AutoCAD','CATIA','ANSYS FEA','ANSYS CFD','MATLAB'].map(s=>`<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
          <div>
            <div class="skill-group-label">Manufacturing</div>
            <div class="skill-tags">
              ${['GD&T','CNC Basics','3D Printing (FDM)','Engineering Drawing'].map(s=>`<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
          <div style="margin-top:16px;">
            <div class="skill-group-label">Software</div>
            <div class="skill-tags">
              ${['Python','LabVIEW','MS Office','Arduino'].map(s=>`<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
          <div style="margin-top:16px;">
            <div class="skill-group-label">Languages</div>
            <div class="skill-tags">
              ${['Arabic (Native)','English (C1)','French (A2)'].map(s=>`<span class="tag">${s}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="resume-section">
        <h2 class="resume-section-title">Certifications</h2>
        <ul class="exp-bullets">
          <li>SolidWorks Certified Associate (CSWA) — Dassault Systèmes, 2023</li>
          <li>AutoCAD Fundamentals — Autodesk Learning, 2022</li>
          <li>Introduction to ANSYS Mechanical — ANSYS e-Learning, 2023</li>
          <li>Engineering Project Management — Coursera / Rice University, 2024</li>
          <li>OHS Awareness — Egyptian Engineers Syndicate, 2023</li>
        </ul>
      </div>
    </div>
  `);
}

/* ═══════════════════════════════════════════
   BLOG LIST PAGE
═══════════════════════════════════════════ */
async function renderBlog() {
  setHTML(`<div class="page-narrow"><div class="loading"><div class="spinner"></div> Loading posts…</div></div>`);
  try {
    const posts = await api('GET', '/blog');
    let inner = '';
    if (posts.length === 0) {
      inner = `
        <div class="blog-empty">
          <h3>Nothing here yet</h3>
          <p>Taqi hasn't published any posts yet. Check back soon.</p>
        </div>`;
    } else {
      inner = `<div class="blog-grid">` + posts.map(p => `
        <div class="post-card" onclick="navigate('post', {slug:'${p.slug}'})">
          <div class="post-card-meta">
            <span class="post-date">${formatDate(p.createdAt)}</span>
            ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <h2 class="post-title">${escHtml(p.title)}</h2>
          <p class="post-excerpt">${escHtml(p.excerpt)}</p>
        </div>
      `).join('') + `</div>`;
    }
    setHTML(`
      <div class="page-narrow">
        <div class="blog-header">
          <div class="section-label">// Writing</div>
          <h1 class="blog-title">The Blog</h1>
          <p class="blog-desc">Thoughts on engineering, learning, and life in Cairo.</p>
        </div>
        ${inner}
      </div>
    `);
  } catch (e) {
    setHTML(`<div class="page-narrow"><div class="alert alert-error">Failed to load posts: ${e.message}</div></div>`);
  }
}

/* ═══════════════════════════════════════════
   SINGLE POST
═══════════════════════════════════════════ */
async function renderPost({ slug }) {
  setHTML(`<div class="page-narrow"><div class="loading"><div class="spinner"></div> Loading…</div></div>`);
  try {
    const post = await api('GET', `/blog/${slug}`);
    setHTML(`
      <div class="page-narrow">
        <a class="post-back" onclick="navigate('blog')">← Back to Blog</a>
        <div class="post-hero">
          <div class="post-hero-meta">
            <span class="post-date">${formatDate(post.createdAt)}</span>
            ${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <h1 class="post-hero-title">${escHtml(post.title)}</h1>
        </div>
        <div class="post-body">${post.html}</div>
      </div>
    `);
  } catch (e) {
    setHTML(`<div class="page-narrow"><div class="alert alert-error">Post not found.</div><br><a class="btn btn-ghost" onclick="navigate('blog')">← Back to Blog</a></div>`);
  }
}

/* ═══════════════════════════════════════════
   CONTACT PAGE
═══════════════════════════════════════════ */
function renderContact() {
  setHTML(`
    <div class="page">
      <div class="contact-grid">
        <div class="contact-left">
          <div class="section-label">// Get in Touch</div>
          <h1 class="contact-left h1" style="font-family:var(--serif);font-size:48px;letter-spacing:-0.5px;margin-bottom:16px;">Let's Talk</h1>
          <p>Whether you have an internship opportunity, a project to collaborate on, or just want to talk engineering — my inbox is open.</p>
          <div class="contact-info">
            <div class="contact-info-item">
              <div class="contact-info-icon">📍</div>
              <div>
                <div style="font-weight:600;font-size:14px;">Location</div>
                <div style="font-size:13px;color:var(--ink-muted);">Cairo, Egypt</div>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-icon">✉️</div>
              <div>
                <div style="font-weight:600;font-size:14px;">Email</div>
                <div style="font-size:13px;color:var(--ink-muted);">taqi.almasri@email.com</div>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-icon">📞</div>
              <div>
                <div style="font-weight:600;font-size:14px;">Phone / WhatsApp</div>
                <div style="font-size:13px;color:var(--ink-muted);">+20 10 1234 5678</div>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-icon">🔗</div>
              <div>
                <div style="font-weight:600;font-size:14px;">LinkedIn</div>
                <div style="font-size:13px;color:var(--ink-muted);">linkedin.com/in/taqialmasri</div>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form" id="contactForm">
          <h2>Send a Message</h2>
          <div class="form-group">
            <label>Your Name</label>
            <input type="text" id="cf-name" placeholder="Mohamed Hassan">
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="cf-email" placeholder="your@email.com">
          </div>
          <div class="form-group">
            <label>Subject</label>
            <input type="text" id="cf-subject" placeholder="Internship Opportunity">
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea id="cf-msg" placeholder="Hi Taqi, I'd love to…"></textarea>
          </div>
          <button class="btn btn-primary" style="width:100%" onclick="submitContact()">Send Message</button>
        </div>
      </div>
    </div>
  `);
}

function submitContact() {
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const msg = document.getElementById('cf-msg').value.trim();
  if (!name || !email || !msg) {
    alert('Please fill in name, email, and message.');
    return;
  }
  document.getElementById('contactForm').innerHTML = `
    <div class="form-success">
      <div style="font-size:48px;margin-bottom:16px;">✅</div>
      <h3>Message Sent!</h3>
      <p style="color:var(--ink-muted);font-size:14px;">Thanks ${escHtml(name)} — I'll get back to you soon.</p>
    </div>
  `;
}

/* ═══════════════════════════════════════════
   ADMIN AREA
═══════════════════════════════════════════ */
let adminView = 'posts'; // posts | new | edit

async function renderAdmin(params = {}) {
  // Check auth first
  try {
    const me = await api('GET', '/auth/me');
    if (!me.loggedIn) {
      renderAdminLogin();
      return;
    }
    renderAdminDashboard(params);
  } catch {
    renderAdminLogin();
  }
}

function renderAdminLogin() {
  setHTML(`
    <div class="page">
      <div class="admin-login">
        <div class="section-label">// Admin</div>
        <h1>Sign In</h1>
        <p>Access the blog management panel.</p>
        <div id="login-error"></div>
        <div class="form-group">
          <label>Username</label>
          <input type="text" id="login-user" placeholder="taqi" value="taqi">
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="login-pass" placeholder="••••••••">
        </div>
        <button class="btn btn-primary" style="width:100%" onclick="doLogin()">Sign In</button>
      </div>
    </div>
  `);
  document.getElementById('login-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
}

async function doLogin() {
  const username = document.getElementById('login-user').value.trim();
  const password = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');
  try {
    await api('POST', '/auth/login', { username, password });
    renderAdminDashboard();
  } catch (e) {
    errEl.innerHTML = `<div class="alert alert-error">${e.message}</div>`;
  }
}

async function doLogout() {
  await api('POST', '/auth/logout');
  navigate('home');
}

async function renderAdminDashboard(params = {}) {
  setHTML(`
    <div class="page">
      <div class="admin-layout">
        <aside class="admin-sidebar">
          <h2>Admin Panel</h2>
          <a class="admin-nav-item ${adminView==='posts'?'active':''}" onclick="switchAdminView('posts')">📝 All Posts</a>
          <a class="admin-nav-item ${adminView==='new'?'active':''}" onclick="switchAdminView('new')">✏️ New Post</a>
          <div class="divider" style="margin:16px 0"></div>
          <a class="admin-nav-item" onclick="doLogout()">🚪 Sign Out</a>
        </aside>
        <div class="admin-content" id="admin-content">
          <div class="loading"><div class="spinner"></div> Loading…</div>
        </div>
      </div>
    </div>
  `);

  if (params.view === 'edit' && params.id) {
    adminView = 'edit';
    loadAdminEditPost(params.id);
  } else if (adminView === 'new') {
    loadAdminNewPost();
  } else {
    adminView = 'posts';
    loadAdminPosts();
  }
}

function switchAdminView(view) {
  adminView = view;
  document.querySelectorAll('.admin-nav-item').forEach(el => el.classList.remove('active'));
  if (view === 'posts') loadAdminPosts();
  else if (view === 'new') loadAdminNewPost();
}

async function loadAdminPosts() {
  const el = document.getElementById('admin-content');
  if (!el) return;
  el.innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
  try {
    const posts = await api('GET', '/blog/admin/all');
    el.innerHTML = `
      <div class="admin-content-header">
        <h1>All Posts</h1>
        <button class="btn btn-primary btn-sm" onclick="switchAdminView('new')">+ New Post</button>
      </div>
      ${posts.length === 0
        ? `<div class="blog-empty"><h3>No posts yet</h3><p>Create your first post.</p></div>`
        : `<div class="admin-post-list">` + posts.map(p => `
          <div class="admin-post-item">
            <div>
              <div class="admin-post-title">${escHtml(p.title)}</div>
              <div class="admin-post-meta">${formatDate(p.createdAt)} &nbsp;·&nbsp; ${p.tags.join(', ') || 'no tags'}</div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <span class="badge ${p.published ? 'badge-green' : 'badge-yellow'}">${p.published ? 'Published' : 'Draft'}</span>
              <div class="admin-post-actions">
                <button class="btn btn-ghost btn-sm" onclick="loadAdminEditPost('${p.id}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="confirmDelete('${p.id}')">Delete</button>
              </div>
            </div>
          </div>
        `).join('') + `</div>`
      }
    `;
  } catch (e) {
    el.innerHTML = `<div class="alert alert-error">${e.message}</div>`;
  }
}

function loadAdminNewPost() {
  const el = document.getElementById('admin-content');
  if (!el) return;
  adminView = 'new';
  el.innerHTML = `
    <div class="admin-content-header">
      <h1>New Post</h1>
      <button class="btn btn-ghost btn-sm" onclick="switchAdminView('posts')">← Back</button>
    </div>
    <div id="post-alert"></div>
    <div class="editor-form">
      <div class="form-group">
        <label>Title</label>
        <input type="text" id="pe-title" placeholder="Post title…">
      </div>
      <div class="editor-row">
        <div class="form-group">
          <label>Tags (comma separated)</label>
          <input type="text" id="pe-tags" placeholder="engineering, cairo, study">
        </div>
        <div class="form-group" style="display:flex;align-items:flex-end;padding-bottom:2px;">
          <label class="publish-toggle">
            <div class="toggle-switch">
              <input type="checkbox" id="pe-published">
              <span class="toggle-slider"></span>
            </div>
            Publish immediately
          </label>
        </div>
      </div>
      <div class="form-group">
        <label>Content (Markdown supported)</label>
        <textarea class="editor-textarea" id="pe-body" placeholder="# My Post&#10;&#10;Write your post here using Markdown…"></textarea>
      </div>
      <div>
        <button class="btn btn-primary" onclick="saveNewPost()">Save Post</button>
      </div>
    </div>
  `;
}

async function saveNewPost() {
  const title = document.getElementById('pe-title').value.trim();
  const body = document.getElementById('pe-body').value.trim();
  const tags = document.getElementById('pe-tags').value;
  const published = document.getElementById('pe-published').checked;
  const alertEl = document.getElementById('post-alert');
  if (!title || !body) {
    alertEl.innerHTML = `<div class="alert alert-error">Title and content are required.</div>`;
    return;
  }
  try {
    await api('POST', '/blog', { title, body, tags, published });
    alertEl.innerHTML = `<div class="alert alert-success">Post saved! <a onclick="switchAdminView('posts')" style="text-decoration:underline;cursor:pointer;">View all posts</a></div>`;
    document.getElementById('pe-title').value = '';
    document.getElementById('pe-body').value = '';
    document.getElementById('pe-tags').value = '';
    document.getElementById('pe-published').checked = false;
  } catch (e) {
    alertEl.innerHTML = `<div class="alert alert-error">${e.message}</div>`;
  }
}

async function loadAdminEditPost(id) {
  const el = document.getElementById('admin-content');
  if (!el) return;
  el.innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
  try {
    const post = await api('GET', `/blog/admin/${id}`);
    el.innerHTML = `
      <div class="admin-content-header">
        <h1>Edit Post</h1>
        <button class="btn btn-ghost btn-sm" onclick="switchAdminView('posts')">← Back</button>
      </div>
      <div id="post-alert"></div>
      <div class="editor-form">
        <div class="form-group">
          <label>Title</label>
          <input type="text" id="pe-title" value="${escHtml(post.title)}">
        </div>
        <div class="editor-row">
          <div class="form-group">
            <label>Tags (comma separated)</label>
            <input type="text" id="pe-tags" value="${escHtml(post.tags.join(', '))}">
          </div>
          <div class="form-group" style="display:flex;align-items:flex-end;padding-bottom:2px;">
            <label class="publish-toggle">
              <div class="toggle-switch">
                <input type="checkbox" id="pe-published" ${post.published ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </div>
              Published
            </label>
          </div>
        </div>
        <div class="form-group">
          <label>Content (Markdown)</label>
          <textarea class="editor-textarea" id="pe-body">${escHtml(post.body)}</textarea>
        </div>
        <div>
          <button class="btn btn-primary" onclick="updatePost('${id}')">Update Post</button>
        </div>
      </div>
    `;
  } catch (e) {
    el.innerHTML = `<div class="alert alert-error">Could not load post: ${e.message}</div>`;
  }
}

async function updatePost(id) {
  const title = document.getElementById('pe-title').value.trim();
  const body = document.getElementById('pe-body').value.trim();
  const tags = document.getElementById('pe-tags').value;
  const published = document.getElementById('pe-published').checked;
  const alertEl = document.getElementById('post-alert');
  if (!title || !body) {
    alertEl.innerHTML = `<div class="alert alert-error">Title and content are required.</div>`;
    return;
  }
  try {
    await api('PUT', `/blog/${id}`, { title, body, tags, published });
    alertEl.innerHTML = `<div class="alert alert-success">Post updated successfully!</div>`;
  } catch (e) {
    alertEl.innerHTML = `<div class="alert alert-error">${e.message}</div>`;
  }
}

async function confirmDelete(id) {
  if (!confirm('Delete this post? This cannot be undone.')) return;
  try {
    await api('DELETE', `/blog/${id}`);
    loadAdminPosts();
  } catch (e) {
    alert('Failed to delete: ' + e.message);
  }
}

/* ── XSS helper ── */
function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ── Boot ── */
navigate('home');
