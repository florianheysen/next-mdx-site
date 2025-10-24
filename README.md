[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/leerob/next-mdx-blog)

# next-mdx-blog

This is a blog template built with:

- **Framework**: [Next.js](https://nextjs.org)
- **Deployment**: [Netlify](https://netlify.com)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Static Export**: Optimized for static hosting

## Running Locally

This application requires Node.js v18.17+.

```bash
git clone https://github.com/leerob/next-mdx-blog.git
cd next-mdx-blog
pnpm install
pnpm dev
```

## Building for Production

```bash
pnpm build
```

This will create a static export in the `out` directory that can be deployed to any static hosting service.

## Deployment

This project is configured for static export and can be deployed to:

- **Netlify**: Use the deploy button above or connect your GitHub repository
- **Vercel**: Works with static export
- **GitHub Pages**: Deploy the `out` directory
- **Any static hosting service**: Upload the `out` directory
