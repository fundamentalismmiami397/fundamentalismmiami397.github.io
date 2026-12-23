# Personal site

Plain HTML, CSS and JavaScript. There is nothing to install or build.

| To change | Edit |
| --- | --- |
| Name, bio, links, menu | `content/profile.js` |
| Papers | `content/publications.js` |
| Projects | `content/projects.js` |
| Blog posts and articles | `content/blogs.js` |
| Jobs, education, achievements | `content/experience.js` |
| The intro line on a page | that page's `index.html` |
| Colours and type | `assets/style.css`, first lines |

**New blog post:** copy `blogs/example-post.html`, paste the article text into it, add an entry to `content/blogs.js`.

**New page:** copy a folder such as `projects/`, edit its `index.html`, add it to `nav` in `content/profile.js`.

**Preview:** open `index.html` in a browser. **Publish:** commit and push.
