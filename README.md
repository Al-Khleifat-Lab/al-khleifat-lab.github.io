# BIODOT Lab website

Static site for BIODOT Lab (Dr Ahmad Al Khleifat, King's College London), hosted on GitHub Pages.

**Live site:** [al-khleifat-lab.github.io](https://al-khleifat-lab.github.io)

## Pages
| File | Page |
|---|---|
| index.html | Home: intro, research themes, the main five team members, site directory |
| team.html | Full team, grouped, with the photo gallery at the bottom |
| research.html | The five research themes, each with selected projects |
| biobank.html | The King's MND Biobank |
| publications.html | Papers since 2017, in two tabs (2022 to 2026, 2017 to 2021) |
| news.html | News |
| collaborators.html | Collaborators and funders |
| alumni.html | Former members |
| join-us.html | How to join |

## Editing
- People: copy an `<article class="member">` block. Put photos in `assets/people/` and add `<img src="assets/people/name.jpg" alt="Portrait of Name">` inside the `member-photo` div. Photos are cropped to a circle automatically, so square photos with the face centred work best.
- Gallery: put photos in `assets/gallery/` and copy the `<figure>` example on the Team page.
- The menu is repeated at the top of every page. If you add or rename a page, change it in all nine files.
- The look of the site lives in two files: `css/style.css` (the base) and `css/redesign.css` (the current design, loaded on top). Change colours and fonts at the top of `css/redesign.css`.
- Publications: names of lab members turn bold automatically. The list of names is at the top of `js/site.js`; add new members there in the same form as in author lists (e.g. `Roy T`).
- Posters: put the PDF in `assets/posters/` and copy a `<li class="poster">` block on the News page.
- After changing `css/style.css`, bump the `?v=` number in the stylesheet and script links on every page (e.g. `?v=3` to `?v=4`) so browsers load the new version.
- The home page has its own styles inside `index.html`, including the plot, the sample plate and the people grid. Names, roles and research themes on the home page are in the script at the bottom of `index.html`.
