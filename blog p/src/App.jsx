import { useEffect, useState } from 'react';

const initialPosts = [
  {
    id: 1,
    title: 'Welcome to the blog',
    content:
      'This starter post shows how a simple blog experience can feel polished and easy to manage.',
    category: 'General',
  },
  {
    id: 2,
    title: 'Why CRUD matters',
    content:
      'Creating, reading, updating, and deleting content keeps your site feeling alive and useful.',
    category: 'Technology',
  },
];

const emptyForm = {
  title: '',
  content: '',
  category: 'General',
};

function App() {
  const [posts, setPosts] = useState(() => {
    if (typeof window !== 'undefined') {
      const storedPosts = window.localStorage.getItem('blog-posts');
      if (storedPosts) {
        return JSON.parse(storedPosts);
      }
    }
    return initialPosts;
  });
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    window.localStorage.setItem('blog-posts', JSON.stringify(posts));
  }, [posts]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();
    const content = formData.content.trim();

    if (!title || !content) {
      return;
    }

    if (editingId) {
      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post.id === editingId ? { ...post, ...formData, title, content } : post
        )
      );
    } else {
      setPosts((currentPosts) => [
        {
          id: Date.now(),
          title,
          content,
          category: formData.category,
        },
        ...currentPosts,
      ]);
    }

    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setFormData({
      title: post.title,
      content: post.content,
      category: post.category,
    });
  };

  const handleDelete = (postId) => {
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
    if (editingId === postId) {
      setEditingId(null);
      setFormData(emptyForm);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <div className="app-shell">
      <header className="hero-card">
        <div>
          <p className="eyebrow">React blog CMS</p>
          <h1>Publish, edit, and manage your stories with ease.</h1>
          <p className="hero-copy">
            This demo includes a complete create, read, update, and delete experience with local storage persistence.
          </p>
        </div>
      </header>

      <main className="content-grid">
        <section className="form-card">
          <h2>{editingId ? 'Update article' : 'Write a new article'}</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter a catchy title"
            />

            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="5"
              placeholder="Share your thoughts..."
            />

            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={formData.category} onChange={handleChange}>
              <option value="General">General</option>
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Design">Design</option>
            </select>

            <div className="actions">
              <button type="submit">{editingId ? 'Update Post' : 'Publish Post'}</button>
              {editingId ? (
                <button type="button" className="secondary" onClick={handleCancel}>
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </section>

        <section className="posts-card">
          <div className="section-title-row">
            <h2>Recent posts</h2>
            <span>{posts.length} article{posts.length === 1 ? '' : 's'}</span>
          </div>

          {posts.length === 0 ? (
            <p className="empty-state">No posts yet. Start by publishing your first article.</p>
          ) : (
            <div className="post-list">
              {posts.map((post) => (
                <article className="post-item" key={post.id}>
                  <div>
                    <div className="post-meta">
                      <span>{post.category}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                  </div>
                  <div className="post-actions">
                    <button type="button" onClick={() => handleEdit(post)}>
                      Edit
                    </button>
                    <button type="button" className="danger" onClick={() => handleDelete(post.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
