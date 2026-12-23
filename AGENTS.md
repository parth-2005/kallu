# Repository Guidelines

## Project Structure

`Asha_Landing_Page.html` is a standalone static preview for Asha’s career guidance and personal growth practice. The `<head>` contains page metadata and embedded CSS. The `<body>` contains navigation, the hero, support cards, an about section, FAQs, and a contact section. The WebP hero image and WOFF2 fonts are embedded as data URLs. Keep the font notices in the `font-licenses` template with the embedded fonts.

## Local Development

Use pnpm for all dependency installs and package scripts. Keep `pnpm-lock.yaml` as the lockfile. Run `pnpm install --frozen-lockfile` to install dependencies, `pnpm dev` to preview the Next.js app, and `pnpm build` to check the production build.

Open `Asha_Landing_Page.html` directly in a browser to preview changes. For an HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit `http://127.0.0.1:8000/Asha_Landing_Page.html`. Refresh after editing. The page requires no build or dependency installation.

## Coding Style

Use two spaces for nested HTML and CSS declarations. Follow the existing lowercase, kebab-case naming for classes and IDs, such as `hero-image` and `support-title`. Reuse the `:root` color and typography variables and the `.shell` layout class. Follow the existing media queries when changing responsive styles. Use semantic HTML and native `<details>` and `<summary>` for expandable content. Follow the surrounding formatting by hand.

## Testing

Use browser smoke checks. This workspace has no automated test suite or coverage target.

- Check desktop and narrow mobile widths for overflow, legible headings, and correctly loaded fonts and imagery.
- Tab through the skip link, navigation, and disclosure controls. Check that focus stays visible and keyboard activation works.
- Follow the page’s anchor links and confirm the support cards and FAQs expand and collapse.

## Commits and Pull Requests

Git history is unavailable in this workspace. Use a short, imperative commit subject, such as `Clarify FAQ copy`. In the pull request, summarize the change, list the browser checks you ran, and link any related issue. For visible changes, include desktop and mobile screenshots.
