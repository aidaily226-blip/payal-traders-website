# How to add a blog post

1. Create a new file in `content/blog/`, for example `best-gloves-for-welders.mdx`.
   The file name becomes the web address: `payaltraders.com/blog/best-gloves-for-welders/`
   Use lowercase letters, numbers and hyphens only.
2. Start the file with this block, then write the article under it:

```
---
title: "Best Gloves for Welders"
date: "2026-12-01"
category: "Buying guide"
image: "/images/glove-2.jpg"
description: "One or two sentences that appear in the blog list and in Google."
---

Your first paragraph here.

## A heading

More text. You can use **bold**, lists, links and tables.
```

3. Save, then `git add -A`, `git commit`, `git push`. Cloudflare publishes it in a few minutes.

Notes
- Keep the quotation marks around title, date, category, image and description.
- `date` must look like `2026-12-01`.
- Add `draft: true` to hide an article until it is ready.
- Put your own photos in `public/images/` and use `image: "/images/your-photo.jpg"`.
- In the text, avoid a bare `{` or `<` character (for example "<5 mm"). Write "under 5 mm" instead.
- Headings: `##` for sections, `###` for sub-sections. The title is made from `title:`, so do not add a `#` heading.
- Lists start with `- `. Links look like `[text](/contact/)`.
