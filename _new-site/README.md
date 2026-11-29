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

GitHub Actions uses Quarto **1.9.38**, matching the version used to approve the local layout. Keep both environments on the same version when upgrading. The `scripts/version-assets.ts` post-render step adds a content-based version to the custom CSS and JavaScript URLs in every generated page. GitHub Pages caches these files for up to ten minutes; versioned references prevent a new Research page from using an older stylesheet that lacks image sizing and the adhesion montage grid. The script uses Quarto's bundled Deno runtime and does not modify styles, scientific media, captions, or layout markup. Run `quarto render` normally; this step also runs for individual page renders.

## Content and visual identity

The Soft Matter & Interfacial Dynamics gallery includes `#ferrofluid-patterns` immediately after the ferrofluid-translation video. `images/ferrofluid-elastic-magnetic-patterns.png` is an unchanged 2854 x 724 copy of `Postdoc/Job Applications/2024/NYU/fig2.png`. Its caption distinguishes wrinkling and folding of ferrofluids enclosed by an elastic interface under a radial magnetic field (two left patterns) from ferrofluids without an elastic interface under combined radial and azimuthal magnetic fields (two right patterns), following Pedro's description. The full figure preserves its native aspect ratio, opens at full resolution, and uses the shared caption typography and title-left/text-right layout below the image.

Both paired-video comparisons provide a "Full screen" button for each case and a "Full screen: both" action. Expansion keeps the same video elements and shared playback controls, so play/pause, seeking, synchronization, and the configured 1x/2x playback speeds remain active. An individual expanded view hides the other case visually while both media timelines continue together. "Show both" returns to the paired view; "Exit full screen" or Esc restores the gallery and keyboard focus. Native fullscreen is requested from the user's click, with an accessible expanded in-page view as a fallback. Videos retain their original aspect ratios via object-fit: contain, and no source media are modified.

The Gravity currents and Three-dimensional miscible viscous fingering comparisons share the same title-left/text-right caption grid as Magnetically driven ferrofluid translation. All caption text and typography are unchanged; the captions stack vertically on narrow screens.

Research area 02 includes `#viscous-fingering-comparison` directly below the porous-media figures, using the same side-by-side comparison layout and shared play/pause, restart, and seek controls as the gravity-current comparison. The left video is an unchanged copy of Bruno Jorge project's `mono.mp4` (`media/viscous-fingering-monotonic.mp4`); the right video is an unchanged copy of `non_mono.mp4` (`media/viscous-fingering-nonmonotonic.mp4`). Both retain their native 1920 x 1080 frames and 47.296-second durations. The group's `data-playback-rate="2"` applies 2x browser playback to both videos without transcoding; unconfigured groups, including gravity currents, keep normal 1x playback. The caption follows the supplied `JFM_Bruno.pdf` manuscript and describes the structural differences associated with exponential monotonic and nonmonotonic viscosity-concentration profiles.

Research captions share one typography rule across all three areas: h3/h4 titles use 1rem at weight 600, and descriptive text uses .875rem at weight 400. Inline bold panel markers inherit the descriptive-text size. Comparison labels, playback labels, and full-size links use the corresponding shared sizes. The porous-geometry frame includes an accessible full-size image link over the existing frame, preserving its enlarged presentation and the unchanged original PNG. No visible Research text was changed during this typography update.

The Research page's Soft Matter & Interfacial Dynamics gallery includes `#linear-plateau-injection`, based on Fig. 5 of "Optimizing injection protocols in Hele-Shaw displacements: A trade-off between swept area and injection time," Phys. Rev. E 114, 035105 (2026), DOI 10.1103/bkyp-4c4w. `images/linear-plateau-injection.pdf` is an unchanged copy of `Optimizing_PRA/Optimizing_PRA/figures/FIG1_PADROES_mod-2.pdf`; the displayed SVG preserves its vector content and complete native aspect ratio (1062.992126 x 759.685039 points). The title and caption are below the figure. The caption defines the ramp-to-plateau protocol, compares constant injection in (a) against slower ramps in (b)-(f), explains the greater peach swept area and reduced gray resident-fluid area at the same stopping radius, and notes the longer injection times. Both the image and its full-size link open the SVG in a new browser tab for inline viewing; the original PDF is retained separately.

The lifting GIF can also be opened as the original animated file in a new tab by clicking the panel image or its "View full-size animation" link. The inline play/still-frame control remains available, and the full-size link also works without JavaScript.

The adhesion montage runs left to right as "Lifting-induced patterns" (original GIF), "Probe-tack test" (schematic), and "Electro-osmotic force control" (vector plot). Each title and its approved descriptive text sit below the corresponding panel. The shared project title and caption have been removed, with their content incorporated into the three panel captions.

Pedro approved the side-by-side adhesion montage for the Research page. The `#fluid-adhesion` project presents the probe-tack schematic, an illustrative lifting Hele-Shaw animation, and a larger adhesion-force plot in three adjacent panels on desktop. Narrower screens reflow the panels for readability. The schematic PNG preserves all 3918 x 2681 pixels extracted losslessly from the image embedded in `Projetos Eduardo/Adesão com campo elétrico/Paper/Fig1.eps`; `images/adhesion-force-control.svg` retains the vector content of Fig2.eps. The original 600 x 600 GIF is copied without modification to `media/lifting-hele-shaw.gif` (1001 frames, 30.03 seconds, 20,365,632 bytes). `adhesion-animation.js` loads it on request and allows returning to the representative still frame. The montage distinguishes the illustrative lifting simulation from the theoretical force-displacement results in Phys. Rev. E 106, 055109 (2022). No layout-selection controls or review-only notes are included in the Research page.

The Research page's Soft Matter & Interfacial Dynamics section includes `images/coupled-fluid-interfaces.png`, an unchanged 1604 x 630 copy of `Postdoc/Job Applications/2024/NYU/Untitled.png`. A short caption presents interfacial coupling as a common mechanism across radial three-fluid displacements, rotating ferrofluid annuli, and a representative rectangular Hele-Shaw experiment. The experimental image is described as representative, without implying that it is Pedro's own experiment. The complete figure retains its native proportions and links to the original resolution.

The Research page's Soft Matter & Interfacial Dynamics section also includes `media/ferrofluid-off-centered-magnetic-field.mp4`, an unchanged copy of `Postdoc/Projetos com Américo/Off-centered radial magnetic field/Paper/supplemental_material_video.mp4`. The H.264 video retains its full 1216 x 622 frame, 7.23-second duration, and normal playback speed, with native controls. Its caption compares deformation without translation under a centered radial magnetic field (left) with droplet translation induced by a slightly off-centered field (right), and identifies the normalized magnetic body-force map and field-center marker. The caption was checked against Pedro's supplied paper, "Ferrofluid drop in an off-centered radial magnetic field," Physics of Fluids 37, 082108 (2025), DOI 10.1063/5.0278174.

The Research page's Soft Matter & Interfacial Dynamics section includes `images/electro-osmotic-interface-control.png`, an unchanged 2492 x 926 copy of `Postdoc/Job Applications/2024/NYU/fig1.png`. The full figure is shown with its native proportions and a full-resolution link. Its caption highlights electro-osmotic flow as one of Pedro's interface-control protocols, including finger-number selection and enhanced or suppressed Saffman-Taylor fingering for the cases shown. The section's introductory paragraph remains unchanged for later revision.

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
