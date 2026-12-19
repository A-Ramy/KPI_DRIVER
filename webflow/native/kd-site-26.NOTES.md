kd-site-26.css = kd-site-24.css plus two audit fixes (kd-site-25 was an intermediate, never live) (2026-12-19):
- `.footer__bottom p{line-height:1.9}`: the footer links wrap on Spanish phones; lines were 22.4 px apart, under the 24 px tap-target minimum.
- `[data-theme="dark"] .kdb__gear-n{color:color-mix(in srgb,var(--c) 75%,#fff)}`: current booking step number was 3.94:1 on dark panels (now about 5.2:1). Placed before the paper/light override so that override still wins.
Rollback: point the site head <link> back to 6b0dff99a4ad37f6f4786b4e_kd-site-24.css.
