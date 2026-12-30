# Website Owner Guide

This website is set up so normal updates do **not** require editing React components or CSS.

## The three places you normally use

### 1. Change your name, bio, links, skills, or homepage text
Edit:

`src/data/site.ts`

The comments in that file mark the editable website content.

### 2. Add or edit a project
Edit:

`src/data/projects.ts`

To add project photos, create a folder whose name exactly matches that project's `slug`:

`src/media/projects/project-alpha/`

Put the photos in that folder. The first image (alphabetically/numerically) automatically becomes the project cover, and the rest appear on the project page.

Recommended naming:

- `01-cover.jpg`
- `02-process.jpg`
- `03-final.jpg`

### 3. Add photography or graphic design to the archive

The archive shows your projects, sorted by their tags. To add a set of photos or designs:

1. Add a project in `src/data/projects.ts`, as in step 2 above.
2. In that project's `tags`, include `"PHOTOGRAPHY"` or `"GRAPHIC DESIGN"`. This decides which part of the archive it appears in. Without one of these tags, it won't appear in the archive at all.
3. Put the images in `src/media/projects/`, in a folder named exactly like the project's `slug`.

For example, a project with `slug: "city-portraits"` and `tags: ["PORTRAITS", "PHOTOGRAPHY"]` uses this folder:

`src/media/projects/city-portraits/`

- `01.jpg`
- `02.jpg`
- `03.jpg`

The project then appears in both the Work section and the archive. To add more photos later, just add them to the same folder.

## Profile pictures

There are two, both in `public/images/profile/`:

- `profile.avif` is the photo on the landing page.
- `about-profile.avif` is the cutout portrait in the About section. Use an image with a transparent background.

To change one, upload a new image with the same name. To use a different name or file type, also update `profileImage` or `portraitImage` in `src/data/site.ts`.

## Link preview

When someone shares the site, apps show a title, a sentence and a picture.

- The picture is `public/images/profile/link-preview.jpg`. To change it, upload a new JPG with the same name, 1200 × 630 pixels.
- The title and sentence are near the bottom of `index.html`, in the lines marked `og:title` and `og:description`.

Apps remember old previews for a while, so a change may take a few days to show.

## Photo recommendations

A few tips:

- Use JPG, PNG, WebP or AVIF. iPhone HEIC photos will not show up, so save those as JPG first.
- Full-size project photos are fine. The site makes smaller copies when it publishes, and visitors only download those.
- GitHub's upload page accepts files up to 25 MB each.
- Profile pictures are not shrunk automatically, so keep those under about 500 KB.
- Keep the full-resolution originals somewhere else as a backup.
- Use numbered filenames (`01`, `02`, `03`) when the order matters.

The site already uses lazy loading for gallery images, so images farther down the page are not treated like homepage-critical assets.

## What you normally should NOT edit

You generally do not need to touch:

- `src/Home.tsx`
- `src/Work.tsx`
- `src/About.tsx`
- `src/Contact.tsx`
- `src/ProjectDetail.tsx`
- any `.css` file
- `src/components/`

Those files are the website engine and visual design.

## Updating through GitHub without coding locally

For small text changes, you can open the file on GitHub, click the pencil/edit button, make the change, and commit it.

For photos, upload the files into the correct `src/media/...` folder and commit them. GitHub Actions will rebuild and deploy the site automatically after changes reach `main`.
