# tla_bootstrap_sass
 
 Subtheme for Bootstrap 5 - SASS Starter Kit

 See https://www.drupal.org/docs/contributed-themes/bootstrap-45-barrio-sass-starter-kit for installation instructions

## Icon assets

The TLA theme uses inline SVG, image assets and Bootstrap icons. Material Icons
is not used by its templates or the FLAT interface. The theme overrides
`bootstrap_barrio/material_design_icons` to disable that library, including on
existing sites whose stored icon-set setting still selects it. Fresh theme
installs default to no additional icon font. Bootstrap icons remain enabled.

After replacing the theme info file, clear Drupal caches and fully reload the
page. No database update is required. Changes are included in the next image
build. This YAML-only change needs a Drupal cache clear and a full browser
reload.

## Header logo

The bundled header logo is a transparent 276×110 lossless WebP, sized for a
55px-high display at twice the pixel density. It is 9,094 bytes versus 34,759
bytes for the original PNG. The original PNG remains available. The branding
preprocessor upgrades only the known theme image URL, preserving custom logos.
Explicit image dimensions and proportional CSS prevent stretching and reserve
space before loading. Fresh installs select the theme's default logo.

Deploy the WebP, theme info/PHP/template/CSS/library files together, then clear
Drupal caches and reload. Refresh PHP OPcache if timestamp validation is off.
Existing sites using a separately uploaded logo keep that setting; select the
default theme logo in Appearance to use the optimized bundled asset there.

## Account forms

The theme supplies the local login panel, branding, account links, and the
registration/password-reset back link independently of `flat_shib_auth`. When
the module supplies its login panels, the theme retains them without duplication.
The existing account-page CSS applies in both cases, including the responsive
two-column layout when institutional login is available. Deploy the theme PHP
and bundled `images/mpi-logo.png` and `images/tla-logo-with-text.png` together,
then clear Drupal caches. No database update is needed.

Account pages have an additional 2rem of space below the header. A login form
without an institutional panel is centered at a maximum width of 390px; the
two-panel layout remains available when Shibboleth supplies its panel.

## Front page collection cards

`templates/layout/page--front.html.twig` renders the six collection cards from
a small list at the top of the block, one `<article>` each: image, heading link
and description. The title link is stretched over the whole card in CSS, so
each card has a single link and the images are decorative (`alt=""`).

The styling is in `css/front_page.css`, attached to the front page only through
the `front-page` library. It sits in the `theme` CSS group so it loads after
`style.css` and overrides the older fixed-width `.category` rules there, which
can stay as they are. The cards use the shared `--flat-*` tokens, so they follow
the sun/moon switch (`body.dark-mode`, see Dark mode of the front pages), which
also darkens the page background; the header keeps its colours and the footer has
its own dark shade. In dark mode the cards use the raised surface so they stand
out from the page. Every row of the grid is
as tall as its tallest card, so all cards in a block are the same height, and a
card is only as tall as its own content: a card without a description has no
room reserved for one. Pictures are 16:9 and at most 12rem high. The grid is
three columns on the 1084px page, two on tablets and one on phones.

When the site's front page (Site information) is a node, it is a Basic page, and
`templates/content/node--page--full.html.twig` prints its title as the page
heading and its body below it, like any Basic page. `page--front.html.twig` only
adds the light/dark switch above it (and the MPI theme's front page template
does the same). The page title block is hidden on every node page, because the
collection browser prints its own title there, which is why the node template
prints the title.

### Dark mode of the front pages

The collection browser has a sun/moon switch, but its script is not on a front
page that is a node, so there the page used to be light only. The front page
templates now include `templates/layout/dark-mode-toggle.html.twig`: a button at
the right end of the row with the page title (`.front-page__head`). It attaches
the `dark-mode` library:

- `js/dark_mode.js` puts `body.dark-mode` on the page and keeps the choice in
  `localStorage` under `fb-theme`, the key the browser uses, with the same values
  (`dark`, `light`). A choice made on the front page is what the browser opens
  with and the other way round, and another open tab follows. Nothing stored
  means light; the operating system's setting is not read, as in the browser.
  It applies the stored choice when the script loads at the end of `<body>`, so
  a dark visitor can see the light page for a moment, as in the browser.
- `css/dark_mode.css` is what the browser's stylesheet does for the page itself
  (surface, text colour, links in the text, `color-scheme`) and the look of the
  button. The cards, the title and the node's text read the shared `--flat-*`
  tokens and need nothing more. It is loaded only with the switch, so other
  pages are not affected.
- The button is `hidden` until the script shows it, so without JavaScript there
  is no switch that does nothing. The script leaves it hidden when the page has
  the browser's own switch (`#v-fb-dark-toggle`, for example a front page that is
  the collection browser), which then does the job; the row is then empty.

Pages that are not front pages have no switch of their own, only the browser's.

Hovering a card and reaching it with the keyboard (`:focus-visible` on the title
link) give the same look: accent border, deeper shadow, lift, image zoom and an
arrow nudge. The card state replaces the browser's focus ring. The lift, zoom,
arrow nudge and the scroll-in fade only run when the visitor has not asked for
reduced motion; the border and shadow change still shows then.

## Fonts and page headings

No font is downloaded. `css/fonts.css` (in `global-styling`) sets one stack for
every archive theme, in `--flat-font-sans` (which `--bs-body-font-family` and
`--bs-font-sans-serif` use): `Arial, "Liberation Sans", Arimo, Helvetica,
sans-serif`, then the emoji fonts. Arial is installed on Windows, macOS and iOS;
Liberation Sans (Linux) and Arimo (ChromeOS) are made to replace it and have the
same glyph widths, so a page looks the same and breaks its lines in the same
places on those platforms. Android maps the name Arial to Roboto, a similar
sans-serif. Arial also covers what a language archive needs: the whole IPA block,
the tone letters, the modifier letters, the combining diacritics and the phonetic
extensions (checked on the macOS Arial; the system font that the theme used
before lacks the tone letters and about half of the combining marks). A character
no font in the stack has comes from the system's own fallback.

Arial has a regular and a bold weight, so a weight of 500 shows as regular and
600 and up as bold, on every platform that has it (Roboto on Android has more
weights). The same stack is set for the tooltips and popovers (style.css names
its own) and for the collection browser, whose wrapper in flat_browser names a
system-ui stack of its own. To change the font, change `--flat-font-sans` once.

`css/headings.css` (in `global-styling`) sets the title of a page: the page title
block and Basic pages, including the one set as the front page (`h1.basic-page__title`). It is 36px at
full width (`clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)`), weight 700, in the text
colour of the design tokens, with a 3.5rem bar under it: the first 70% in
`--flat-heading-rule-1`, the last 30% in `--flat-heading-rule-2`. A theme built on
this one sets those two tokens, for light and dark mode (here the accent blue and
a lighter blue; MPI uses green and orange, the portal blue and green). The defaults here have no
specificity (`:where()`), because Drupal loads a sub-theme's palette stylesheet
*before* this theme's own `theme`-group files, so a default with ordinary
specificity would override the sub-theme's value. The account
pages (log in, register, password) keep the smaller size and the margins that
`css/style.css` gives them. The collection browser prints its own title and is
not touched.

The text of the front page node (`.front-page__content` in
`css/front_page.css`) is set the same in the TLA and the MPI front page: 1.05rem,
the subtle text colour on the whole body (not only on `p` and `li`), headings in
it in the heading colour, the full width of `<main>`.

### Text colours

Three colours make up the text of a page, all in light mode:

| Where | Colour | Defined in |
| --- | --- | --- |
| Page title, group headings, headings in the front page text, FLAT components | `#2a3340` (`--flat-color-text`) | `css/flat_design_tokens.css` |
| Paragraphs and card text of the front pages | `#4b5563` (`--flat-color-text-subtle`) | `css/flat_design_tokens.css` |
| Everything else (the page default) | `#3c3c3c` | `css/style.css`, `body` |

`--flat-color-text` was `#111827`, which reads as black next to the page default;
it is the one to change if headings look too strong or too weak. The FLAT browser,
the deposit module and the map read their own copy, `--fb-text-main`, which the
same file now points at the token (the modules' own stylesheets say `#111827`).
Dark mode has its own values and is not affected. The themes built on this one
(MPI, portal) inherit all of it.

## Header on small screens

Below the md breakpoint (768px) the header shows a hamburger, and the user menu
is inside the panel it opens (`#CollapsingNavbar`); from 768px up the panel is
always a row with the user icon at its right. `css/flat_browser_overrides.css`
used to force the panel to a flex row at every width, which left the user menu
showing next to a hamburger that opened nothing; that rule now only applies from
768px. In the open panel the user menu is laid open as a card, because its
dropdown opens on hover and a phone has no hover; the round icon, which only
opens that dropdown, is hidden there. The download, favourites and dashboard
badges that the collection browser adds to the user menu for a signed-in visitor
are in the panel too; they were not checked in this layout.

## Archive footer

`templates/layout/archive-footer.html.twig` is the footer bar of the archive
sites: the address and the legal links on the left, the UNESCO Memory of the
World logo where a site has it, and the logos of CoreTrustSeal, CLARIN and the
World Data System stacked on the right. Both page templates include it inside
`<footer class="site-footer">`, and the themes built on this one inherit it. It
is dark in both colour modes, like the header. In dark mode it is `#10151a`, a
shade deeper than the page (`#171c22`) and in the same blue-grey family, with a
hairline in the border colour at the top (an inset shadow, not a border: a border
would make the footer 1px higher in dark mode and move its content down by 1px
when the mode is switched); the neutral `#333` of the light mode sat badly under
those greys. Its text and logos line up with the cards above: the left edge of the address is the left edge of the first card, and the logos end at the right edge of the last card (the 1084px page column plus 8px, or 8px below 1084px). `css/archive_footer.css` (the
`archive-footer` library, attached by the partial) also replaces the fixed 500px
height that `style.css` gives the footer.

On a page shorter than the window the footer is not at the bottom of the window,
and what is below it is the canvas. That used to take the colour of the body
(white, or the dark surface), so a white or grey strip showed under the footer.
`css/archive_footer.css` now gives `<html>` the colour of the footer (`#333`, or
`#10151a` in dark mode, found with `html:has(body.dark-mode)`) and gives the body
its own colour explicitly, because a background on `<html>` stops the body's from
filling the canvas. The strip is then a continuation of the footer. A browser
without `:has()` keeps `#333` under a dark page.

What goes in it comes from `tla_bootstrap_sass_archive_footer()`, called from
`tla_bootstrap_sass_preprocess_page()`. The defaults are The Language Archive's:
a heading line, Mission, People, Privacy Policy and Terms of Use, and the UNESCO
logo. A theme built on this one calls the function again from its own
`hook_preprocess_page()` with what differs; `mpi_bootstrap_sass` drops the
heading line, the first two links and the UNESCO logo. The logos are in
`images/footer`.

The UNESCO logo is `unesco-memory-of-the-world-transparent.png`. The first copy
had the footer's old grey (`#333`) painted into it, as the field behind the
lettering and inside the box with the swirl, which showed as a grey panel on the
darker footer of dark mode. In this copy that grey is transparent: the white
lettering and swirl are white with an alpha channel (a pixel that was a blend of
white and `#333` is white with the matching opacity), and the white banner with
the temple and the black outlines keep their pixels. It therefore works on any
dark footer colour. The file has a new name because nginx serves images with
`expires max`, so a browser would keep the old picture under the old name.

The links are paths below the site's own base path (`/mpi/privacy-policy` on the
site at `/mpi`). The pages are content: create nodes with the aliases
`mission`, `people`, `privacy-policy` and `terms-of-use`, or the links lead to a
"page not found". The footer regions (`footer_first` to `footer_fifth`) are
still printed below the bar, for blocks placed there.

Deploy the template, `css/front_page.css` and the libraries file together, then
clear Drupal caches. No database update is needed.
