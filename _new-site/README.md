# Pedro H. A. Anjos — new academic site

This is an independent Quarto project. The original site's source files are unchanged.

## Preview

From this folder:

```powershell
node serve.mjs
```

Open `http://localhost:4200/`. Press Ctrl+C to stop. This serves the generated HTML without file watchers, injected development scripts, or automatic page refreshes. Navigate normally and refresh only when desired.

After editing content or styles, run `quarto render` and then refresh the browser manually. The server can remain running while rendering.

## Render

```powershell
quarto render
```

The output is written to `_site/` inside this folder. It can be published on GitHub Pages as static HTML.

## Publication

The public site address is `https://pha-anjos.github.io/`, with repository `pha-anjos/pha-anjos.github.io`. The root GitHub Actions workflow renders this project from `_new-site/` and deploys `_new-site/_site/`. The original source at the repository root is retained. Generated output, local browser screenshots, and preview logs are excluded from this project's Git tracking.

## Content and visual identity

The Research page's Currents interacting with obstacles panel uses `media/gravity-current-obstacles-r025.mp4`, an unchanged copy of the selected M0 simulation with spherical obstacles of radius 0.25. The video retains its full 1770 x 1770 frame and normal playback speed; the existing caption is preserved. This is a separate file from the Home's radius-0.5 example.

The Research page's Gravity currents comparison uses `media/gravity-current-m0.mp4` and `media/gravity-current-m3.mp4`, unchanged copies of the M0 and M3 `no_spheres_3D/output.mp4` cases selected by Pedro. Both are 1888 x 1770 pixels and 8.125 seconds long. `video-comparison.js` supplies a shared play/pause button, restart button, and timeline at normal speed. Individual native controls remain available when JavaScript is unavailable. The original Gravity currents caption is retained, with lower/higher viscosity contrast labels above the videos.

The Research page's Fluid Displacement & Transport section pairs `images/porous-media-3d.png` (1920 x 936) with `media/porous-media-flow.mp4` (1120 x 1406). These are unchanged copies of the supplied `RT_porous/Packing_Pedro/porous_media.png` and `RT_porous/Re3000_Pe10000_sig.001_res200/output.mp4`. CSS enlarges the image within its panel, clipping outer white margins while keeping the plot, labels, and native proportions visible. The full video frame uses normal playback speed with native controls. On small screens the pair stacks vertically.

- `index.qmd`: introduction and the three research areas.
- `research.qmd`: short area descriptions and labeled media placeholders.
- `publications.qmd`: an unchanged copy of the original publication list and column layout.
- `teaching.qmd`, `cv.qmd`, `contact.qmd`: supporting academic pages.
- `styles.css`, `theme.scss`: the custom visual identity.
- `_includes/`: shared footer and keyboard skip link.

The original publication thumbnails and profile photograph are included. Publication thumbnails retain the original small scale, with a 112px maximum width. The Home's featured image is the selected interface-evolution figure, and each Home research area includes its selected simulation video. Remaining media on the Research page are labeled placeholders for joint selection. The full CV is currently available by email request; no PDF download is represented as available.

The Home's Soft Matter & Interfacial Dynamics video, `media/soft-matter-interface.mp4`, is an unchanged copy of `Postdoc/Projetos Rafael/Media1.mp4`, at 854 x 458 pixels (SHA256: `AA68587A522EA8D8B849BDFE2061285079C1A37EF55EDC48838701831DF27360`). The full frame and original aspect ratio are preserved. `simulation-video.js` sets its initial browser playback speed to 3x, with no transcoding or recompression. It starts on user request with native controls.

The PNG in `images/interface-evolution.png` is an unchanged copy of the selected `interface_evolution.png`, at 2372 × 2269 pixels. It appears in full, with its original aspect ratio, as the static Home feature.

The MP4 in `media/gravity-current-obstacles.mp4` is an unchanged copy of the selected source video, used only in the Home's Environmental & Geophysical Flows section. It is 1770 × 1770 pixels, about 8.1 seconds long, and about 2 MB. Its full frame and aspect ratio are preserved. The poster is the original `3D/IsoSurfaceSlice_28.png` from the same simulation case, copied without image changes. The video starts on user request, with native controls available.

Before publication, confirm the current email, affiliation, academic biography, and publication status. Review the blank links on the two Submitted entries and the DOI link ending in `PhysRevE.105.04510` in the original bibliography. They have been preserved with the source content.

The Home's Fluid Displacement & Transport video, `media/fluid-displacement-3d.mp4`, is an unchanged copy of the selected `Media1.mp4`, at 1920 × 1080 pixels. Its full frame and 16:9 aspect ratio are preserved. `simulation-video.js` sets the initial browser playback speed to 2× without modifying or recompressing the MP4. Native controls remain available; the gravity-current video keeps its normal speed.

For institutional names, always use **Federal University of Pernambuco, Brazil**, in English with the country stated. The About page explicitly connects experience in the departments of Physics, Applied Mathematics, and Mechanical Engineering. Pedro confirmed his current role as **Visiting Researcher in the Department of Mechanical Engineering at PUC-Rio, Brazil**. Education, teaching, and mentoring details were drawn from his teaching CV; its older employment entries marked "present" should not be treated as current appointments. The supplied CV PDFs are not fully updated and have not been added as public downloads.

Pedro also confirmed co-advising both master's and doctoral students; this clarification takes precedence over the older teaching CV's master's-only examples.

The Teaching page uses historical course records from both supplied CVs. The newer `Pedro_CV.pdf` adds FI203, General Physics L2: Gravitation, Fluids, Waves, and Thermodynamics, taught at the Federal University of Pernambuco, Brazil, in 2025.1. The selected-course period extends through 2025, and the About page's teaching summary includes these subjects. Years shown refer to selected courses and do not imply a current appointment. The IIT instructor-rating summary (4.73/5) refers to seven Calculus I and II course offerings listed for 2019-2022.
