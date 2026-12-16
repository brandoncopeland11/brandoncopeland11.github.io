export const MEDIUM_PROFILE_URL = "https://medium.com/@brandoncopeland11";

// Newest post is picked by `date`, so order here doesn't matter.
// While this list is empty, the home page shows a "coming soon" state. Example entry:
// {
//   title: "Prototyping in code: how AI tools changed my design process",
//   excerpt: "What happened when I moved high fidelity prototypes out of Figma and into the browser.",
//   date: "2026-12-01",
//   readTime: "6 min read",
//   url: "https://medium.com/@brandoncopeland11/your-article-slug",
// },
export const mediumPosts = [];

export const getLatestPost = (posts = mediumPosts) =>
  posts.reduce((latest, post) => (!latest || post.date > latest.date ? post : latest), null);
