/* Project inventory. Status values are only what was checked on 2026-11-28:
   live = the page answered when fetched; repo = public GitHub repository, no hosted page found;
   Pages sites were opened in a browser and every file returned 200. */
var CHECKED = "2026-11-28";
var GH = "https://github.com/HazemYT55/";
var PAGES = "https://hazemyt55.github.io/";
var STATUS = {
  live: { label: "Live", note: "The page opened and its files loaded when checked on " + CHECKED + "." },
  repo: { label: "Public repo only", note: "The GitHub repository is public. No hosted page was found on " + CHECKED + "." }
};
var GROUPS = [
  { id: "learn", name: "Learn" },
  { id: "build", name: "Build and code" },
  { id: "discover", name: "Discover and find" }
];
var PROJECTS = [
  { id: "roadmap", name: "RoadMap", group: "learn", status: "live", url: PAGES + "RoadMap/", repo: GH + "RoadMap",
    what: "Pick a programming language and get a learning roadmap.",
    detail: "An open source project that builds your roadmap from the programming language you choose (from its repository description). The page title is \"RoadMap - build your programming learning plan\"." },
  { id: "dev-guide", name: "Dev-Guide", group: "discover", status: "live", url: PAGES + "Dev-Guide/", repo: GH + "Dev-Guide",
    what: "Directory of developer services with free-tier limits and prices.",
    detail: "A beginner-friendly multilingual directory (Arabic, English, Spanish, French, German) of services for people who build and publish sites, with free and paid plans (from its repository description)." },
  { id: "weblang", name: "The WebLang", group: "build", status: "live", url: PAGES + "The-WebLang/IDE.html", repo: GH + "The-WebLang",
    what: "Hazem's own web language, and an IDE that turns it into HTML, CSS and JS.",
    detail: "WebLang is BTW + STW + MTWC: three simple files that replace HTML, CSS and JS (from its repository description). The live page is the WebLang IDE." },
  { id: "lazem-browser", name: "Lazem Browser", group: "build", status: "repo", repo: GH + "Lazem-Browser",
    what: "Browser project, public repository.",
    detail: "The repository is public and has no description. What it contains was not re-checked for this hub, so no feature list is given here." },
  { id: "courses", name: "Courses by AI for free", group: "learn", status: "repo", repo: GH + "Courses-by-Ai-for-free",
    what: "Outlines for 100 programming languages, plus 6 short silent slideshow videos.",
    detail: "The repository has 100 language outlines. Only 6 of them have a video so far: 28-second automated slideshows with no narration, not made by AI voice. The other 94 have no video yet. The 100 language names were checked to exist; 94 of the descriptions were not fully verified. Not a set of complete video courses." },
  { id: "get-services", name: "Get Services", group: "discover", status: "live", url: PAGES + "Get-Services/", repo: GH + "Get-Services",
    what: "Directory of 100 free online services with search, filters, compare and favorites.",
    detail: "Official URLs were checked on " + CHECKED + ". Pricing was matched to official pages for 70 of the 100 entries; the other 30 are marked unverified inside the app." },
  { id: "dream", name: "Dream be real", group: "discover", status: "live", url: PAGES + "Dream-be-real/", repo: GH + "Dream-be-real",
    what: "Study library of 101 real public projects to learn from.",
    detail: "Each project's existence, description, language and repo link were checked through the GitHub API on " + CHECKED + ". It makes no license claims. Note: the older repository description talks about asking questions to a service, which is different. The supplied brief was followed." },
  { id: "lazem-ide", name: "The Lazem IDE", group: "build", status: "live", url: PAGES + "The-Lazem-IDE/", repo: GH + "The-Lazem-IDE",
    what: "A code editor in the browser. HTML, CSS and JS run for real in a sandboxed preview.",
    detail: "File list, editor with highlighting, and a preview. Files are saved only on your device. Other file types can be edited but not run." },
  { id: "projects-public", name: "Projects Public", group: "discover", status: "live", url: PAGES + "Projects-Public/", repo: GH + "Projects-Public",
    what: "Directory of 100 real projects by other creators.",
    detail: "Checked through the GitHub API on " + CHECKED + ". It separates public source from licensed open source." },
  { id: "build-it", name: "Build it for free", group: "discover", status: "live", url: PAGES + "Build-it-for-free/", repo: GH + "Build-it-for-free",
    what: "Catalog of 100 apps you can get without paying.",
    detail: "97 of 100 licenses were re-fetched on " + CHECKED + " with no mismatch. Three (Inkscape, KeePassXC, OsmAnd) are marked not re-checked in the app." },
  { id: "frontend-docs", name: "Frontend Docs", group: "learn", status: "live", url: PAGES + "Frontend-h/",
    repo: GH + "Frontend-h",
    what: "A read-only documentation website of 26 short frontend lessons (HTML, CSS, JavaScript).",
    detail: "This is the direction Hazem chose for his Frontend-h repository (\"a fully free documentation web\"). A prototype. Lesson facts were checked against MDN on " + CHECKED + ". The text has not been reviewed by a person yet, so treat it as a first version." }
];
