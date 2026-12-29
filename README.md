# University to Get Hired

A free university for getting hired in tech. Pick a role, follow its roadmap, and work through the free books, courses, playlists and practice lists that people most often recommend. No sign-up, nothing to buy.

- 18 branches: DSA, CS fundamentals, system design, career prep, AI engineering, applied AI, forward deployed engineering, machine learning, data science, data engineering, backend, full stack, frontend, mobile, QA, DevOps, cloud, security
- 500+ free resources: books, courses, videos and playlists, practice sets, guides
- A "Most recommended" ranked list at the top of every branch, with credit to the creators
- 378 system design interview questions with company tags
- Progress ticks saved in the browser, light and dark theme, works on phones

## Run it

It is a static site with no build step. Open index.html, or serve the folder:

    python3 -m http.server 8000

## Deploy

Any static host works. On Vercel, import the repo with the Framework Preset set to Other and leave the build command empty.

To get a single self-contained file instead:

    python3 tools/bundle.py   # writes dist/index.html

## Layout

    index.html                      page shell
    css/style.css                   styles, light and dark themes
    js/app.js                       router and pages
    data/branches.js                branches
    data/roadmaps.js                roadmap stages per branch
    data/resources/*.js             resources, grouped by branch family
    data/popular.js                 Most recommended ranking per branch
    data/questions.js               system design question bank
    tools/bundle.py                 builds the single-file version

## Add a resource

Resources are tuples: [type, title, url, [branch ids], note]. Types are book, course, video, practice and ref. Add the creator's name in the note. Only free resources belong here. To rank something, add its URL to data/popular.js.

## Notes

- Rankings come from community recommendation lists, sheets and roadmaps. They are not an official ranking.
- Links and YouTube channel handles can change. Open an issue or a pull request if one breaks.
- Company tags on interview questions come from public interview reports and are not guaranteed.

## License

MIT for the code. Linked resources belong to their creators.
