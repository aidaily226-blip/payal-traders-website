// Blog posts are MDX files in content/blog/. The file name is the web address:
//   content/blog/my-post.mdx  ->  payaltraders.com/blog/my-post/
// See content/README.md for the template.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content", "blog");

function toDate(v) {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v || "").slice(0, 10);
}

function load() {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      if (!data.title || !data.date) {
        throw new Error(`content/blog/${file} needs a "title" and a "date" at the top (between the --- lines).`);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(toDate(data.date))) {
        throw new Error(`content/blog/${file}: date must look like 2026-11-27.`);
      }
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title),
        date: toDate(data.date),
        category: data.category || "Guide",
        image: data.image || "/images/glove-1.jpg",
        credit: data.credit || "",
        description: data.description || "",
        draft: data.draft === true,
        content,
      };
    })
    .filter((p) => !p.draft);
}

export const POSTS = load();
