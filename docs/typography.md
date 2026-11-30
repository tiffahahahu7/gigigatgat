# Island typography

GenSen Rounded TW is the shared face for Chinese and English. Regular (400)
and bold (700) are provided locally. Code retains Maple Mono CN.

The shared ramp is defined in `assets/css/typography.css`, loaded after the
theme and component styles. Keep new text sizes on this ramp rather than
introducing one-off pixel values. All values respect browser font preferences.

| Role / token suffix | Size at default browser settings | Usage |
| --- | --- | --- |
| `label` | 12px | Eyebrows, tags, ticket labels, passport stamps |
| `small` | 14px | Metadata, dates, TOC, captions, footer, year filters, supporting copy |
| `item` | 16px | Journal titles, inventory titles and standard controls |
| `body` | 17px | Article paragraphs and page descriptions; same size on all screens |
| `item-heading` | 18px | Friend names and search/NeoDB result titles |
| `subheading` | 18–20px | Article h3 and special boarding-pass title |
| `section` | 22–26px | Article h2 and inventory section titles |
| `article-title` | 28–36px | Individual article title |
| `page-title` | 30–40px | Collection and other page titles |

Each token uses the prefix `--island-text-`. Fluid sizes interpolate with the
viewport and stop at the listed limits. Compact exceptions have explicit roles:
`app-label` (13px) and `museum-tab` (10px on all screens; weight 400).
Passport names use `section`. Code uses `code` (0.875em of surrounding text).

Line-height tokens use `--island-leading-`: `heading` (1.3), `ui` (1.5),
`copy` (1.8), and `reading` (1.9). Use regular weight for reading text and
bold for navigation, labels and headings. Inline bold retains the marker effect.

Component layout and decoration remain in `assets/css/custom.css`. The shared
typography stylesheet also maps Blowfish utilities to this ramp so inherited
templates and generated search results follow the same hierarchy.
