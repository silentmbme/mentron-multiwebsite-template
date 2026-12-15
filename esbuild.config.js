import path from "node:path";
import { fileURLToPath } from "node:url";
import http from "node:http";
import fs from "fs-extra";
import chokidar from "chokidar";
import { build } from "esbuild";
import { sassPlugin } from "esbuild-sass-plugin";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const demoArg = process.argv.find((argument) => argument.startsWith("--demo="));
const demoName = demoArg ? demoArg.split("=")[1] : "corporate";
const demoDir = path.join(rootDir, "demos", demoName);
const srcDir = path.join(demoDir, "src");
const outDir = path.join(demoDir, "dist");
const watchMode = process.argv.includes("--watch");
const portArg = process.argv.find((argument) => argument.startsWith("--port="));
const previewPort = portArg ? Number(portArg.split("=")[1]) : 4174;

if (!fs.existsSync(srcDir)) {
  throw new Error(`Demo source not found: ${srcDir}`);
}

const libraryCopies = [
  ["bootstrap/dist", "bootstrap"],
  ["@popperjs/core/dist", "@popperjs/core"],
  ["@simonwep/pickr/dist", "@simonwep/pickr"],
  ["animate.css", "animate.css"],
  ["animejs/dist", "animejs"],
  ["choices.js", "choices.js"],
  ["gsap/dist", "gsap"],
  ["odometer", "odometer"],
  ["swiper", "swiper"],
  ["wowjs/dist", "wowjs"],
];

function stripByteOrderMarks(markup) {
  return markup.replace(/\uFEFF/g, "").replace(/&#(?:x0*feff|0*65279);?/gi, "");
}

function expandIncludes(source, partialDir, stack = []) {
  return stripByteOrderMarks(source).replace(
    /<!--\s*include\s+([^"\s]+)"?\s*-->/g,
    (match, fileName) => {
      const partialPath = path.join(partialDir, fileName);
      if (!fs.existsSync(partialPath)) return match;
      if (stack.includes(partialPath))
        throw new Error(`Circular HTML include: ${fileName}`);
      return expandIncludes(fs.readFileSync(partialPath, "utf8"), partialDir, [
        ...stack,
        partialPath,
      ]);
    },
  );
}

function normalizeHeadMetadata(html) {
  const chatWidgetOrganization = "306bb946-52a1-41b9-b90e-10b8ce8a48c2";
  const chatWidgetScript = `<script type="module" async src="https://sramatech.com/build/chat-widget.js" data-organization="${chatWidgetOrganization}"></script>`;
  const titleTags = [...html.matchAll(/<title\b[^>]*>[\s\S]*?<\/title>/gi)].map(
    (match) => match[0],
  );
  const seoMeta = new Map();
  const seoPattern = /<meta\b[^>]*>/gi;
  const attr = (tag, name) =>
    tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, "i"))?.[2] ?? "";
  for (const match of html.matchAll(seoPattern)) {
    const tag = match[0];
    const key = attr(tag, "name").toLowerCase() || attr(tag, "property").toLowerCase();
    if (
      key === "description" ||
      key === "robots" ||
      key === "og:title" ||
      key === "og:description" ||
      key === "og:type" ||
      key === "og:site_name" ||
      key === "og:locale" ||
      key === "twitter:card" ||
      key === "twitter:title" ||
      key === "twitter:description"
    ) seoMeta.set(key, tag);
  }

  const plainText = (value) =>
    value
      .replace(/<br\s*\/?\s*>/gi, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&lsquo;|&rsquo;/gi, "'")
      .replace(/&ldquo;|&rdquo;/gi, '"')
      .replace(/&hellip;/gi, "…")
      .replace(/&mdash;/gi, "—")
      .replace(/&ndash;/gi, "–")
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
      .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
      .replace(/\s+/g, " ")
      .trim();
  const escapeAttr = (value) =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const lastTitle = titleTags.at(-1);
  const titleText = lastTitle
    ? plainText(lastTitle.replace(/^<title\b[^>]*>|<\/title>$/gi, ""))
    : plainText(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? demoName);
  const descriptionTag = seoMeta.get("description");
  const rawDescription = descriptionTag
    ? plainText(attr(descriptionTag, "content"))
    : plainText(html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "") ||
      `Explore ${titleText} from Mentron, with practical details and a clear view of this website demo.`;
  const descriptionText = rawDescription.length <= 160
    ? rawDescription
    : `${rawDescription.slice(0, 160).replace(/\s+\S*$/, "").replace(/[.,;:!?]+$/, "")}.`;
  const brandNames = {
    "ai-agency": "Mentron Studio",
    "ai-support-agent": "Mentron AI Support",
    construction: "Mentron Construction",
    corporate: "Mentron",
    course: "Mentron Learn",
    "creative-studio": "Mentron Studio",
    "dance-studio": "Mentron Dance Studio",
    "fashion-store": "Mentron Atelier",
    "fitness-center": "Mentron Fitness",
    furniture: "Mentron Living",
    "grocery-store": "Mentron Market",
    "growth-consulting": "Mentron Growth",
    hotel: "Mentron Hotel",
    "it-services": "Mentron IT",
    logistics: "Mentron Move",
    "marketing-agency": "Mentron Marketing",
    "medical-clinic": "Mentron Care",
    "medical-store": "Mentron Health",
    news: "Mentron Daily",
    restaurant: "Mentron Dining Room",
    "saas-analytics": "Mentron Analytics",
    "skin-care": "Mentron Skin",
    travel: "Mentron Travel",
    "web-hosting": "Mentron Cloud",
  };
  const brandName = brandNames[demoName] ?? "Mentron";
  const meta = (key, value, property = false) =>
    `<meta ${property ? "property" : "name"}="${key}" content="${escapeAttr(value)}" />`;
  const normalized = [
    `<title>${lastTitle ? lastTitle.replace(/^<title\b[^>]*>|<\/title>$/gi, "") : escapeAttr(`${titleText} | ${brandName}`)}</title>`,
    meta("description", descriptionText),
    meta("robots", "index, follow"),
    meta("og:title", titleText, true),
    meta("og:description", descriptionText, true),
    meta("og:type", "website", true),
    meta("og:site_name", brandName, true),
    meta("og:locale", "en_US", true),
    meta("twitter:card", "summary"),
    meta("twitter:title", titleText),
    meta("twitter:description", descriptionText),
  ].join("\n    ");
  html = html
    .replace(
      new RegExp(
        `<script\\b[^>]*\\bdata-organization\\s*=\\s*(["'])${chatWidgetOrganization}\\1[^>]*>[\\s\\S]*?<\\/script>`,
        "gi",
      ),
      "",
    )
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(seoPattern, (tag) => {
      const key = attr(tag, "name").toLowerCase() || attr(tag, "property").toLowerCase();
      return seoMeta.has(key) ? "" : tag;
    });
  if (/<\/head>/i.test(html))
    return html.replace(
      /<\/head>/i,
      `${normalized}\n    ${chatWidgetScript}\n  </head>`,
    );
  if (/<head\b/i.test(html) && /<body\b/i.test(html)) {
    return html.replace(
      /<body\b/i,
      `${normalized}\n    ${chatWidgetScript}\n  </head>\n  <body`,
    );
  }
  if (/<body\b/i.test(html))
    return html.replace(
      /<body\b/i,
      `<head>\n    ${normalized}\n    ${chatWidgetScript}\n  </head>\n  <body`,
    );
  return `${normalized}\n${chatWidgetScript}\n${html}`;
}

async function copyLibraries() {
  for (const [source, target] of libraryCopies) {
    const sourcePath = path.join(rootDir, "node_modules", source);
    if (await fs.pathExists(sourcePath)) {
      await fs.copy(sourcePath, path.join(outDir, "assets", "libs", target));
    }
  }
}

async function copyIfExists(source, target) {
  if (await fs.pathExists(source)) await fs.copy(source, target);
}

async function buildHtml() {
  const htmlDir = path.join(srcDir, "html");
  const partialDir = path.join(htmlDir, "partials");
  const pages = (await fs.readdir(htmlDir)).filter(
    (file) => file.endsWith(".html") && !file.endsWith(".template.html"),
  );
  await fs.ensureDir(path.join(outDir, "html"));
  await Promise.all(
    pages.map(async (file) => {
      const source = await fs.readFile(path.join(htmlDir, file), "utf8");
      const html = normalizeHeadMetadata(expandIncludes(source, partialDir));
      await fs.writeFile(path.join(outDir, "html", file), html);
    }),
  );
  if (demoName === "medical-clinic") {
    const serviceDataPath = path.join(srcDir, "data", "service-pages.json");
    const serviceTemplatePath = path.join(
      htmlDir,
      "service-detail.template.html",
    );
    if (
      (await fs.pathExists(serviceDataPath)) &&
      (await fs.pathExists(serviceTemplatePath))
    ) {
      const services = await fs.readJson(serviceDataPath);
      const template = await fs.readFile(serviceTemplatePath, "utf8");
      const escapeHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      const icon = (name) =>
        /^[a-z0-9-]+$/.test(name) ? name : "ri-heart-pulse-line";
      await Promise.all(
        services.map(async (service) => {
          if (!/^[a-z0-9-]+$/.test(service.slug))
            throw new Error(`Invalid medical service slug: ${service.slug}`);
          const moments = service.moments
            .map(
              (item, index) =>
                `<article class="mc-detail-moment" data-mc-reveal><span class="mc-detail-moment__icon"><i class="${icon(item.icon)}" aria-hidden="true"></i></span><span class="mc-detail-moment__index">0${index + 1}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`,
            )
            .join("\n");
          const steps = service.steps
            .map(
              (item, index) =>
                `<div class="mc-detail-step" data-mc-reveal><span class="mc-detail-step__marker"><b>0${index + 1}</b><i class="ri-arrow-down-line" aria-hidden="true"></i></span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></div></div>`,
            )
            .join("\n");
          const faqs = service.faqs
            .map(
              (item, index) =>
                `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${index ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#faq-${service.slug}-${index}" aria-expanded="${index === 0}" aria-controls="faq-${service.slug}-${index}">${escapeHtml(item.question)}</button></h3><div id="faq-${service.slug}-${index}" class="accordion-collapse collapse ${index ? "" : "show"}" data-bs-parent="#serviceFaq"><div class="accordion-body">${escapeHtml(item.answer)}</div></div></div>`,
            )
            .join("\n");
          const related = service.related
            .map(
              (item) =>
                `<a href="service-${escapeHtml(item.slug)}.html">${escapeHtml(item.title)} <i class="ri-arrow-right-up-line" aria-hidden="true"></i></a>`,
            )
            .join("\n");
          const values = {
            ...service,
            moments,
            steps,
            faqs,
            related,
            appointmentUrl: `index.html?care=${encodeURIComponent(service.careValue)}#appointment`,
          };
          const rendered = template.replace(/{{([a-zA-Z]+)}}/g, (match, key) =>
            key in values
              ? typeof values[key] === "string" &&
                ![
                  "moments",
                  "steps",
                  "faqs",
                  "related",
                  "appointmentUrl",
                ].includes(key)
                ? escapeHtml(values[key])
                : values[key]
              : match,
          );
          const html = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          const fileName = `service-${service.slug}.html`;
          await Promise.all([
            fs.writeFile(path.join(htmlDir, fileName), html),
            fs.writeFile(path.join(outDir, "html", fileName), html),
          ]);
        }),
      );
    }
  }
  if (demoName === "travel") {
    const destinationDataPath = path.join(srcDir, "data", "destinations.json");
    const listingTemplatePath = path.join(
      htmlDir,
      "destinations.template.html",
    );
    const detailTemplatePath = path.join(
      htmlDir,
      "destination-detail.template.html",
    );
    const packagesTemplatePath = path.join(htmlDir, "packages.template.html");
    if (
      (await fs.pathExists(destinationDataPath)) &&
      (await fs.pathExists(listingTemplatePath)) &&
      (await fs.pathExists(detailTemplatePath))
    ) {
      const destinations = await fs.readJson(destinationDataPath);
      const listingTemplate = await fs.readFile(listingTemplatePath, "utf8");
      const detailTemplate = await fs.readFile(detailTemplatePath, "utf8");
      const escapeHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      const destinationBySlug = new Map(
        destinations.map((destination) => [destination.slug, destination]),
      );
      const destinationCards = destinations
        .map((destination) => {
          if (!/^[a-z0-9-]+$/.test(destination.slug))
            throw new Error(
              `Invalid travel destination slug: ${destination.slug}`,
            );
          return `<a class="tr-destination tr-destination--${escapeHtml(destination.slug)}" href="destination-${escapeHtml(destination.slug)}.html" data-tr-reveal><img src="../assets/images/${escapeHtml(destination.image)}" alt="${escapeHtml(destination.imageAlt)}" loading="lazy"><span class="tr-destination__tag">${escapeHtml(destination.category)}</span><span class="tr-destination__copy"><small>${escapeHtml(destination.country.toUpperCase())}</small><b>${escapeHtml(destination.name)}</b><i class="ri-arrow-right-up-line" aria-hidden="true"></i></span></a>`;
        })
        .join("\n");
      const listingSource = listingTemplate.replace(
        "{{destinationCards}}",
        destinationCards,
      );
      const listingHtml = normalizeHeadMetadata(
        expandIncludes(listingSource, partialDir),
      );
      await Promise.all([
        fs.writeFile(
          path.join(htmlDir, "destinations.html"),
          normalizeHeadMetadata(listingSource),
        ),
        fs.writeFile(
          path.join(outDir, "html", "destinations.html"),
          listingHtml,
        ),
      ]);
      if (await fs.pathExists(packagesTemplatePath)) {
        const packagesTemplate = await fs.readFile(
          packagesTemplatePath,
          "utf8",
        );
        const packageCards = destinations
          .map((destination) => {
            const category = destination.category.toUpperCase();
            const kind = category.includes("ISLAND")
              ? "island"
              : category.includes("CITY") || category.includes("CULTURE")
                ? "culture"
                : "wild";
            return `<div class="col-md-6 col-xl-4" data-trip-card data-trip-kind="${kind}"><article class="tr-package-card" data-tr-reveal><a class="tr-package-card__image" href="destination-${escapeHtml(destination.slug)}.html"><img src="../assets/images/${escapeHtml(destination.image)}" alt="${escapeHtml(destination.imageAlt)}" loading="lazy"><span>${escapeHtml(destination.category)}</span><i class="ri-arrow-right-up-line" aria-hidden="true"></i></a><div class="tr-package-card__body"><div class="tr-package-card__meta"><span><i class="ri-time-line" aria-hidden="true"></i> ${escapeHtml(destination.duration)}</span><span><i class="ri-calendar-line" aria-hidden="true"></i> ${escapeHtml(destination.bestTime)}</span></div><h3>${escapeHtml(destination.name)}</h3><p>${escapeHtml(destination.lead)}</p><div class="tr-package-card__foot"><span>From <b>${escapeHtml(destination.price)}</b> <small>/ person</small></span><a href="destination-${escapeHtml(destination.slug)}.html" aria-label="Explore ${escapeHtml(destination.name)}"><i class="ri-arrow-right-line" aria-hidden="true"></i></a></div></div></article></div>`;
          })
          .join("\n");
        const packagesSource = packagesTemplate.replace(
          "{{packageCards}}",
          packageCards,
        );
        const packagesHtml = normalizeHeadMetadata(
          expandIncludes(packagesSource, partialDir),
        );
        await Promise.all([
          fs.writeFile(
            path.join(htmlDir, "packages.html"),
            normalizeHeadMetadata(packagesSource),
          ),
          fs.writeFile(
            path.join(outDir, "html", "packages.html"),
            packagesHtml,
          ),
        ]);
      }
      await Promise.all(
        destinations.map(async (destination) => {
          const imagePath = path.join(
            srcDir,
            "assets",
            "images",
            destination.image,
          );
          if (!(await fs.pathExists(imagePath)))
            throw new Error(
              `Missing travel destination image: ${destination.image}`,
            );
          const shortName = destination.name.split(" &")[0];
          const highlightCards = destination.highlights
            .map(
              (highlight, index) =>
                `<article class="tr-detail-highlight" data-tr-reveal><span>0${index + 1}</span><i class="${["ri-sun-line", "ri-map-pin-line", "ri-sparkling-2-line"][index % 3]}" aria-hidden="true"></i><h3>${escapeHtml(highlight.title)}</h3><p>${escapeHtml(highlight.text)}</p></article>`,
            )
            .join("\n");
          const relatedCards = destination.related
            .map((slug) => {
              const related = destinationBySlug.get(slug);
              if (!related)
                throw new Error(
                  `Unknown related destination ${slug} for ${destination.slug}`,
                );
              return `<a class="tr-destination tr-detail-related__card" href="destination-${escapeHtml(related.slug)}.html" data-tr-reveal><img src="../assets/images/${escapeHtml(related.image)}" alt="${escapeHtml(related.imageAlt)}" loading="lazy"><span class="tr-destination__copy"><small>${escapeHtml(related.country.toUpperCase())}</small><b>${escapeHtml(related.name)}</b><i class="ri-arrow-right-up-line" aria-hidden="true"></i></span></a>`;
            })
            .join("\n");
          const values = {
            ...destination,
            shortName,
            description: destination.lead,
            highlightCards,
            relatedCards,
          };
          const rawFields = new Set(["highlightCards", "relatedCards"]);
          const rendered = detailTemplate.replace(
            /{{([a-zA-Z]+)}}/g,
            (match, key) =>
              key in values
                ? rawFields.has(key)
                  ? values[key]
                  : escapeHtml(values[key])
                : match,
          );
          const detailHtml = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          const fileName = `destination-${destination.slug}.html`;
          await Promise.all([
            fs.writeFile(
              path.join(htmlDir, fileName),
              normalizeHeadMetadata(rendered),
            ),
            fs.writeFile(path.join(outDir, "html", fileName), detailHtml),
          ]);
        }),
      );
    }
  }
  if (demoName === "travel") {
    const blogDataPath = path.join(srcDir, "data", "blog.json");
    const blogListingPath = path.join(htmlDir, "blog.template.html");
    const blogArticlePath = path.join(htmlDir, "blog-detail.template.html");
    if (
      (await fs.pathExists(blogDataPath)) &&
      (await fs.pathExists(blogListingPath)) &&
      (await fs.pathExists(blogArticlePath))
    ) {
      const posts = await fs.readJson(blogDataPath);
      const listingTemplate = await fs.readFile(blogListingPath, "utf8");
      const articleTemplate = await fs.readFile(blogArticlePath, "utf8");
      const escapeBlogHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      const blogImageExists = async (image) => {
        if (
          !(await fs.pathExists(path.join(srcDir, "assets", "images", image)))
        )
          throw new Error(`Missing travel journal image: ${image}`);
      };
      await Promise.all(posts.map((post) => blogImageExists(post.image)));
      const blogCard = (post, index) =>
        `<article class="tr-blog-card ${index === 0 ? "tr-blog-card--feature" : ""}" data-tr-reveal><a class="tr-blog-card__image" href="blog-${escapeBlogHtml(post.slug)}.html"><img src="../assets/images/${escapeBlogHtml(post.image)}" alt="${escapeBlogHtml(post.imageAlt)}" loading="lazy"><span>${escapeBlogHtml(post.category)}</span><i class="ri-arrow-right-up-line" aria-hidden="true"></i></a><div class="tr-blog-card__body"><div class="tr-blog-card__meta"><span>${escapeBlogHtml(post.destination)}</span><i></i><span>${escapeBlogHtml(post.readTime)}</span></div><h3><a href="blog-${escapeBlogHtml(post.slug)}.html">${escapeBlogHtml(post.title)}</a></h3><p>${escapeBlogHtml(post.deck)}</p><div class="tr-blog-card__foot"><span><img src="../assets/images/${escapeBlogHtml(post.authorImage)}" alt="" loading="lazy">${escapeBlogHtml(post.author)}</span><a href="blog-${escapeBlogHtml(post.slug)}.html" aria-label="Read ${escapeBlogHtml(post.title)}"><i class="ri-arrow-right-line" aria-hidden="true"></i></a></div></div></article>`;
      const listingValues = {
        blogCards: posts.map(blogCard).join("\n"),
      };
      const listingSource = listingTemplate.replace(
        /{{([a-zA-Z]+)}}/g,
        (match, key) => (key in listingValues ? listingValues[key] : match),
      );
      const listingHtml = normalizeHeadMetadata(
        expandIncludes(listingSource, partialDir),
      );
      await Promise.all([
        fs.writeFile(
          path.join(htmlDir, "blog.html"),
          normalizeHeadMetadata(listingSource),
        ),
        fs.writeFile(path.join(outDir, "html", "blog.html"), listingHtml),
      ]);
      await Promise.all(
        posts.map(async (post) => {
          if (!/^[a-z0-9-]+$/.test(post.slug))
            throw new Error(`Invalid travel journal slug: ${post.slug}`);
          const articleSections = post.sections
            .map(
              (section) =>
                `<section class="tr-article-section" data-tr-reveal><span class="tr-article-section__index">FIELD NOTE / ${String(post.sections.indexOf(section) + 1).padStart(2, "0")}</span><h2>${escapeBlogHtml(section.heading)}</h2><p>${escapeBlogHtml(section.text)}</p></section>`,
            )
            .join("\n");
          const relatedCards = posts
            .filter((item) => item.slug !== post.slug)
            .slice(0, 2)
            .map(blogCard)
            .join("\n");
          const values = { ...post, articleSections, relatedCards };
          const raw = new Set(["articleSections", "relatedCards"]);
          const rendered = articleTemplate.replace(
            /{{([a-zA-Z]+)}}/g,
            (match, key) =>
              key in values
                ? raw.has(key)
                  ? values[key]
                  : escapeBlogHtml(values[key])
                : match,
          );
          const articleHtml = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          const filename = `blog-${post.slug}.html`;
          await Promise.all([
            fs.writeFile(
              path.join(htmlDir, filename),
              normalizeHeadMetadata(rendered),
            ),
            fs.writeFile(path.join(outDir, "html", filename), articleHtml),
          ]);
        }),
      );
    }
  }
  if (demoName === "it-services") {
    const serviceDataPath = path.join(srcDir, "data", "service-pages.json");
    const serviceTemplatePath = path.join(
      htmlDir,
      "service-detail.template.html",
    );
    if (
      (await fs.pathExists(serviceDataPath)) &&
      (await fs.pathExists(serviceTemplatePath))
    ) {
      const services = await fs.readJson(serviceDataPath);
      const template = await fs.readFile(serviceTemplatePath, "utf8");
      const escapeHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      const icon = (name) =>
        /^[a-z0-9-]+$/.test(name) ? name : "ri-computer-line";
      await Promise.all(
        services.map(async (service) => {
          if (!/^[a-z0-9-]+$/.test(service.slug))
            throw new Error(`Invalid IT service slug: ${service.slug}`);
          const features = service.features
            .map(
              (item, index) =>
                `<article class="it-service-feature" data-it-reveal><span class="it-service-feature__top"><i class="${icon(item.icon)}" aria-hidden="true"></i><b>0${index + 1}</b></span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`,
            )
            .join("\n");
          const steps = service.steps
            .map(
              (item, index) =>
                `<article class="it-service-step" data-it-reveal><span class="it-service-step__number">0${index + 1}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></div><i class="ri-arrow-down-line" aria-hidden="true"></i></article>`,
            )
            .join("\n");
          const faqs = service.faqs
            .map(
              (item, index) =>
                `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${index ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#faq-${service.slug}-${index}" aria-expanded="${index === 0}" aria-controls="faq-${service.slug}-${index}">${escapeHtml(item.question)}</button></h3><div id="faq-${service.slug}-${index}" class="accordion-collapse collapse ${index ? "" : "show"}" data-bs-parent="#serviceFaq"><div class="accordion-body">${escapeHtml(item.answer)}</div></div></div>`,
            )
            .join("\n");
          const related = services
            .filter((item) => item.slug !== service.slug)
            .slice(0, 3)
            .map(
              (item) =>
                `<a href="service-${escapeHtml(item.slug)}.html"><span>${escapeHtml(item.kicker)}</span><b>${escapeHtml(item.title)}</b><i class="ri-arrow-right-up-line" aria-hidden="true"></i></a>`,
            )
            .join("\n");
          const values = { ...service, features, steps, faqs, related };
          let rendered = template.replace(/{{([a-zA-Z]+)}}/g, (match, key) =>
            key in values
              ? ["features", "steps", "faqs", "related"].includes(key)
                ? values[key]
                : escapeHtml(values[key])
              : match,
          );
          let html = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          html = html.replace(
            /<title>[\s\S]*?<\/title>/i,
            `<title>Mentron IT | ${escapeHtml(service.title)}</title>`,
          );
          html = html.replace(
            /<meta\s+name=["']description["'][^>]*>/i,
            `<meta name="description" content="${escapeHtml(service.description)}">`,
          );
          const fileName = `service-${service.slug}.html`;
          await Promise.all([
            fs.writeFile(path.join(htmlDir, fileName), html),
            fs.writeFile(path.join(outDir, "html", fileName), html),
          ]);
        }),
      );
    }
  }
  if (demoName === "it-services") {
    const projectDataPath = path.join(srcDir, "data", "project-pages.json");
    const projectTemplatePath = path.join(
      htmlDir,
      "project-detail.template.html",
    );
    if (
      (await fs.pathExists(projectDataPath)) &&
      (await fs.pathExists(projectTemplatePath))
    ) {
      const projects = await fs.readJson(projectDataPath);
      const template = await fs.readFile(projectTemplatePath, "utf8");
      const escapeHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      await Promise.all(
        projects.map(async (project) => {
          if (!/^[a-z0-9-]+$/.test(project.slug))
            throw new Error(`Invalid IT project slug: ${project.slug}`);
          const metrics = project.metrics
            .map(
              (item, index) =>
                `<article data-it-reveal><span>0${index + 1}</span><b>${escapeHtml(item.value)}</b><small>${escapeHtml(item.label)}</small></article>`,
            )
            .join("\n");
          const related = projects
            .filter((item) => item.slug !== project.slug)
            .slice(0, 3)
            .map(
              (item) =>
                `<a href="project-${escapeHtml(item.slug)}.html"><span>${escapeHtml(item.sector)}</span><b>${escapeHtml(item.title)}</b><i class="ri-arrow-right-up-line" aria-hidden="true"></i></a>`,
            )
            .join("\n");
          const values = { ...project, metrics, related };
          const rendered = template.replace(/{{([a-zA-Z]+)}}/g, (match, key) =>
            key in values
              ? ["metrics", "related"].includes(key)
                ? values[key]
                : escapeHtml(values[key])
              : match,
          );
          let html = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          html = html.replace(
            /<title>[\s\S]*?<\/title>/i,
            `<title>Mentron IT | ${escapeHtml(project.sector)} project</title>`,
          );
          html = html.replace(
            /<meta\s+name=["']description["'][^>]*>/i,
            `<meta name="description" content="${escapeHtml(project.summary)}">`,
          );
          const fileName = `project-${project.slug}.html`;
          await Promise.all([
            fs.writeFile(path.join(htmlDir, fileName), html),
            fs.writeFile(path.join(outDir, "html", fileName), html),
          ]);
        }),
      );
    }
  }
  if (demoName === "it-services") {
    const insightDataPath = path.join(srcDir, "data", "insight-pages.json");
    const insightTemplatePath = path.join(
      htmlDir,
      "insight-detail.template.html",
    );
    const insightsListingPath = path.join(htmlDir, "insights.template.html");
    if (
      (await fs.pathExists(insightDataPath)) &&
      (await fs.pathExists(insightTemplatePath)) &&
      (await fs.pathExists(insightsListingPath))
    ) {
      const insights = await fs.readJson(insightDataPath);
      const template = await fs.readFile(insightTemplatePath, "utf8");
      const listingTemplate = await fs.readFile(insightsListingPath, "utf8");
      const escapeHtml = (value) =>
        String(value).replace(
          /[&<>"']/g,
          (char) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[char],
        );
      const categories = [
        ...new Map(
          insights.map((item) => [item.categorySlug, item.category]),
        ).entries(),
      ];
      const filters = categories
        .map(
          ([slug, label]) =>
            `<button class="it-insight-filter" type="button" data-insight-filter="${escapeHtml(slug)}" aria-pressed="false">${escapeHtml(label)}</button>`,
        )
        .join("\n");
      const makeCard = (item, featured = false) =>
        `<article class="it-insight-card${featured ? " it-insight-card--featured" : ""}" data-it-reveal data-insight-card data-insight-category="${escapeHtml(item.categorySlug)}"><a class="it-insight-card__image" href="insight-${escapeHtml(item.slug)}.html"><img src="../assets/images/${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy" decoding="async"><span><i class="ri-arrow-right-up-line" aria-hidden="true"></i></span></a><div class="it-insight-card__copy"><div class="it-insight-card__meta"><span>${escapeHtml(item.category)}</span><span>${escapeHtml(item.readTime)}</span></div><h3><a href="insight-${escapeHtml(item.slug)}.html">${escapeHtml(item.title)}</a></h3><p>${escapeHtml(item.excerpt)}</p><a class="it-service-text-link" href="insight-${escapeHtml(item.slug)}.html">Read the insight <i class="ri-arrow-right-up-line" aria-hidden="true"></i></a></div></article>`;
      const featured = insights[0];
      const listingValues = {
        featured: makeCard(featured, true),
        filters,
        cards: insights
          .slice(1)
          .map((item) => makeCard(item))
          .join("\n"),
        total: String(insights.length).padStart(2, "0"),
      };
      const listingHtml = normalizeHeadMetadata(
        expandIncludes(
          listingTemplate.replace(/{{([a-zA-Z]+)}}/g, (match, key) =>
            key in listingValues ? listingValues[key] : match,
          ),
          partialDir,
        ),
      );
      await Promise.all([
        fs.writeFile(path.join(htmlDir, "insights.html"), listingHtml),
        fs.writeFile(path.join(outDir, "html", "insights.html"), listingHtml),
      ]);
      await Promise.all(
        insights.map(async (insight) => {
          if (!/^[a-z0-9-]+$/.test(insight.slug))
            throw new Error(`Invalid IT insight slug: ${insight.slug}`);
          const sections = insight.sections
            .map((section, index) => {
              const points = section.points?.length
                ? `<ul>${section.points.map((point) => `<li><i class="ri-check-line" aria-hidden="true"></i>${escapeHtml(point)}</li>`).join("")}</ul>`
                : "";
              return `<section id="insight-section-${index + 1}" class="it-insight-article__section" data-it-reveal><span class="it-insight-article__section-index">0${index + 1}</span><div><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}${points}</div></section>`;
            })
            .join("\n");
          const toc = insight.sections
            .map(
              (section, index) =>
                `<a href="#insight-section-${index + 1}"><span>0${index + 1}</span>${escapeHtml(section.heading)}</a>`,
            )
            .join("\n");
          const related = insights
            .filter((item) => item.slug !== insight.slug)
            .slice(0, 3)
            .map(
              (item) =>
                `<a class="it-insight-related__item" href="insight-${escapeHtml(item.slug)}.html"><img src="../assets/images/${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async"><span><small>${escapeHtml(item.category)} · ${escapeHtml(item.readTime)}</small><b>${escapeHtml(item.title)}</b></span><i class="ri-arrow-right-up-line" aria-hidden="true"></i></a>`,
            )
            .join("\n");
          const values = { ...insight, sections, toc, related };
          const rawKeys = new Set(["sections", "toc", "related"]);
          const rendered = template.replace(/{{([a-zA-Z]+)}}/g, (match, key) =>
            key in values
              ? rawKeys.has(key)
                ? values[key]
                : escapeHtml(values[key])
              : match,
          );
          let html = normalizeHeadMetadata(
            expandIncludes(rendered, partialDir),
          );
          html = html.replace(
            /<title>[\s\S]*?<\/title>/i,
            `<title>Mentron IT Insights | ${escapeHtml(insight.title)}</title>`,
          );
          html = html.replace(
            /<meta\s+name=["']description["'][^>]*>/i,
            `<meta name="description" content="${escapeHtml(insight.excerpt)}">`,
          );
          const fileName = `insight-${insight.slug}.html`;
          await Promise.all([
            fs.writeFile(path.join(htmlDir, fileName), html),
            fs.writeFile(path.join(outDir, "html", fileName), html),
          ]);
        }),
      );
    }
  }
}

async function compileStyles() {
  await build({
    entryPoints: {
      "assets/css/variables": path.join(srcDir, "assets/scss/_variables.scss"),
      "assets/css/styles": path.join(srcDir, "assets/scss/styles.scss"),
      "assets/css/icons": path.join(srcDir, "assets/scss/icons.scss"),
    },
    outdir: outDir,
    bundle: false,
    minify: false,
    sourcemap: true,
    logLevel: "warning",
    plugins: [sassPlugin()],
  });
}

async function buildSite() {
  await fs.ensureDir(outDir);
  await Promise.all([
    copyIfExists(
      path.join(srcDir, "assets/images"),
      path.join(outDir, "assets/images"),
    ),
    copyIfExists(
      path.join(srcDir, "assets/fonts"),
      path.join(outDir, "assets/fonts"),
    ),
    copyIfExists(
      path.join(srcDir, "assets/js"),
      path.join(outDir, "assets/js"),
    ),
    copyIfExists(
      path.join(srcDir, "assets/icon-fonts"),
      path.join(outDir, "assets/icon-fonts"),
    ),
  ]);
  await Promise.all([buildHtml(), compileStyles(), copyLibraries()]);
  console.log(
    `${demoName} demo build complete: ${path.join(outDir, "html", "index.html")}`,
  );
}

await buildSite();

if (watchMode) {
  const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".ico": "image/x-icon",
  };
  const server = http.createServer(async (request, response) => {
    const pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    const requested = pathname === "/" ? "/html/index.html" : pathname;
    const filePath = path.resolve(outDir, `.${requested}`);
    if (!filePath.startsWith(`${outDir}${path.sep}`)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    try {
      const stat = await fs.stat(filePath);
      const servedPath = stat.isDirectory()
        ? path.join(filePath, "index.html")
        : filePath;
      const content = await fs.readFile(servedPath);
      response.writeHead(200, {
        "Content-Type":
          contentTypes[path.extname(servedPath).toLowerCase()] ||
          "application/octet-stream",
      });
      response.end(content);
    } catch {
      response.writeHead(404).end("Not found");
    }
  });
  server.listen(previewPort, "127.0.0.1", () =>
    console.log(
      `Local (${demoName}): http://localhost:${previewPort}/html/index.html`,
    ),
  );

  let timer;
  chokidar
    .watch(path.join(srcDir, "**/*"), { ignoreInitial: true })
    .on("all", () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        try {
          await buildSite();
        } catch (error) {
          console.error(error);
        }
      }, 120);
    });
}
