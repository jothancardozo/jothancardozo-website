# Portfolio editor

This upgrade targets the original Jothan-Astro project. Keep your existing posts in src/content/posts. Review any local edits to the templates before replacing them. Upload the extracted contents to the root of the existing repository on main. No separate Pages project is needed. Use Node 24, npm run build and dist. The build copies a pinned Sveltia release into the admin directory.

## First sign-in

1. After the production build succeeds, open /admin/ on your own HTTPS production domain or your verified production pages.dev URL.
2. Sign into GitHub as the repository owner. Go to https://github.com/settings/personal-access-tokens/new and create a fine-grained token with a short expiration. Select only jothancardozo-website. Under repository permissions give Contents read and write. Leave Metadata at its automatic read setting. No other permissions are needed for direct commits to an unprotected main branch.
3. On your own trusted device select Sign In Using Access Token in the CMS. The separate GitHub OAuth button requires an OAuth service and is not configured here. Do not paste the token into source files, messages or screenshots. The CMS stores it in this browser. Revoke lost or unused tokens in GitHub settings.
4. Select Website, then Profile and homepage. Check the public email before saving. The example mailbox must be configured separately. Upload a portrait, edit your text and save. Check the commit on GitHub and deployment in Cloudflare Pages.

## Content

- Projects and writing manages Markdown entries. Pick projects or writing to select the homepage section. Lower display order numbers appear first. Use a unique title and avoid admin, uploads and existing URLs. A cover photo replaces the illustration.
- MDX article edits the existing Learning by building entry. Preserve the markup in its source field. Use Markdown for new posts.
- Upload only public images. Save commits to main. With automatic deployments enabled, Cloudflare builds each committed change. Draft hides an article on the site only. Its source and images remain visible in the public repository.
- If main is protected, use the existing pull request process instead of disabling protections. The direct-save setup assumes you can commit to main.
- If you rename the repository or branch, update public/admin/config.yml. No secrets go there.
