# GenSign workshop website

Open `index.html` locally or run `python3 -m http.server 8027 --bind 127.0.0.1` from the repository root and visit [the local site](http://127.0.0.1:8027/). The site uses static files and has no build step.

## Editions

- [2027](2027/index.html) is the second GenSign workshop at CVPR in Seattle. The [CVPR workshop days](https://cvpr.thecvf.com/Conferences/2027/Dates) are June 20 and 21. Once the day is confirmed, update the 2027 header, schedule and [edition card](archive/index.html#edition-2027).
- [2026](2026/index.html) preserves the Denver program, talks, paper list, awards and submission information.
- [All editions](archive/index.html) lists the current and past workshops, newest first. Each card links to that year's website, speakers, schedule and calls or results. Keep the speaker IDs on the yearly pages in sync with the portrait links on the cards.
- The [organizer directory](archive/index.html#organizers) lists each organizer once, in family name order. Link each portrait and name to the organizer's profile and list only the years they helped organize.
- `index.html` directs new visitors to the current edition. The six fragments published before the first migration still open their original 2026 sections. Share year-specific URLs for all new calls and program links.

For future editions, add a directory, change the current destination and canonical URL in the root page, and update the edition menus, archive notice and archive index. Leave existing edition URLs and files in `assets/pdfs/` intact. Keep edition-specific CSS in its year directory.

## Credits

The original GenSign banner, templates, portraits and papers remain in `assets/`. The GenSign mark comes from the 2027 proposal. Montserrat is bundled under the [SIL Open Font License](assets/fonts/montserrat/OFL.txt). See the [website license](LICENSE.txt) for existing content.

Additional portraits in the local preview come from [Gül Varol](https://gulvarol.github.io/), [AccessComputing’s profile of Raja Kushalnagar](https://accesscomputing.uw.edu/publication/accesscomputing-news-november-2021/new-co-pi-profile-raja-kushalnagar/) and [Rolandos Alexandros Potamias](https://rolpotamias.github.io/). Confirm reuse permission or replace with speaker-supplied photos before publication.
