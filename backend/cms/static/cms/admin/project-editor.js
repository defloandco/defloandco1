(function () {
  var STORAGE_KEY = "sn_project_preview_mode";
  var activeHeroObjectUrl = "";

  function $(id) {
    return document.getElementById(id);
  }

  function getPreviewContainer() {
    return $("sn-project-live-preview");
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
    var buttons = document.querySelectorAll("[data-project-preview-mode-btn]");
    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-project-preview-mode-btn") === mode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function setPreviewMode(mode) {
    var normalized = mode === "site" ? "site" : "dark";
    var container = getPreviewContainer();
    var modeTitle = $("sn-project-preview-mode-title");
    if (!container) {
      return normalized;
    }
    container.setAttribute("data-preview-mode", normalized);
    if (modeTitle) {
      modeTitle.textContent = normalized === "site" ? "site_mode_preview" : "dark_mode_preview";
    }
    setModeButtons(normalized);
    saveMode(normalized);
    return normalized;
  }

  function getPreviewMode() {
    var container = getPreviewContainer();
    if (!container) {
      return "dark";
    }
    var mode = container.getAttribute("data-preview-mode");
    return mode === "site" ? "site" : "dark";
  }

  function setText(id, value, fallback) {
    var el = $(id);
    if (!el) {
      return;
    }
    var text = (value || "").trim();
    el.textContent = text || (fallback || "");
  }

  function formatParagraph(text) {
    return (text || "").trim().replaceAll("\n", "\n");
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

  function getInlineGallerySources() {
    var rows = document.querySelectorAll("tr.dynamic-images");
    var items = [];

    rows.forEach(function (row) {
      if (row.classList.contains("empty-form")) {
        return;
      }

      var deleteField = row.querySelector('td.field-DELETE input[type="checkbox"]');
      if (deleteField && deleteField.checked) {
        return;
      }

      var previewImg = row.querySelector("td.field-preview img");
      if (previewImg && previewImg.getAttribute("src")) {
        items.push({
          src: previewImg.getAttribute("src"),
          alt: previewImg.getAttribute("alt") || "Project image",
        });
        return;
      }

      var srcInput = row.querySelector("td.field-src input");
      var srcValue = srcInput && srcInput.value ? srcInput.value.trim() : "";
      if (srcValue) {
        items.push({
          src: srcValue,
          alt: "Project image",
        });
      }
    });

    return items.slice(0, 9);
  }

  function renderGallery() {
    var gallery = $("sn-project-preview-gallery");
    if (!gallery) {
      return;
    }

    var items = getInlineGallerySources();
    if (!items.length) {
      gallery.innerHTML = '<div class="sn-project-preview-gallery-empty">Add project images in the inline table to preview gallery output.</div>';
      return;
    }

    var gridPattern = [
      { left: 60, right: 40, height: 600, side: "left" },
      { left: 60, right: 40, height: 500, side: "right" },
      { left: 65, right: 35, height: 550, side: "left" },
      { left: 55, right: 45, height: 480, side: "right" },
      { left: 70, right: 30, height: 620, side: "left" },
      { left: 50, right: 50, height: 520, side: "right" },
      { left: 55, right: 45, height: 580, side: "left" },
      { left: 58, right: 42, height: 460, side: "right" },
      { left: 68, right: 32, height: 600, side: "left" },
      { left: 52, right: 48, height: 540, side: "right" },
    ];

    var fullWidthIndex = items.length <= 6 ? 3 : 5;
    var html = "";
    var nonFullIndex = 0;

    items.forEach(function (item, index) {
      if (index === fullWidthIndex) {
        html += '<figure class="sn-project-preview-gallery-item is-full"><img src="' + item.src + '" alt="' + item.alt + '" /></figure>';
        return;
      }

      var pattern = gridPattern[nonFullIndex % gridPattern.length];
      nonFullIndex += 1;
      html += (
        '<article class="sn-project-preview-gallery-item is-split ' + pattern.side + '" style="grid-template-columns:' + pattern.left + '% ' + pattern.right + '%;">' +
        '<div class="media" style="height:' + pattern.height + 'px;"><img src="' + item.src + '" alt="' + item.alt + '" /></div>' +
        '<div class="spacer"></div>' +
        "</article>"
      );
    });
    gallery.innerHTML = html;
  }

  function renderProjectPreview() {
    if (!$("sn-project-live-preview")) {
      return;
    }

    var title = $("id_title");
    var subtitle = $("id_subtitle");
    var heroSrc = $("id_hero_src");
    var overviewTitle = $("id_overview_title");
    var overview1 = $("id_overview_paragraph_1");
    var overview2 = $("id_overview_paragraph_2");
    var location = $("id_location");
    var projectType = $("id_project_type");
    var built = $("id_built");
    var size = $("id_size");
    var philosophyTitle = $("id_philosophy_title");
    var philosophyQuote = $("id_philosophy_quote");
    var philosophyAttribution = $("id_philosophy_attribution");

    var previewHero = $("sn-project-preview-hero");
    var previewHeroPlaceholder = $("sn-project-preview-hero-placeholder");
    var mode = getPreviewMode();

    if (!title || !previewHero) {
      return;
    }

    var heroUrl = (heroSrc && heroSrc.value ? heroSrc.value.trim() : "") || getSelectedHeroFileUrl() || getCurrentHeroFileUrl();

    if (mode === "site") {
      previewHero.src = heroUrl || "";
      previewHero.style.display = heroUrl ? "block" : "none";
      if (previewHeroPlaceholder) {
        previewHeroPlaceholder.style.display = heroUrl ? "none" : "flex";
      }
    } else {
      previewHero.src = "";
      previewHero.style.display = "none";
      if (previewHeroPlaceholder) {
        previewHeroPlaceholder.style.display = "none";
      }
    }

    setText("sn-project-preview-title", title.value, "Untitled Project");
    setText("sn-project-preview-subtitle", subtitle ? subtitle.value : "", "Project Subtitle");
    setText("sn-project-preview-overview-title", overviewTitle ? overviewTitle.value : "", "Overview");
    setText("sn-project-preview-overview-1", formatParagraph(overview1 ? overview1.value : ""), "Overview paragraph one.");
    setText("sn-project-preview-overview-2", formatParagraph(overview2 ? overview2.value : ""), "");
    setText("sn-project-preview-location", location ? location.value : "", "Not set");
    setText("sn-project-preview-project-type", projectType ? projectType.value : "", "Not set");
    setText("sn-project-preview-built", built ? built.value : "", "Not set");
    setText("sn-project-preview-size", size ? size.value : "", "Not set");
    setText("sn-project-preview-philosophy-title", philosophyTitle ? philosophyTitle.value : "", "Design Philosophy");
    setText("sn-project-preview-philosophy-quote", philosophyQuote ? philosophyQuote.value : "", "Philosophy quote appears here.");
    setText("sn-project-preview-philosophy-attribution", philosophyAttribution ? philosophyAttribution.value : "", "");

    renderGallery();
  }

  function placeImagesInlineBelowSplit() {
    var form = document.querySelector("#content-main > form");
    if (!form) {
      return;
    }

    var wrapper = form.querySelector(":scope > div");
    var imagesGroup = form.querySelector("#images-group");
    if (!wrapper || !imagesGroup) {
      return;
    }

    if (imagesGroup.parentElement !== form) {
      form.insertBefore(imagesGroup, wrapper.nextSibling);
    }
  }

  function applyImageInputHints() {
    var srcInputs = document.querySelectorAll('tr.dynamic-images td.field-src input');
    srcInputs.forEach(function (input) {
      input.placeholder = "https://...";
      input.setAttribute("spellcheck", "false");
      input.autocomplete = "off";
      input.addEventListener("input", renderProjectPreview);
    });

    var sortInputs = document.querySelectorAll('tr.dynamic-images td.field-sort_order input');
    sortInputs.forEach(function (input, index) {
      if (!input.value) {
        input.value = String(index);
      }
      input.min = "0";
      input.step = "1";
      input.style.maxWidth = "80px";
    });

    var fileInputs = document.querySelectorAll('tr.dynamic-images td.field-file input[type="file"]');
    fileInputs.forEach(function (input) {
      input.addEventListener("change", renderProjectPreview);
    });

    var deleteInputs = document.querySelectorAll('tr.dynamic-images td.field-DELETE input[type="checkbox"]');
    deleteInputs.forEach(function (input) {
      input.addEventListener("change", renderProjectPreview);
    });
  }

  function wirePrimaryFields() {
    var ids = [
      "id_title",
      "id_subtitle",
      "id_hero_src",
      "id_overview_title",
      "id_overview_paragraph_1",
      "id_overview_paragraph_2",
      "id_location",
      "id_project_type",
      "id_built",
      "id_size",
      "id_philosophy_title",
      "id_philosophy_quote",
      "id_philosophy_attribution",
    ];

    ids.forEach(function (id) {
      var el = $(id);
      if (el) {
        el.addEventListener("input", renderProjectPreview);
      }
    });

    var heroFileInput = $("id_hero_file");
    if (heroFileInput) {
      heroFileInput.addEventListener("change", renderProjectPreview);
    }

    var heroFileClear = $("hero_file-clear_id");
    if (heroFileClear) {
      heroFileClear.addEventListener("change", renderProjectPreview);
    }
  }

  function initProjectEditor() {
    placeImagesInlineBelowSplit();
    applyImageInputHints();
    if (!$("sn-project-live-preview")) {
      return;
    }

    var savedMode = getSavedMode();
    setPreviewMode(savedMode === "site" ? "site" : "dark");

    var modeButtons = document.querySelectorAll("[data-project-preview-mode-btn]");
    modeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var mode = button.getAttribute("data-project-preview-mode-btn");
        setPreviewMode(mode);
        renderProjectPreview();
      });
    });

    wirePrimaryFields();
    renderProjectPreview();
  }

  document.addEventListener("DOMContentLoaded", initProjectEditor);
})();
