/* The footer on the "page not found" page (404.html). */
import { PROJECTS, renderSiteFoot } from "./seventhcampus-core.js";
renderSiteFoot(document.getElementById("siteFoot"), "", { name: PROJECTS.earthling.name });
