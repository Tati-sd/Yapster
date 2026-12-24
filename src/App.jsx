import { BrowserRouter, Routes, Route, NavLink, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect  } from "react";
import "./App.css";

const samplePosts = [
  {
  id: 1,
  title: "The Art of Starting",
  category: "Personal Growth",
  author: "Yapster Editorial",
  date: "December 25, 2026",
  body: "You don't have to be ready for everything. Sometimes you just need to take the first step.",
},
   {
  id: 2,
  title: "A Quiet Life",
  category: "Lifestyle",
  author: "Yapster Editorial",
  date: "December 24, 2026",
  body: "Happiness can be found in simple routines, peaceful mornings, and meaningful conversations.",
},
  {
  id: 3,
  title: "Learning from Mistakes",
  category: "Learning",
  author: "Yapster Editorial",
  date: "December 23, 2026",
  body: "Making mistakes is normal. What matters is understanding them and trying again.",
},
   {
  id: 4,
  title: "Stay Curious",
  category: "Ideas",
  author: "Yapster Editorial",
  date: "December 22, 2026",
  body: "There is always something new to learn if you keep asking questions.",
},
  {
  id: 5,
  title: "New Beginnings",
  category: "Reflection",
  author: "Yapster Editorial",
  date: "December 21, 2026",
  body: "Every new chapter gives us another opportunity to grow.",
},
   {
  id: 6,
  title: "Write It Down",
  category: "Creativity",
  author: "Yapster Editorial",
  date: "December 20, 2026",
  body: "Sometimes writing your thoughts helps you understand yourself better.",
},
];

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        yapster<span>.</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/new">Write a post</NavLink>
      </div>
    </nav>
  );
}

 function Home({ posts }) {
  const [search, setSearch] = useState("");
  const [quote, setQuote] = useState(null);
const [quoteLoading, setQuoteLoading] = useState(true);
const [quoteError, setQuoteError] = useState("");
useEffect(() => {
  async function fetchQuote() {
    try {
      setQuoteLoading(true);
      setQuoteError("");

      const response = await fetch("https://dummyjson.com/quotes/random");

      if (!response.ok) {
        throw new Error("Failed to load quote.");
      }

      const data = await response.json();

      if (!data.quote) {
        throw new Error("No quote available.");
      }

      setQuote(data);
    } catch (error) {
      setQuoteError("We couldn't load today's quote. Please try again later.");
    } finally {
      setQuoteLoading(false);
    }
  }

  fetchQuote();
}, []);
const [selectedCategory, setSelectedCategory] = useState("All");

const categories = [
  "All",
  "Personal Growth",
  "Lifestyle",
  "Learning",
  "Ideas",
  "Reflection",
  "Creativity",
];
  const filteredPosts = posts.filter((post) => {
  const matchesSearch = `${post.title} ${post.category || ""} ${post.body}`
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    post.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">A SPACE FOR THOUGHTS & STORIES</p>

        <h1>
          Ideas worth
          <br />
          <span>sharing.</span>
        </h1>

        <p className="hero-description">
          A little corner of the internet for curious minds,
          thoughtful words, and stories worth telling.
        </p>

        <NavLink to="/new" className="write-button">
          Start writing →
        </NavLink>
            </section>

      <section className="quote-section">
        <p className="eyebrow">A MOMENT OF INSPIRATION</p>

        {quoteLoading ? (
          <p>Finding a little inspiration...</p>
        ) : quoteError ? (
          <p>{quoteError}</p>
        ) : quote ? (
          <>
            <blockquote>“{quote.quote}”</blockquote>
            <p className="quote-author">— {quote.author}</p>
          </>
        ) : (
          <p>No quote is available right now.</p>
        )}
      </section>

      <section className="posts-section">
        <p className="eyebrow">THE JOURNAL</p>
        <h2>Latest stories</h2>

        <input
          className="search-input"
          type="text"
          placeholder="Search stories..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
<div className="category-filters">
  {categories.map((category) => (
    <button
      key={category}
      className={selectedCategory === category ? "category-button active" : "category-button"}
      onClick={() => setSelectedCategory(category)}
    >
      {category}
    </button>
  ))}
</div>
        <div className="posts-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <NavLink
                to={`/posts/${post.id}`}
                className="post-card"
                key={post.id}
              >
                <p className="post-category">
                  {post.category || "THE JOURNAL"}
                </p>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <span>Read story →</span>
              </NavLink>
            ))
          ) : (
            <p className="no-results">
              No stories found. Try another search.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <h1>About Yapster</h1>
      <p>
        Yapster is a little corner of the internet for ideas, stories,
        creativity, and everyday thoughts worth sharing.
      </p>
    </main>
  );
}

  function NewPost({ addPost }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!title.trim()) newErrors.title = "Please enter a title.";
    if (!category.trim()) newErrors.category = "Please enter a category.";
    if (!body.trim()) newErrors.body = "Please write your story.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    addPost({
      id: Date.now(),
      title: title.trim(),
      category: category.trim(),
      body: body.trim(),
      author: "Yapster Writer",
      date: new Date().toLocaleDateString(),
    });

    navigate("/");
  }

  return (
    <main className="new-post">
      <p className="eyebrow">CREATE SOMETHING</p>
      <h1>Write your story.</h1>
      <p>Your ideas deserve a place to live.</p>

      <form className="post-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Story title</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Give your story a title..."
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <label htmlFor="category">Category</label>
        <input
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g. Lifestyle, Ideas, Growth"
        />
        {errors.category && <p className="error">{errors.category}</p>}

        <label htmlFor="body">Your story</label>
        <textarea
          id="body"
          rows="8"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Start writing here..."
        />
        {errors.body && <p className="error">{errors.body}</p>}

        <button type="submit">Publish story →</button>
      </form>
    </main>
  );
}

 function PostDetail({ posts}) {
  const { id } = useParams();
  const post = posts.find((item) => item.id === Number(id));

  if (!post) {
    return (
      <main>
        <h1>Story not found</h1>
        <NavLink to="/">Back home</NavLink>
      </main>
    );
  }

  return (
    <main className="post-detail">
      <NavLink to="/" className="back-link">
        ← Back to stories
      </NavLink>

      <article className="article-content">
        <p className="eyebrow">
          {post.category || "THE JOURNAL"}
        </p>

        <h1>{post.title}</h1>

        <div className="article-meta">
          <span>By {post.author || "Yapster Writer"}</span>
          <span>{post.date || "A Yapster story"}</span>
        </div>

        <div className="article-divider"></div>

        <p className="article-body">{post.body}</p>
      </article>

      <div className="article-footer">
        <p>Thank you for reading.</p>
        <NavLink to="/">Explore more stories →</NavLink>
      </div>
    </main>
  );
}
function NotFound() {
  return (
    <main>
      <h1>404 — Page not found</h1>
      <NavLink to="/">Back home</NavLink>
    </main>
  );
}
function App() {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("yapster-posts");

    return savedPosts ? JSON.parse(savedPosts) : samplePosts;
  });

  function addPost(newPost) {
    const updatedPosts = [newPost, ...posts];

    setPosts(updatedPosts);
    localStorage.setItem("yapster-posts", JSON.stringify(updatedPosts));
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home posts={posts} />} />
        <Route path="/about" element={<About />} />
        <Route path="/new" element={<NewPost addPost={addPost} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
 

export default App;