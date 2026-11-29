# Old Webflow template styles and variables (record before cleanup, 2026-11-29)

Owner approved: "yes to A, B, C". None of these classes appear on any of the 143 live pages; tag styles were fully
overridden by kd-site-22.css (no page uses h5/h6). Recreate by hand from this list if ever needed.

## A. Tag styles reset (properties cleared at base/desktop; tablet/phone variable-mode overrides cleared)
- body: background-color var(bg), font-family Inter, color var(text/primary-black), font-size var(content),
  line-height 135%, font-weight 300, cursor none
- p: margin-bottom 10px, font-size var(Paragraph), line-height 135%; tablet: text-size mode "tab"
- a: color var(brand/primary-light_blue), text-decoration underline, cursor none
- h1: margin 20px/10px, font-family var(Headin), font-size var(H1), line-height 130%, weight 500, capitalize;
  tablet/phone text-size modes
- h2: same pattern, font-size var(H2), line-height 120%
- h3: margin 20px/10px, font-family SUSE, font-size var(H3), line-height 125%, weight 500
- h4: margin 10px/10px, Inter, var(H4), line-height 135%, weight 600, capitalize, text-size mode base
- h5: margin 10px/10px, var(Headin), var(H5), line-height 135%, weight 600, capitalize; tablet/phone modes

## B. Classes deleted
- btn_main: flex, padding .85rem 3rem, gap .85rem, 1px solid border var(brand-grey 800), radius var(radius_BTN),
  bg var(brand-black), colour var(primary-white), weight 400, letter-spacing .05em, capitalize, nowrap,
  transition background-color 333ms; phone-landscape padding .75rem 2rem, font var(content_s); phone padding-right
  1.25rem, gap 1rem, normal wrap
  - combos: is_all_categories (absolute top-left, padding .75rem 1.25rem, bg primary-light_blue, white, content_s),
    is_green (bg primary-accent green, text primary-black), is_white (bg white, text primary-black),
    is_white_category (padding .75rem 1.25rem, bg white, text primary-black, content_s)
- card-blog: flex column space-between, overflow hidden, height 100%, radius var(radius-L), bg white,
  shadow var(brand-grey 800), colour primary-black, transition box-shadow 333ms
- wrapp_blog_card_img: relative, overflow hidden, height 100%, radius var(radius-L)
- cms_list_blog: grid 3 cols, gap var(gap-grid); tablet 2 cols; phone-landscape flex column
- container_blog_categories: flex, gap 1.25rem, margin-bottom var(mar_wrapp_H2); phone column, gap .5rem
- text-style_s (14): font-size var(content_s (14))
- padding-global: width 100%, padding var(global-padd) 2%; tablet/phone padd modes
  - combo isbot_x2: padding-bottom var(globa-padd_x2)
- H4 (class .h4): margin 0, Inter, var(H4), line-height 135%, weight 600; tablet order -1

## C. Variable collections deleted (49 variables)
Base collection: brand/brand-aqua #c7e1f5; text/primary-black #222; brand/primary-light_blue #307dc0;
text/primary-white hsla(0,0%,98.07%,1); brand/primary-dark_blue #0d1c2a; brand/primary-accent green #43b749;
brand/brand-grey 200 #e6e6e6; brand/brand-grey 800 #d1d1d1; brand/white #fff; grey_60% hsla(0,0%,92.55%,.6);
brand/brand-black #222; text/primary-accent #45b649; text/text-color_pink #f88887; brand/brand-orange #fcaf17;
text/text-color_blue #0d1b2b; brand/brand-red #ed2024; bg #f2f2f2; brand-light-blue #d1dbff; brand-Blue #192bc2;
text-color_grey #7c7c7c; transperent transparent; radius_round 30px; bg-shadow-white_50% rgba(242,242,242,.5);
bg-shadow-black_50% rgba(34,34,34,.5)
text-size (modes base/tab/mob): H1 3.75rem; H2 2.75rem; H3 1.85rem; H4 1.5rem; Paragraph 1.25rem; m-18px 1.125rem;
H2-title 5rem; content 1rem; H5 1.25rem; H6 1.125rem; content_s (14) .875rem (tab/mob values not recorded)
padd gap mar (modes base/tab/mob): gap-grid 1.25rem; radius/raduis-XS .5rem; radius/radius-S 1rem;
radius/radius-M 1.25rem; radius/radius-L 2rem; radius/raduis-XL 4rem; radius/pad-slider-team calc(global-padd*3);
global-padd 4.5rem; globa-padd_x2 calc(global-padd*2); mar_wrapp_H2 3rem; marg-bot_40 2.5rem; marg-top_40 2.5rem;
radius_BTN 8rem
fonts: Headin "Inter"
