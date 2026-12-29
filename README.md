# Jay Dalayi — Portfolio

A responsive React portfolio built as a static site. It has no backend, API, or server runtime.

## Run locally

```sh
npm install
npm run dev
```

## Build for hosting

```sh
npm run build
```

## Recommended hosting

Use Amazon S3 with CloudFront rather than EC2. S3 stores and serves the built files; CloudFront adds HTTPS, caching, and a custom-domain entry point without maintaining a server. EC2 would add operating-system patching and server management that this static site does not need.

After `npm run build`, publish the contents of `dist/` to the S3 origin. For a quick demo, an S3 static website endpoint works; for a production domain and HTTPS, use a private S3 bucket behind CloudFront. A GitHub Actions workflow can automate builds and uploads after AWS access is configured.

The resume download is served from `public/Jay-Dalayi-Resume.docx`. The hero portrait is `public/Jay-Dalayi-Portrait.jpeg`. Replace either asset when updating the portfolio. The original source documents and raw photo inputs are excluded from Git; only the website assets are included.
