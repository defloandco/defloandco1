(function () {
  var STORAGE_KEY = "sn_blog_preview_mode";
  var activeHeroObjectUrl = "";

  function $(id) {
    return document.getElementById(id);
  }

  function getPreviewContainer() {
    return $("sn-blog-live-preview");
  }

  function getSavedMode() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (error) {
      return;
    }
  }

  function setModeButtons(mode) {
    var buttons = document.querySelectorAll("[data-preview-mode-btn]");
    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-preview-mode-btn") === mode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function setPreviewMode(mode) {
    var normalized = mode === "site" ? "site" : "dark";
    var previewContainer = getPreviewContainer();
    var modeTitle = $("sn-preview-mode-title");
    if (!previewContainer) {
      return normalized;
    }

    previewContainer.setAttribute("data-preview-mode", normalized);
    if (modeTitle) {
      modeTitle.textContent = normalized === "site" ? "site_mode_preview" : "dark_mode_preview";
    }
    setModeButtons(normalized);
    saveMode(normalized);
    return normalized;
  }

  function getPreviewMode() {
    var previewContainer = getPreviewContainer();
    if (!previewContainer) {
      return "dark";
    }
    var mode = previewContainer.getAttribute("data-preview-mode");
    return mode === "site" ? "site" : "dark";
  }

  function getCurrentHeroFileUrl() {
    var heroFileClear = $("hero_file-clear_id");
    if (heroFileClear && heroFileClear.checked) {
      return "";
    }
    var heroFileRow = document.querySelector(".form-row.field-hero_file");
    if (!heroFileRow) {
      return "";
    }
    var currentLink = heroFileRow.querySelector(".file-upload a[href]");
    return currentLink ? currentLink.getAttribute("href") || "" : "";
  }

  function getSelectedHeroFileUrl() {
    var heroFileInput = $("id_hero_file");
    if (!heroFileInput || !heroFileInput.files || !heroFileInput.files.length) {
      if (activeHeroObjectUrl) {
        URL.revokeObjectURL(activeHeroObjectUrl);
        activeHeroObjectUrl = "";
      }
      return "";
    }
    if (activeHeroObjectUrl) {
      URL.revokeObjectURL(activeHeroObjectUrl);
    }
    activeHeroObjectUrl = URL.createObjectURL(heroFileInput.files[0]);
    return activeHeroObjectUrl;
  }

  function escapeHtml(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function renderInlineMarkdown(text) {
    var html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return html;
  }

  function renderMarkdownBlock(text) {
    var trimmed = text.trim();
    if (!trimmed) {
      return "";
    }

    var fenced = trimmed.match(/^```([\s\S]*?)```$/);
    if (fenced) {
      return "<pre><code>" + escapeHtml(fenced[1].trim()) + "</code></pre>";
    }

    var lines = trimmed.split(/\r?\n/).map(function (line) {
      return line.trimRight();
    });

    if (lines.length && lines.every(function (line) { return /^[-*]\s+/.test(line); })) {
      var unorderedItems = lines.map(function (line) {
        return "<li>" + renderInlineMarkdown(line.replace(/^[-*]\s+/, "")) + "</li>";
      }).join("");
      return "<ul>" + unorderedItems + "</ul>";
    }

    if (lines.length && lines.every(function (line) { return /^\d+\.\s+/.test(line); })) {
      var orderedItems = lines.map(function (line) {
        return "<li>" + renderInlineMarkdown(line.replace(/^\d+\.\s+/, "")) + "</li>";
      }).join("");
      return "<ol>" + orderedItems + "</ol>";
    }

    if (lines.length && lines.every(function (line) { return /^>\s?/.test(line); })) {
      var quoteText = lines.map(function (line) { return line.replace(/^>\s?/, ""); }).join("\n");
      return "<blockquote>" + renderInlineMarkdown(quoteText).replaceAll("\n", "<br />") + "</blockquote>";
    }

    return "<p>" + renderInlineMarkdown(trimmed).replaceAll("\n", "<br />") + "</p>";
  }

  function parseArticleBody(text) {
    var lines = text.split(/\r?\n/);
    var sections = [];
    var heading = "";
    var paragraphLines = [];
    var paragraphs = [];

    function flushParagraph() {
      var paragraph = paragraphLines.map(function (line) { return line.trim(); }).join("\n").trim();
      if (paragraph) {
        paragraphs.push(paragraph);
      }
      paragraphLines = [];
    }

    function flushSection() {
      flushParagraph();
      if (heading || paragraphs.length) {
        sections.push({ heading: heading, paragraphs: paragraphs.slice() });
      }
      heading = "";
      paragraphs = [];
    }

    lines.forEach(function (raw) {
      var line = raw.replace(/\s+$/, "");
      var trimmed = line.trim();

      if (/^#{1,6}\s+/.test(trimmed)) {
        flushSection();
        heading = trimmed.replace(/^#{1,6}\s+/, "").trim();
        return;
      }

      if (!trimmed) {
        flushParagraph();
        return;
      }

      paragraphLines.push(line);
    });

    flushSection();
    return sections;
  }

  function renderPreview() {
    var titleInput = $("id_title");
    var subtitleInput = $("id_subtitle");
    var heroUrlInput = $("id_hero_src");
    var articleBodyInput = $("id_article_body");
    var publishedDateInput = $("id_published_date");
    var publishedLabelInput = $("id_published_label");
    var categoryInput = $("id_category");
    var authorInput = $("id_author");

    var previewTitle = $("sn-preview-title");
    var previewTitleOverlay = $("sn-preview-title-overlay");
    var previewSubtitle = $("sn-preview-subtitle");
    var previewSubtitleOverlay = $("sn-preview-subtitle-overlay");
    var previewMeta = $("sn-preview-meta");
    var previewContent = $("sn-preview-content");
    var previewHero = $("sn-preview-hero");
    var previewHeroPlaceholder = $("sn-preview-hero-placeholder");

    if (!titleInput || !previewTitle || !articleBodyInput || !previewContent || !previewHero) {
      return;
    }

    var title = titleInput.value.trim() || "Untitled Blog Post";
    var subtitle = subtitleInput ? subtitleInput.value.trim() : "";
    var heroInputUrl = heroUrlInput ? heroUrlInput.value.trim() : "";
    var heroUrl = heroInputUrl || getSelectedHeroFileUrl() || getCurrentHeroFileUrl();
    var category = categoryInput ? categoryInput.value.trim() : "";
    var author = authorInput ? authorInput.value.trim() : "";
    var publishedLabel = publishedLabelInput ? publishedLabelInput.value.trim() : "";
    var publishedDateRaw = publishedDateInput ? publishedDateInput.value.trim() : "";
    var mode = getPreviewMode();

    previewTitle.textContent = title;
    if (previewTitleOverlay) {
      previewTitleOverlay.textContent = title;
    }
    previewSubtitle.textContent = subtitle;
    if (previewSubtitleOverlay) {
      previewSubtitleOverlay.textContent = subtitle;
    }

    var metaBits = [];
    if (publishedLabel) {
      metaBits.push(publishedLabel);
    } else if (publishedDateRaw) {
      var parsed = new Date(publishedDateRaw + "T00:00:00");
      if (!isNaN(parsed.getTime())) {
        metaBits.push(parsed.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }));
      } else {
        metaBits.push(publishedDateRaw);
      }
    }
    if (category) {
      metaBits.push(category);
    }
    if (author) {
      metaBits.push("by " + author);
    }
    previewMeta.textContent = metaBits.join(" • ") || "Preview";
    if (mode === "site") {
      previewHero.src = heroUrl || "";
      if (previewHeroPlaceholder) {
        previewHeroPlaceholder.style.display = heroUrl ? "none" : "flex";
      }
      previewHero.style.display = heroUrl ? "block" : "none";
    } else {
      previewHero.src = "";
      previewHero.style.display = "none";
      if (previewHeroPlaceholder) {
        previewHeroPlaceholder.style.display = "none";
      }
    }

    var sections = parseArticleBody(articleBodyInput.value || "");
    if (!sections.length) {
      previewContent.innerHTML = "<p><em>Start typing in Article Body to preview content.</em></p>";
      return;
    }

    var html = "";
    sections.forEach(function (section) {
      if (section.heading) {
        html += "<h4>" + escapeHtml(section.heading) + "</h4>";
      }
      section.paragraphs.forEach(function (paragraph) {
        html += renderMarkdownBlock(paragraph);
      });
    });

    previewContent.innerHTML = html;
  }

  function initLivePreview() {
    if (!getPreviewContainer()) {
      return;
    }

    var fields = [
      "id_title",
      "id_subtitle",
      "id_hero_src",
      "id_article_body",
      "id_published_date",
      "id_published_label",
      "id_category",
      "id_author",
    ];

    fields.forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener("input", renderPreview);
      }
    });

    var heroFileInput = $("id_hero_file");
    if (heroFileInput) {
      heroFileInput.addEventListener("change", renderPreview);
    }

    var heroFileClear = $("hero_file-clear_id");
    if (heroFileClear) {
      heroFileClear.addEventListener("change", renderPreview);
    }

    var savedMode = getSavedMode();
    setPreviewMode(savedMode === "site" ? "site" : "dark");

    var buttons = document.querySelectorAll("[data-preview-mode-btn]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var mode = button.getAttribute("data-preview-mode-btn");
        setPreviewMode(mode);
        renderPreview();
      });
    });

    renderPreview();
  }

  function placeGalleryInlineBelowSplit() {
    var form = document.querySelector("body.app-blog.model-blogpost.change-form #content-main > form");
    if (!form) {
      return;
    }

    var galleryField = form.querySelector(".field-gallery");
    if (!galleryField) {
      return;
    }

    var galleryFieldset = galleryField.closest("fieldset.module");
    if (!galleryFieldset || galleryFieldset.parentElement === form) {
      if (galleryFieldset) {
        galleryFieldset.classList.add("sn-blog-gallery-fieldset");
      }
      return;
    }

    galleryFieldset.classList.add("sn-blog-gallery-fieldset");
    form.appendChild(galleryFieldset);
  }

  document.addEventListener("DOMContentLoaded", function () {
    placeGalleryInlineBelowSplit();
    initLivePreview();
  });
})();
