const state = {
  prompts: [],
  filtered: [],
  selectedId: "",
  imageIndex: 0,
  canvaCategory: "presentation",
  canvaOutputMode: "default",
  canvaAiPrompt: "",
  canvaAiModel: "",
  canvaAiDirty: false,
  canvaAiGenerating: false,
  canvaAiSourceId: "",
  canvaPdfFile: null,
};

const CATEGORY_VI = {
  "Editorial & Business": "Biên tập & Kinh doanh",
  "Pop, Youth & Street": "Trẻ trung & Đường phố",
  Typography: "Kiểu chữ",
  "Artistic & Avant-Garde": "Nghệ thuật & Phá cách",
  "Professional & Product": "Chuyên nghiệp & Sản phẩm",
  "Sports & Energy": "Thể thao & Năng lượng",
  Other: "Khác",
};

const TITLE_VI = {
  "modern-newspaper": "Báo chí hiện đại",
  "sharp-edged-minimalism": "Tối giản sắc nét",
  "yellow-x-black": "Biên tập vàng và đen",
  "black-x-orange-style": "Sáng tạo đen và cam",
  "manga-style": "Truyện tranh manga",
  "magazine-style": "Tạp chí thời thượng",
  "neo-retro-dev-deck-pixel-infographic-editorial": "Công nghệ pixel hoài cổ",
  "pink-street-style": "Đường phố sắc hồng",
  "mincho-font-handwritten-mix": "Mincho và chữ viết tay",
  "for-seminar-use-minimal-text": "Hội thảo ít chữ",
  "royal-blue-and-red": "Màu nước xanh hoàng gia và đỏ",
  "studio-mockup-premium": "Studio mockup cao cấp",
  "sports-athletic-energy": "Thể thao giàu năng lượng",
  "classic-pop": "Cổ điển và Pop",
  "tech-art-neon": "Công nghệ nghệ thuật neon",
  "digital-neo-pop": "Kỹ thuật số Neo Pop",
  "anti-gravity-artifact-deck": "Sản phẩm số phi trọng lực",
  "deformed-flat-persona": "Nhân vật phẳng cách điệu",
};

const CANVA_CATEGORIES = {
  design: {
    label: "Thiết kế",
    defaultFormat: "document",
    help: "Tài liệu, bìa, sơ yếu lý lịch, website và bảng ý tưởng.",
    placeholder: "Ví dụ: Cẩm nang xây dựng thương hiệu cá nhân cho freelancer",
    variants: "A4 document, presentation cover and web page header",
  },
  social: {
    label: "Mạng xã hội",
    defaultFormat: "instagram_post",
    help: "Nội dung có hook mạnh, đọc nhanh trên điện thoại và CTA rõ ràng.",
    placeholder: "Ví dụ: Ra mắt tính năng tiết kiệm tự động cho người trẻ",
    variants: "Instagram Post, Instagram Story, Facebook Post and LinkedIn Post",
  },
  presentation: {
    label: "Bài thuyết trình",
    defaultFormat: "presentation",
    help: "Slide, pitch deck và video presentation theo một mạch kể chuyện thống nhất.",
    placeholder: "Ví dụ: Giới thiệu ứng dụng quản lý tài chính cá nhân cho nhà đầu tư",
    variants: "16:9 presentation, vertical mobile deck and PDF handout",
  },
  marketing: {
    label: "Marketing",
    defaultFormat: "flyer",
    help: "Tờ rơi, brochure, quảng cáo và infographic hướng đến chuyển đổi.",
    placeholder: "Ví dụ: Chiến dịch khai trương quán cà phê cuối tuần này",
    variants: "A4 flyer, social post, email newsletter and display ad",
  },
  poster: {
    label: "Poster",
    defaultFormat: "poster",
    help: "Poster quảng bá, sự kiện, phim, học thuật và treo lớp học với hệ phân cấp nhìn từ xa.",
    placeholder: "Ví dụ: Poster cho đêm nhạc acoustic gây quỹ vào tối thứ Bảy",
    variants: "A3 print poster, vertical social poster and landscape digital screen",
  },
  invitation: {
    label: "Thiệp & Thiệp mời",
    defaultFormat: "invitation",
    help: "Thiệp mời, thông báo sự kiện, thiệp cảm ơn và thiệp chúc mừng.",
    placeholder: "Ví dụ: Thiệp mời tiệc kỷ niệm công ty 10 năm",
    variants: "print invitation, email invitation and social announcement",
  },
  logo: {
    label: "Logo",
    defaultFormat: "logo",
    help: "Logo chính, wordmark và bảng nhận diện có thể dùng trên nhiều nền.",
    placeholder: "Ví dụ: Logo cho thương hiệu cà phê thủ công tên Mộc",
    variants: "primary logo, icon mark, horizontal lockup and monochrome version",
  },
  education: {
    label: "Hoạt động học tập",
    defaultFormat: "worksheet",
    help: "Phiếu bài tập, giáo án, flashcard, quiz và slide lớp học dễ sử dụng.",
    placeholder: "Ví dụ: Bài tập nhận biết hệ Mặt Trời cho học sinh lớp 5",
    variants: "printable A4 worksheet, answer key and classroom presentation",
  },
};

const CANVA_FORMATS = {
  document: { category: "design", labelVi: "Tài liệu A4", label: "A4 portrait document", pages: 6, multiPage: true, rules: "Build a strong cover, a useful table of contents when needed, scannable sections, and a clear closing summary." },
  ebook_cover: { category: "design", labelVi: "Bìa ebook", label: "portrait ebook cover", pages: 1, multiPage: false, rules: "Make the title readable at thumbnail size. Use one memorable focal image and reserve a clean area for author and subtitle." },
  resume: { category: "design", labelVi: "CV / Hồ sơ năng lực", label: "A4 professional resume or capability profile", pages: 2, multiPage: true, rules: "Prioritize scanning order, measurable achievements, contact details, and print-safe typography. Do not use decorative skill bars." },
  website: { category: "design", labelVi: "Trang web Canva", label: "responsive Canva one-page website", pages: 6, multiPage: true, rules: "Treat each page as a website section: hero, value proposition, proof, offer, FAQ, and final CTA. Maintain a clear mobile reading order." },
  whiteboard: { category: "design", labelVi: "Bảng ý tưởng", label: "collaborative Canva whiteboard", pages: 1, multiPage: false, rules: "Organize ideas into named zones with editable sticky notes, connectors, priorities, owners, and next actions." },

  instagram_post: { category: "social", labelVi: "Bài đăng Instagram 1:1", label: "1080 × 1080 px Instagram post", pages: 1, multiPage: false, rules: "Use one scroll-stopping hook, one focal visual, minimal supporting copy, and a specific CTA. It must read clearly on a phone." },
  carousel: { category: "social", labelVi: "Instagram carousel 4:5", label: "1080 × 1350 px Instagram carousel", pages: 7, multiPage: true, rules: "Page 1 is a bold hook, middle pages each teach one idea, and the last page gives a save/share/follow CTA. Add subtle progress cues." },
  story: { category: "social", labelVi: "Story / Reel dọc 9:16", label: "1080 × 1920 px vertical Story or Reel", pages: 5, multiPage: true, rules: "Keep essential text away from interface zones. Use short scenes, bold captions, visual rhythm, and a final action prompt." },
  facebook_post: { category: "social", labelVi: "Bài đăng Facebook", label: "1200 × 1500 px Facebook feed post", pages: 1, multiPage: false, rules: "Lead with a clear benefit and recognizable visual. Keep the headline short and reserve space for the caption to carry details." },
  linkedin_post: { category: "social", labelVi: "Bài đăng LinkedIn", label: "1200 × 1200 px LinkedIn post", pages: 1, multiPage: false, rules: "Use a credible business insight, restrained visual hierarchy, one evidence point, and a discussion-oriented CTA." },
  youtube_thumbnail: { category: "social", labelVi: "Ảnh bìa YouTube", label: "1280 × 720 px YouTube thumbnail", pages: 1, multiPage: false, rules: "Use no more than five headline words, strong subject separation, high contrast, and a composition readable at very small size." },

  presentation: { category: "presentation", labelVi: "Bài thuyết trình 16:9", label: "16:9 widescreen presentation", pages: 10, multiPage: true, rules: "Create a narrative arc: decisive cover, context, problem, insight, solution, proof, plan, and conclusion. Use one message per slide." },
  pitch_deck: { category: "presentation", labelVi: "Pitch deck gọi vốn", label: "16:9 investor pitch deck", pages: 12, multiPage: true, rules: "Include problem, customer, solution, product, market, business model, traction, competition, go-to-market, team, financial logic, and ask. Never invent metrics." },
  training_deck: { category: "presentation", labelVi: "Slide đào tạo", label: "16:9 training presentation", pages: 12, multiPage: true, rules: "State learning objectives, chunk concepts into short modules, include examples and knowledge checks, then close with a practical action plan." },
  video: { category: "presentation", labelVi: "Video presentation 16:9", label: "16:9 video presentation", pages: 8, multiPage: true, rules: "Plan concise scenes with editable text overlays, deliberate transitions, voiceover-friendly pacing, and a final CTA. Avoid constant motion." },

  flyer: { category: "marketing", labelVi: "Tờ rơi A4", label: "A4 promotional flyer", pages: 1, multiPage: false, rules: "Balance a strong offer with benefits, essential details, contact information, QR-code space, and one dominant CTA." },
  brochure: { category: "marketing", labelVi: "Brochure gấp ba", label: "A4 tri-fold brochure", pages: 2, multiPage: true, rules: "Respect the six-panel fold order. Design a cover, concise value story, service or product sections, proof, contact details, and back panel." },
  infographic: { category: "marketing", labelVi: "Infographic dọc", label: "vertical infographic", pages: 1, multiPage: false, rules: "Create a top-to-bottom information path with one key takeaway, grouped evidence, editable charts, and clearly separated source notes." },
  newsletter: { category: "marketing", labelVi: "Bản tin email", label: "responsive email newsletter", pages: 1, multiPage: false, rules: "Use a compact header, lead story, scannable secondary blocks, and button-like CTAs. Keep the layout safe for narrow screens." },
  ad_banner: { category: "marketing", labelVi: "Banner quảng cáo", label: "digital display advertising banner", pages: 1, multiPage: false, rules: "Use one offer, one product or subject, one brand cue, and one short CTA. Preserve high legibility at small display sizes." },

  poster: { category: "poster", labelVi: "Poster quảng bá A3", label: "A3 portrait promotional poster", pages: 1, multiPage: false, rules: "Build a three-second hierarchy: campaign headline, central benefit or visual, essential details, and one CTA. Keep everything print-safe and legible from several meters away." },
  event_poster: { category: "poster", labelVi: "Poster sự kiện", label: "A3 event poster", pages: 1, multiPage: false, rules: "Make the event name, date, time, venue, featured participant, ticket or RSVP action, and QR-code area instantly scannable. Use one dramatic focal visual." },
  movie_poster: { category: "poster", labelVi: "Poster phim / chương trình", label: "cinematic portrait poster", pages: 1, multiPage: false, rules: "Create an original cinematic key visual, concise title treatment, deliberate billing area, release information, and strong genre cues without copying an existing film campaign." },
  research_poster: { category: "poster", labelVi: "Poster nghiên cứu A0", label: "A0 landscape academic research poster", pages: 1, multiPage: false, rules: "Use a clear reading path for title, authors, question, method, findings, editable charts, conclusion, sources, affiliations, and QR code. It must remain readable at print scale without dense paragraphs." },
  classroom_poster: { category: "poster", labelVi: "Poster lớp học", label: "printable classroom learning poster", pages: 1, multiPage: false, rules: "Teach one concept with a memorable title, simple diagram or visual model, concise labels, and age-appropriate examples. Make it readable from the back of a classroom." },
  quote_poster: { category: "poster", labelVi: "Poster câu trích dẫn", label: "typography-led quote poster", pages: 1, multiPage: false, rules: "Treat the quotation as the main visual element, preserve exact wording and attribution, and use one restrained supporting motif rather than generic decorative imagery." },

  invitation: { category: "invitation", labelVi: "Thiệp mời 5 × 7 inch", label: "5 × 7 inch portrait invitation", pages: 2, multiPage: true, rules: "Front: event identity and emotional tone. Back: date, time, venue, dress code, RSVP, and QR-code space in a highly readable order." },
  announcement: { category: "invitation", labelVi: "Thông báo sự kiện", label: "digital event announcement", pages: 1, multiPage: false, rules: "Make the event name, date, location, and response action immediately visible while preserving a celebratory focal visual." },
  greeting_card: { category: "invitation", labelVi: "Thiệp chúc mừng", label: "folded greeting card", pages: 2, multiPage: true, rules: "Design a memorable front and a spacious inside message area. Keep fold-safe margins and avoid putting critical elements on the crease." },
  thank_you_card: { category: "invitation", labelVi: "Thiệp cảm ơn", label: "print and digital thank-you card", pages: 2, multiPage: true, rules: "Make gratitude the main message, leave room for a personal note or signature, and create both front and inside/back treatments." },

  logo: { category: "logo", labelVi: "Logo chính", label: "original vector-ready brand logo", pages: 1, multiPage: false, rules: "Create a simple original mark and wordmark with strong silhouette, balanced spacing, and no mockup. It must work in one color, at 24 px, and on light or dark backgrounds." },
  wordmark: { category: "logo", labelVi: "Logo chữ / Wordmark", label: "custom typographic wordmark", pages: 1, multiPage: false, rules: "Focus on distinctive letterforms, kerning, readability, and one ownable typographic gesture. Avoid generic font-only output and decorative clutter." },
  brand_board: { category: "logo", labelVi: "Bảng nhận diện thương hiệu", label: "brand identity board", pages: 1, multiPage: false, rules: "Show the primary logo, icon mark, lockups, safe space, minimum size, color palette, type hierarchy, and correct light/dark applications." },

  worksheet: { category: "education", labelVi: "Phiếu bài tập A4", label: "printable A4 student worksheet", pages: 2, multiPage: true, rules: "State simple instructions, provide age-appropriate tasks and generous writing space, then place a clearly separated answer key on the final page." },
  lesson_plan: { category: "education", labelVi: "Giáo án A4", label: "A4 teacher lesson plan", pages: 3, multiPage: true, rules: "Include objectives, materials, preparation, timed activities, differentiation, assessment, and teacher notes in a practical classroom sequence." },
  flashcards: { category: "education", labelVi: "Bộ flashcard", label: "printable educational flashcard set", pages: 12, multiPage: true, rules: "Use one concept per card, consistent front/back logic, large type, clear imagery, and cut-safe margins. Keep the difficulty consistent." },
  quiz: { category: "education", labelVi: "Quiz tương tác", label: "interactive classroom quiz", pages: 10, multiPage: true, rules: "Alternate question and reveal slides, show progress, keep answer choices readable, and end with a score interpretation or review activity." },
  learning_presentation: { category: "education", labelVi: "Slide bài giảng", label: "16:9 classroom learning presentation", pages: 12, multiPage: true, rules: "Open with a learning goal, explain with concrete examples, add frequent participation prompts, and end with recap and exit ticket." },
};

const elements = {
  search: document.querySelector("#searchInput"),
  list: document.querySelector("#promptList"),
  count: document.querySelector("#promptCount"),
  loading: document.querySelector("#loadingState"),
  empty: document.querySelector("#emptyState"),
  detail: document.querySelector("#detailView"),
  category: document.querySelector("#categoryLabel"),
  title: document.querySelector("#promptTitle"),
  prompt: document.querySelector("#promptText"),
  charCount: document.querySelector("#charCount"),
  copy: document.querySelector("#copyButton"),
  notebooklmButton: document.querySelector("#notebooklmButton"),
  canvaButton: document.querySelector("#canvaButton"),
  previewTab: document.querySelector("#previewTab"),
  promptTab: document.querySelector("#promptTab"),
  previewPanel: document.querySelector("#previewPanel"),
  promptPanel: document.querySelector("#promptPanel"),
  previewImage: document.querySelector("#previewImage"),
  previewFallback: document.querySelector("#previewFallback"),
  previewStage: document.querySelector("#previewStage"),
  previewMeta: document.querySelector("#previewMeta"),
  previewNote: document.querySelector("#previewNote"),
  thumbnails: document.querySelector("#thumbnails"),
  source: document.querySelector("#sourceLink"),
  mockTitle: document.querySelector("#mockTitle"),
  toast: document.querySelector("#toast"),
  menu: document.querySelector("#menuButton"),
  sidebar: document.querySelector("#sidebar"),
  scrim: document.querySelector("#scrim"),
  canvaModal: document.querySelector("#canvaModal"),
  canvaModalBackdrop: document.querySelector("#canvaModalBackdrop"),
  canvaClose: document.querySelector("#canvaClose"),
  canvaForm: document.querySelector("#canvaForm"),
  canvaThemeName: document.querySelector("#canvaThemeName"),
  canvaCategoryList: document.querySelector("#canvaCategoryList"),
  canvaCategoryHelp: document.querySelector("#canvaCategoryHelp"),
  canvaTopic: document.querySelector("#canvaTopic"),
  canvaPdfInput: document.querySelector("#canvaPdfInput"),
  canvaPdfDrop: document.querySelector("#canvaPdfDrop"),
  canvaPdfName: document.querySelector("#canvaPdfName"),
  canvaPdfMeta: document.querySelector("#canvaPdfMeta"),
  canvaPdfAction: document.querySelector("#canvaPdfAction"),
  canvaPdfRemove: document.querySelector("#canvaPdfRemove"),
  canvaFormat: document.querySelector("#canvaFormat"),
  canvaPages: document.querySelector("#canvaPages"),
  canvaAudience: document.querySelector("#canvaAudience"),
  canvaGoal: document.querySelector("#canvaGoal"),
  canvaLanguage: document.querySelector("#canvaLanguage"),
  canvaBrand: document.querySelector("#canvaBrand"),
  canvaColors: document.querySelector("#canvaColors"),
  canvaRequirements: document.querySelector("#canvaRequirements"),
  canvaVariants: document.querySelector("#canvaVariants"),
  canvaBrandKit: document.querySelector("#canvaBrandKit"),
  canvaPremium: document.querySelector("#canvaPremium"),
  canvaEditable: document.querySelector("#canvaEditable"),
  canvaResize: document.querySelector("#canvaResize"),
  canvaAiAssets: document.querySelector("#canvaAiAssets"),
  canvaTranslate: document.querySelector("#canvaTranslate"),
  canvaPromptOutput: document.querySelector("#canvaPromptOutput"),
  canvaPromptCount: document.querySelector("#canvaPromptCount"),
  canvaRegenerate: document.querySelector("#canvaRegenerate"),
  canvaDefaultTab: document.querySelector("#canvaDefaultTab"),
  canvaAiTab: document.querySelector("#canvaAiTab"),
  canvaDefaultPanel: document.querySelector("#canvaDefaultPanel"),
  canvaAiPanel: document.querySelector("#canvaAiPanel"),
  canvaAiEmpty: document.querySelector("#canvaAiEmpty"),
  canvaAiLoading: document.querySelector("#canvaAiLoading"),
  canvaAiLoadingMessage: document.querySelector("#canvaAiLoadingMessage"),
  canvaGenerateAi: document.querySelector("#canvaGenerateAi"),
  canvaAiPromptOutput: document.querySelector("#canvaAiPromptOutput"),
  canvaCopy: document.querySelector("#canvaCopy"),
  canvaOpen: document.querySelector("#canvaOpen"),
};

function selectedPrompt() {
  return state.prompts.find((prompt) => prompt.id === state.selectedId);
}

function categoryNameVi(prompt) {
  return prompt.categoryVi || CATEGORY_VI[prompt.category] || prompt.category;
}

function titleNameVi(prompt) {
  return prompt.titleVi || TITLE_VI[prompt.id] || prompt.title;
}

function categoryLabel(prompt) {
  const suffix = prompt.custom ? " · Bản mở rộng riêng" : prompt.provider ? ` · ${prompt.provider}` : "";
  return `${categoryNameVi(prompt)}${suffix}`;
}

function renderList() {
  elements.list.innerHTML = "";
  elements.count.textContent = state.filtered.length;

  const groups = new Map();
  state.filtered.forEach((prompt) => {
    const category = categoryNameVi(prompt);
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(prompt);
  });

  const searching = Boolean(elements.search.value.trim());
  groups.forEach((prompts, category) => {
    const group = document.createElement("details");
    group.className = "nav-group";
    group.open = searching || prompts.some((prompt) => prompt.id === state.selectedId);

    const heading = document.createElement("summary");
    heading.className = "nav-category";
    heading.innerHTML = `<span>${category}</span><b>${prompts.length}</b>`;
    group.append(heading);

    const items = document.createElement("div");
    items.className = "nav-group-items";
    prompts.forEach((prompt) => {
      const button = document.createElement("button");
      button.className = `nav-item${prompt.id === state.selectedId ? " active" : ""}`;
      button.type = "button";
      button.dataset.id = prompt.id;

      const index = document.createElement("span");
      index.className = "nav-index";
      index.textContent = String(state.prompts.indexOf(prompt) + 1).padStart(2, "0");

      const label = document.createElement("span");
      label.className = "nav-label";
      const title = document.createElement("strong");
      title.textContent = titleNameVi(prompt);
      label.append(title);
      if (titleNameVi(prompt) !== prompt.title) {
        const original = document.createElement("small");
        original.textContent = prompt.title;
        label.append(original);
      }

      button.append(index, label);
      button.addEventListener("click", () => selectPrompt(prompt.id));
      items.append(button);
    });

    group.append(items);
    elements.list.append(group);
  });

  window.requestAnimationFrame(() => {
    elements.list.querySelector(".nav-item.active")?.scrollIntoView({ block: "nearest" });
  });

  const hasResults = state.filtered.length > 0;
  elements.empty.classList.toggle("hidden", hasResults);
  elements.detail.classList.toggle("hidden", !hasResults);
}

function renderPreview(prompt) {
  state.imageIndex = Math.min(state.imageIndex, Math.max(prompt.images.length - 1, 0));
  elements.previewStage.dataset.style = prompt.id;
  elements.mockTitle.innerHTML = prompt.title.replace(/\s[\/&×]\s/i, "<br>");
  elements.previewMeta.textContent = prompt.images.length
    ? `${prompt.images.length} ảnh mẫu từ ${prompt.provider || "repo"}`
    : "Bản mô phỏng CSS";
  elements.previewNote.textContent = prompt.provider
    ? `Ảnh preview của ${prompt.provider} đã được lưu trên máy và có thể xem khi không có mạng.`
    : "Ảnh mẫu từ repo gốc cần mạng để hiển thị. Khung mô phỏng sẽ xuất hiện nếu ảnh không tải được.";

  elements.thumbnails.innerHTML = "";
  prompt.images.forEach((url, index) => {
    const button = document.createElement("button");
    button.className = `thumbnail${index === state.imageIndex ? " active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-label", `Xem ảnh ${index + 1}`);
    const image = document.createElement("img");
    image.src = url;
    image.alt = "";
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      state.imageIndex = index;
      renderPreview(prompt);
    });
    elements.thumbnails.append(button);
  });

  if (prompt.images.length) {
    elements.previewImage.hidden = true;
    elements.previewFallback.classList.add("visible");
    elements.previewImage.src = prompt.images[state.imageIndex];
    elements.previewImage.alt = `Ảnh tham khảo cho phong cách ${prompt.title}`;
  } else {
    showFallback();
  }

  elements.source.hidden = !prompt.source;
  elements.source.href = prompt.source || "#";
}

function showFallback() {
  elements.previewImage.hidden = true;
  elements.previewFallback.classList.add("visible");
}

function showLoadedImage() {
  elements.previewImage.hidden = false;
  elements.previewFallback.classList.remove("visible");
}

function selectPrompt(id, updateHash = true) {
  const prompt = state.prompts.find((item) => item.id === id);
  if (!prompt) return;

  state.selectedId = id;
  state.imageIndex = 0;
  elements.category.textContent = categoryLabel(prompt);
  elements.title.textContent = prompt.title;
  elements.prompt.textContent = prompt.prompt;
  elements.charCount.textContent = `${prompt.prompt.length.toLocaleString("vi-VN")} ký tự`;
  renderList();
  renderPreview(prompt);
  closeMenu();
  if (updateHash) history.replaceState(null, "", `#${id}`);
}

function setTab(tab) {
  const preview = tab === "preview";
  elements.previewTab.classList.toggle("active", preview);
  elements.promptTab.classList.toggle("active", !preview);
  elements.previewTab.setAttribute("aria-selected", String(preview));
  elements.promptTab.setAttribute("aria-selected", String(!preview));
  elements.previewPanel.classList.toggle("hidden", !preview);
  elements.promptPanel.classList.toggle("hidden", preview);
}

function filterPrompts() {
  const query = elements.search.value.trim().toLocaleLowerCase("vi");
  state.filtered = state.prompts.filter((prompt) =>
    `${prompt.title} ${titleNameVi(prompt)} ${prompt.category} ${categoryNameVi(prompt)} ${prompt.tagline || ""} ${prompt.style || ""} ${prompt.fonts || ""} ${prompt.prompt}`
      .toLocaleLowerCase("vi")
      .includes(query),
  );

  if (state.filtered.length && !state.filtered.some((prompt) => prompt.id === state.selectedId)) {
    state.selectedId = state.filtered[0].id;
    const prompt = selectedPrompt();
    elements.category.textContent = categoryLabel(prompt);
    elements.title.textContent = prompt.title;
    elements.prompt.textContent = prompt.prompt;
    elements.charCount.textContent = `${prompt.prompt.length.toLocaleString("vi-VN")} ký tự`;
    renderPreview(prompt);
  }
  renderList();
}

async function copyPrompt() {
  const prompt = selectedPrompt();
  if (!prompt) return;
  await copyText(prompt.prompt);
  elements.copy.querySelector("span").textContent = "Đã sao chép";
  showToast("Đã sao chép prompt");
  window.setTimeout(() => {
    elements.copy.querySelector("span").textContent = "Sao chép prompt";
  }, 1800);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => elements.toast.classList.remove("visible"), 1800);
}

function compactThemePrompt(prompt) {
  const raw = prompt.prompt.trim().replace(/\n{3,}/g, "\n\n");
  if (raw.length <= 3200) return raw;

  const intro = raw.split(/\n\[[^\]]+\]/)[0].slice(0, 650);
  const sections = [...raw.matchAll(/\[([^\]]+)\]\n([\s\S]*?)(?=\n\[[^\]]+\]|$)/g)]
    .filter((match) => /creative|visual|color|palette|typography|imagery|illustration|layout|panel|signature|avoid/i.test(match[1]))
    .map((match) => `[${match[1]}]\n${match[2].trim()}`);
  const compact = [intro, ...sections].filter(Boolean).join("\n\n");
  if (compact.length <= 3200) return compact;
  return `${compact.slice(0, 3150).trim()}\n[Continue applying this visual system consistently.]`;
}

function canvaFieldValue(element, fallback) {
  return element.value.trim() || fallback;
}

function canvaFormatsForCategory(categoryKey) {
  return Object.entries(CANVA_FORMATS).filter(([, format]) => format.category === categoryKey);
}

function applyCanvaFormat(resetPages = false) {
  const format = CANVA_FORMATS[elements.canvaFormat.value] || CANVA_FORMATS.presentation;
  if (resetPages) elements.canvaPages.value = format.pages;
  elements.canvaPages.disabled = !format.multiPage;
}

function setCanvaCategory(categoryKey, preferredFormat = "", resetPages = true) {
  const resolvedCategoryKey = CANVA_CATEGORIES[categoryKey] ? categoryKey : "presentation";
  const category = CANVA_CATEGORIES[resolvedCategoryKey];
  const formats = canvaFormatsForCategory(resolvedCategoryKey);
  const selectedFormat = formats.some(([key]) => key === preferredFormat)
    ? preferredFormat
    : category.defaultFormat;

  state.canvaCategory = resolvedCategoryKey;
  elements.canvaFormat.innerHTML = "";
  formats.forEach(([key, format]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = format.labelVi;
    elements.canvaFormat.append(option);
  });
  elements.canvaFormat.value = selectedFormat;
  elements.canvaCategoryHelp.textContent = category.help;
  elements.canvaTopic.placeholder = category.placeholder;
  elements.canvaVariants.placeholder = `Gợi ý: ${category.variants}`;
  elements.canvaCategoryList.querySelectorAll("button[data-canva-category]").forEach((button) => {
    const active = button.dataset.canvaCategory === resolvedCategoryKey;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  applyCanvaFormat(resetPages);
}

function canvaCategoryQualityRule(categoryKey) {
  const rules = {
    design: "Balance usefulness and visual identity; every section must have an obvious reading order.",
    social: "Optimize for a three-second mobile scan and keep every headline short enough to read without zooming.",
    presentation: "Keep one message per slide, vary composition deliberately, and make the narrative understandable without speaker notes.",
    marketing: "Prioritize the offer, supporting proof, practical details, and one measurable next action.",
    poster: "Design for distance: establish one dominant focal point, test small-thumbnail legibility, and keep critical details inside print-safe margins.",
    invitation: "Double-check names, date, time, venue, RSVP details, and print-safe margins before finalizing.",
    logo: "Produce original geometry only; do not imitate an existing trademark, use a stock icon unchanged, or present the logo only as a mockup.",
    education: "Match vocabulary and cognitive load to the audience, make instructions explicit, and never reveal answers beside the questions.",
  };
  return rules[categoryKey] || rules.design;
}

function buildCanvaPrompt({ includeTheme = true } = {}) {
  const prompt = selectedPrompt();
  if (!prompt) return "";

  const format = CANVA_FORMATS[elements.canvaFormat.value] || CANVA_FORMATS.presentation;
  const pages = Math.max(1, Math.min(30, Number(elements.canvaPages.value) || format.pages));
  const topic = canvaFieldValue(elements.canvaTopic, "[Describe the topic and source content here]");
  const audience = canvaFieldValue(elements.canvaAudience, "the intended audience for this topic");
  const goal = canvaFieldValue(elements.canvaGoal, "communicate the central idea clearly and persuasively");
  const brand = canvaFieldValue(elements.canvaBrand, "no specific brand name");
  const colors = canvaFieldValue(
    elements.canvaColors,
    includeTheme
      ? "derive an accessible palette from the topic and only the compatible traits of the visual reference"
      : "derive an accessible, topic-appropriate palette unless a compatible visual reference supplies useful color principles",
  );
  const requirements = canvaFieldValue(elements.canvaRequirements, "No additional mandatory content");
  const category = CANVA_CATEGORIES[format.category] || CANVA_CATEGORIES.design;
  const variants = canvaFieldValue(elements.canvaVariants, category.variants);
  const lengthRule = format.multiPage
    ? `Create exactly ${pages} pages with a coherent narrative from first page to last.`
    : "Create one complete, highly polished page.";

  const proInstructions = [
    elements.canvaEditable.checked
      ? "Build the design from separate, fully editable Canva text, shape, chart, image, and background layers. Do not flatten the page into one image."
      : "Prioritize visual quality while keeping important text editable.",
    elements.canvaPremium.checked
      ? "Use Canva Pro premium photos, video, icons, and graphic elements only when they match the art direction; avoid generic stock imagery."
      : "Use restrained imagery and avoid unnecessary stock assets.",
    elements.canvaBrandKit.checked
      ? "After generating the first draft, make it ready for my Canva Brand Kit: preserve clear roles for logo, heading font, body font, primary color, and accent color."
      : "Follow the theme palette and typography exactly.",
    elements.canvaResize.checked
      ? `Treat this as the master design, then use Canva Resize to prepare these publishing variants without merely stretching the layout: ${variants}. Recompose type, crops, spacing, and safe zones for every size.`
      : "Create only the requested master format.",
    elements.canvaAiAssets.checked
      ? "When a distinctive visual is required and stock imagery would feel generic, use Magic Media to generate an original on-brand image with consistent lighting, framing, and art direction."
      : "Do not generate additional AI imagery unless it is essential.",
    elements.canvaTranslate.checked
      ? "After the master is approved, create a separate English translation with Translate, then fix line breaks and layout overflow manually; never overwrite the original-language version."
      : "Keep one language version unless the requested output language is bilingual.",
  ].join("\n- ");

  const visualReference = includeTheme
    ? `CANDIDATE VISUAL REFERENCE — ADAPT SELECTIVELY
Reference name: ${prompt.title} (${titleNameVi(prompt)})
Before applying it, assess whether each trait fits this topic, audience, goal, brand, content, and format. Keep only compatible principles from its palette, typography, composition, spacing, image treatment, motifs, density, or pacing. Discard its subject matter, sample copy, named entities, image subjects, page sequence, and exact layouts. Never recreate a sample wholesale or instruct Canva to copy it.
When a trait is not useful, omit it completely instead of repeating it as a negative instruction or comparison. The final direction must stand on its own.

${compactThemePrompt(prompt)}`
    : "";

  return `Create a ${format.label} in Canva AI.

PROJECT
- Design category: ${category.label}
- Topic: ${topic}
- Audience: ${audience}
- Goal: ${goal}
- Output language: ${elements.canvaLanguage.value}
- Brand: ${brand}
- Brand colors: ${colors}
- Required content or CTA: ${requirements}
- ${lengthRule}

FORMAT-SPECIFIC CONTENT BLUEPRINT
- ${format.rules}
- ${canvaCategoryQualityRule(format.category)}

${visualReference}

CANVA EXECUTION RULES
- ${proInstructions}
- Establish a clear visual hierarchy and one primary message per page.
- Keep text concise and readable at the final output size. Avoid bullet walls and tiny captions.
- Use consistent margins, spacing, image treatment, typography, and recurring motifs across all pages.
- Use real charts or editable Canva shapes for data. Do not invent statistics, quotations, or source claims.
- Keep essential content inside safe margins so the design can be resized later with Magic Switch.
- Build a coherent, original visual system for this brief. Any retained reference traits must be adapted to the exact content and output format, never copied as a complete template.

First produce the complete editable design. Then remain ready to revise individual text, images, colors, or pages through follow-up instructions without changing unrelated elements.`;
}

function buildCanvaThemeReference() {
  const prompt = selectedPrompt();
  if (!prompt) return null;
  return {
    name: `${prompt.title} (${titleNameVi(prompt)})`,
    referenceText: compactThemePrompt(prompt),
    previewImagesProvidedToAi: false,
  };
}

function updateCanvaOutput() {
  const output = buildCanvaPrompt();
  elements.canvaPromptOutput.textContent = output;
  if (state.canvaOutputMode === "default") updateCanvaPromptCount(output);
}

function updateCanvaPromptCount(output) {
  elements.canvaPromptCount.textContent = `${output.length.toLocaleString("vi-VN")} ký tự`;
}

function setCanvaGenerateButtonLabel(label) {
  let labelElement = elements.canvaGenerateAi.querySelector("span");
  if (!labelElement) {
    const logo = document.createElement("img");
    logo.src = "logo-anime-circle.png";
    logo.alt = "";
    logo.setAttribute("aria-hidden", "true");
    labelElement = document.createElement("span");
    elements.canvaGenerateAi.replaceChildren(logo, labelElement);
  }
  labelElement.textContent = label;
}

function renderCanvaAiPrompt() {
  const hasPrompt = Boolean(state.canvaAiPrompt);
  const loading = state.canvaAiGenerating;
  elements.canvaAiLoading.classList.toggle("hidden", !loading);
  elements.canvaAiEmpty.classList.toggle("hidden", loading || hasPrompt);
  elements.canvaAiPromptOutput.classList.toggle("hidden", loading || !hasPrompt);
  elements.canvaAiPromptOutput.textContent = state.canvaAiPrompt;
  setCanvaGenerateButtonLabel(hasPrompt ? "Generate lại bằng Cockpit AI" : "Generate bằng Cockpit AI");
}

function setCanvaOutputMode(mode) {
  state.canvaOutputMode = mode === "ai" ? "ai" : "default";
  const aiMode = state.canvaOutputMode === "ai";
  elements.canvaDefaultTab.classList.toggle("active", !aiMode);
  elements.canvaAiTab.classList.toggle("active", aiMode);
  elements.canvaDefaultTab.setAttribute("aria-selected", String(!aiMode));
  elements.canvaAiTab.setAttribute("aria-selected", String(aiMode));
  elements.canvaDefaultPanel.classList.toggle("hidden", aiMode);
  elements.canvaAiPanel.classList.toggle("hidden", !aiMode);
  elements.canvaRegenerate.textContent = aiMode
    ? (state.canvaAiPrompt ? "Viết lại bằng AI" : "Generate bằng AI")
    : "Cập nhật";

  if (aiMode) {
    renderCanvaAiPrompt();
    updateCanvaPromptCount(state.canvaAiPrompt);
  } else {
    updateCanvaPromptCount(buildCanvaPrompt());
  }
}

function markCanvaAiDirty() {
  if (!state.canvaAiPrompt) return;
  state.canvaAiDirty = true;
}

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderCanvaPdf() {
  const file = state.canvaPdfFile;
  elements.canvaPdfName.textContent = file ? file.name : "Kéo thả PDF vào đây";
  elements.canvaPdfMeta.textContent = file
    ? `${formatFileSize(file.size)} · Sẵn sàng làm nguồn cho Cockpit AI`
    : "Hoặc bấm chọn file từ máy";
  elements.canvaPdfAction.textContent = file ? "Thay file" : "Chọn file";
  elements.canvaPdfRemove.classList.toggle("hidden", !file);
}

function selectCanvaPdf(file) {
  if (!file) return;
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    elements.canvaPdfInput.value = "";
    renderCanvaPdf();
    showToast("Chỉ chấp nhận file PDF");
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    elements.canvaPdfInput.value = "";
    renderCanvaPdf();
    showToast("PDF phải nhỏ hơn hoặc bằng 20 MB");
    return;
  }
  state.canvaPdfFile = file;
  elements.canvaPdfInput.value = "";
  markCanvaAiDirty();
  renderCanvaPdf();
}

function handleCanvaPdfChange() {
  selectCanvaPdf(elements.canvaPdfInput.files?.[0]);
}

function handleCanvaPdfDrag(event) {
  event.preventDefault();
  if (elements.canvaPdfInput.disabled) return;
  elements.canvaPdfDrop.classList.add("dragging");
  if (!state.canvaPdfFile) {
    elements.canvaPdfName.textContent = "Thả PDF để tải lên";
    elements.canvaPdfMeta.textContent = "File sẽ được kiểm tra ngay sau khi thả";
  }
}

function handleCanvaPdfDragLeave(event) {
  if (event.relatedTarget instanceof Node && elements.canvaPdfDrop.contains(event.relatedTarget)) return;
  elements.canvaPdfDrop.classList.remove("dragging");
  renderCanvaPdf();
}

function handleCanvaPdfDrop(event) {
  event.preventDefault();
  elements.canvaPdfDrop.classList.remove("dragging");
  if (elements.canvaPdfInput.disabled) return;
  const files = [...(event.dataTransfer?.files || [])];
  if (files.length > 1) showToast("Mỗi lần chỉ dùng một file PDF");
  selectCanvaPdf(files[0]);
}

function removeCanvaPdf() {
  state.canvaPdfFile = null;
  elements.canvaPdfInput.value = "";
  markCanvaAiDirty();
  renderCanvaPdf();
  showToast("Đã bỏ file PDF");
}

function canvaPdfPayload() {
  const file = state.canvaPdfFile;
  if (!file) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const result = String(reader.result || "");
      const base64Data = result.includes(",") ? result.slice(result.indexOf(",") + 1) : "";
      if (!base64Data) {
        reject(new Error("Không thể đọc file PDF."));
        return;
      }
      resolve({
        filename: file.name,
        fileData: `data:application/pdf;base64,${base64Data}`,
      });
    });
    reader.addEventListener("error", () => reject(new Error("Không thể đọc file PDF.")));
    reader.readAsDataURL(file);
  });
}

function buildCanvaBrief() {
  const prompt = selectedPrompt();
  const format = CANVA_FORMATS[elements.canvaFormat.value] || CANVA_FORMATS.presentation;
  const category = CANVA_CATEGORIES[format.category] || CANVA_CATEGORIES.design;
  return {
    category: category.label,
    format: format.label,
    pages: format.multiPage ? Number(elements.canvaPages.value) || format.pages : 1,
    topic: elements.canvaTopic.value.trim(),
    audience: elements.canvaAudience.value.trim() || null,
    goal: elements.canvaGoal.value.trim() || null,
    outputLanguage: elements.canvaLanguage.value,
    brand: elements.canvaBrand.value.trim() || null,
    brandColors: elements.canvaColors.value.trim() || null,
    requiredContentOrCta: elements.canvaRequirements.value.trim() || null,
    publishingVariants: elements.canvaVariants.value.trim() || category.variants,
    sourcePdf: state.canvaPdfFile
      ? { filename: state.canvaPdfFile.name, sizeBytes: state.canvaPdfFile.size }
      : null,
    selectedVisualTheme: prompt ? `${prompt.title} (${titleNameVi(prompt)})` : null,
    canvaPro: {
      brandKit: elements.canvaBrandKit.checked,
      premiumAssets: elements.canvaPremium.checked,
      editableLayers: elements.canvaEditable.checked,
      resize: elements.canvaResize.checked,
      magicMedia: elements.canvaAiAssets.checked,
      englishTranslation: elements.canvaTranslate.checked,
    },
  };
}

async function generateAiCanvaPrompt() {
  if (!elements.canvaTopic.value.trim()) {
    elements.canvaTopic.focus();
    showToast("Hãy nhập chủ đề thiết kế trước");
    return;
  }

  // Cockpit receives the production mechanics and visual reference separately.
  // This prevents a selected library sample from becoming an implicit template
  // that the model is expected to reproduce wholesale.
  const draft = buildCanvaPrompt({ includeTheme: false });
  const brief = buildCanvaBrief();
  const themeReference = buildCanvaThemeReference();
  setCanvaOutputMode("ai");
  state.canvaAiGenerating = true;
  renderCanvaAiPrompt();
  elements.canvaPromptCount.textContent = "Đang tạo…";
  elements.canvaRegenerate.disabled = true;
  elements.canvaGenerateAi.disabled = true;
  elements.canvaPdfInput.disabled = true;
  elements.canvaPdfRemove.disabled = true;
  elements.canvaRegenerate.textContent = "AI đang viết…";
  setCanvaGenerateButtonLabel("AI đang viết prompt…");
  elements.canvaAiLoadingMessage.textContent = state.canvaPdfFile
    ? "Đang đọc PDF và viết prompt theo nội dung tài liệu"
    : "Cockpit AI đang viết riêng theo brief của bạn";

  try {
    const pdf = await canvaPdfPayload();
    const response = await fetch("/api/generate-prompt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ draft, brief, themeReference, pdf }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `API HTTP ${response.status}`);
    if (!result.prompt) throw new Error("AI không trả về prompt.");

    state.canvaAiPrompt = result.prompt.trim();
    state.canvaAiModel = result.model || "Cockpit AI";
    state.canvaAiSourceId = selectedPrompt()?.id || "";
    state.canvaAiDirty = false;
    renderCanvaAiPrompt();
    if (state.canvaOutputMode === "ai") {
      updateCanvaPromptCount(state.canvaAiPrompt);
    } else {
      updateCanvaPromptCount(buildCanvaPrompt());
    }
    showToast("Cockpit AI đã tạo prompt riêng");
  } catch (error) {
    showToast(`Cockpit AI lỗi: ${error.message}`);
  } finally {
    state.canvaAiGenerating = false;
    elements.canvaRegenerate.disabled = false;
    elements.canvaGenerateAi.disabled = false;
    elements.canvaPdfInput.disabled = false;
    elements.canvaPdfRemove.disabled = false;
    elements.canvaRegenerate.textContent = state.canvaAiPrompt ? "Viết lại bằng AI" : "Generate bằng AI";
    renderCanvaAiPrompt();
    if (state.canvaOutputMode === "ai") updateCanvaPromptCount(state.canvaAiPrompt);
  }
}

function activeCanvaPrompt() {
  return state.canvaOutputMode === "ai" ? state.canvaAiPrompt : buildCanvaPrompt();
}

function loadCanvaPreferences() {
  try {
    const preferences = JSON.parse(localStorage.getItem("prompt-library-canva") || "{}");
    const savedFormat = CANVA_FORMATS[preferences.canvaFormat] ? preferences.canvaFormat : "presentation";
    const savedCategory = CANVA_CATEGORIES[preferences.canvaCategory]
      ? preferences.canvaCategory
      : CANVA_FORMATS[savedFormat].category;
    setCanvaCategory(savedCategory, savedFormat, true);
    ["canvaPages", "canvaAudience", "canvaGoal", "canvaLanguage", "canvaBrand", "canvaColors", "canvaVariants"].forEach((key) => {
      if (preferences[key] !== undefined) elements[key].value = preferences[key];
    });
    ["canvaBrandKit", "canvaPremium", "canvaEditable", "canvaResize", "canvaAiAssets", "canvaTranslate"].forEach((key) => {
      if (preferences[key] !== undefined) elements[key].checked = preferences[key];
    });
    applyCanvaFormat(false);
  } catch {
    // Keep defaults if browser storage is unavailable or invalid.
    setCanvaCategory("presentation", "presentation", true);
  }
}

function saveCanvaPreferences() {
  try {
    const preferences = {};
    preferences.canvaCategory = state.canvaCategory;
    ["canvaFormat", "canvaPages", "canvaAudience", "canvaGoal", "canvaLanguage", "canvaBrand", "canvaColors", "canvaVariants"].forEach((key) => {
      preferences[key] = elements[key].value;
    });
    ["canvaBrandKit", "canvaPremium", "canvaEditable", "canvaResize", "canvaAiAssets", "canvaTranslate"].forEach((key) => {
      preferences[key] = elements[key].checked;
    });
    localStorage.setItem("prompt-library-canva", JSON.stringify(preferences));
  } catch {
    // The generator still works when browser storage is disabled.
  }
}

function openCanvaMode() {
  const prompt = selectedPrompt();
  if (!prompt) return;
  if (state.canvaAiSourceId && state.canvaAiSourceId !== prompt.id) {
    state.canvaAiPrompt = "";
    state.canvaAiModel = "";
    state.canvaAiDirty = false;
    state.canvaAiSourceId = "";
  }
  loadCanvaPreferences();
  elements.canvaThemeName.textContent = titleNameVi(prompt);
  elements.canvaModal.classList.remove("hidden");
  elements.canvaModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  updateCanvaOutput();
  setCanvaOutputMode("default");
  window.setTimeout(() => elements.canvaTopic.focus(), 50);
}

function closeCanvaMode() {
  elements.canvaModal.classList.add("hidden");
  elements.canvaModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  elements.canvaButton.focus();
}

async function copyCanvaPrompt(openCanva = false) {
  if (!elements.canvaTopic.value.trim()) {
    elements.canvaTopic.focus();
    showToast("Hãy nhập chủ đề thiết kế trước");
    return;
  }
  const output = activeCanvaPrompt();
  if (!output) {
    elements.canvaGenerateAi.focus();
    showToast("Hãy generate prompt AI trước");
    return;
  }
  await copyText(output);
  showToast(openCanva ? "Đã sao chép — đang mở Canva AI" : "Đã sao chép prompt Canva AI");
  if (openCanva) window.open("https://www.canva.com/ai/", "_blank", "noopener,noreferrer");
}

async function openNotebookLM() {
  const prompt = selectedPrompt();
  if (!prompt) return;
  await copyText(prompt.prompt);
  showToast("Đã sao chép — đang mở NotebookLM");
  window.open("https://notebooklm.google.com/", "_blank", "noopener,noreferrer");
}

function handleCanvaFormChange(event) {
  if (event.target === elements.canvaFormat) {
    applyCanvaFormat(true);
  }
  saveCanvaPreferences();
  markCanvaAiDirty();
  updateCanvaOutput();
}

function handleCanvaCategoryClick(event) {
  const button = event.target.closest("button[data-canva-category]");
  if (!button) return;
  setCanvaCategory(button.dataset.canvaCategory, "", true);
  saveCanvaPreferences();
  markCanvaAiDirty();
  updateCanvaOutput();
}

function handleCanvaRefresh() {
  if (state.canvaOutputMode === "ai") {
    generateAiCanvaPrompt();
    return;
  }
  updateCanvaOutput();
  showToast("Đã cập nhật prompt mặc định");
}

function openMenu() {
  document.body.classList.add("menu-open");
  elements.menu.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  elements.menu.setAttribute("aria-expanded", "false");
}

async function initialize() {
  try {
    const [response, slideSpeakResponse] = await Promise.all([
      fetch("../PROMPTS.md", { cache: "no-store" }),
      fetch("slidespeak-prompts.json", { cache: "no-store" }),
    ]);
    if (!response.ok) throw new Error(`PROMPTS HTTP ${response.status}`);
    if (!slideSpeakResponse.ok) throw new Error(`SlideSpeak HTTP ${slideSpeakResponse.status}`);

    const localPrompts = PromptParser.parsePrompts(await response.text()).map((prompt) => ({
      ...prompt,
      ...(window.CUSTOM_PROMPTS?.[prompt.id] || {}),
    }));
    const slideSpeakPrompts = await slideSpeakResponse.json();
    state.prompts = [...localPrompts, ...slideSpeakPrompts];
    state.filtered = [...state.prompts];
    elements.loading.classList.add("hidden");

    const requested = decodeURIComponent(location.hash.slice(1));
    const initial = state.prompts.find((prompt) => prompt.id === requested) || state.prompts[0];
    if (!initial) throw new Error("Không tìm thấy prompt trong PROMPTS.md");
    selectPrompt(initial.id, false);
    if (new URLSearchParams(location.search).get("canva") === "1") openCanvaMode();
  } catch (error) {
    elements.loading.textContent = `Không thể đọc PROMPTS.md: ${error.message}`;
    elements.loading.classList.add("error");
  }
}

elements.previewImage.addEventListener("error", showFallback);
elements.previewImage.addEventListener("load", showLoadedImage);
elements.search.addEventListener("input", filterPrompts);
elements.copy.addEventListener("click", copyPrompt);
elements.notebooklmButton.addEventListener("click", openNotebookLM);
elements.canvaButton.addEventListener("click", openCanvaMode);
elements.canvaClose.addEventListener("click", closeCanvaMode);
elements.canvaModalBackdrop.addEventListener("click", closeCanvaMode);
elements.canvaCategoryList.addEventListener("click", handleCanvaCategoryClick);
elements.canvaPdfInput.addEventListener("change", handleCanvaPdfChange);
elements.canvaPdfRemove.addEventListener("click", removeCanvaPdf);
elements.canvaPdfDrop.addEventListener("dragenter", handleCanvaPdfDrag);
elements.canvaPdfDrop.addEventListener("dragover", handleCanvaPdfDrag);
elements.canvaPdfDrop.addEventListener("dragleave", handleCanvaPdfDragLeave);
elements.canvaPdfDrop.addEventListener("drop", handleCanvaPdfDrop);
elements.canvaForm.addEventListener("input", handleCanvaFormChange);
elements.canvaForm.addEventListener("change", handleCanvaFormChange);
elements.canvaDefaultTab.addEventListener("click", () => setCanvaOutputMode("default"));
elements.canvaAiTab.addEventListener("click", () => setCanvaOutputMode("ai"));
elements.canvaGenerateAi.addEventListener("click", generateAiCanvaPrompt);
elements.canvaRegenerate.addEventListener("click", handleCanvaRefresh);
elements.canvaCopy.addEventListener("click", () => copyCanvaPrompt(false));
elements.canvaOpen.addEventListener("click", () => copyCanvaPrompt(true));
elements.previewTab.addEventListener("click", () => setTab("preview"));
elements.promptTab.addEventListener("click", () => setTab("prompt"));
elements.menu.addEventListener("click", openMenu);
elements.scrim.addEventListener("click", closeMenu);
window.addEventListener("keydown", (event) => {
  const activeElement = document.activeElement;
  const editingField = activeElement?.matches?.("input, textarea, select, [contenteditable='true']");
  if (event.key === "/" && !editingField && elements.canvaModal.classList.contains("hidden")) {
    event.preventDefault();
    elements.search.focus();
  }
  if (event.key === "Escape") {
    if (!elements.canvaModal.classList.contains("hidden")) {
      closeCanvaMode();
      return;
    }
    closeMenu();
    elements.search.blur();
  }
});

setCanvaCategory("presentation", "presentation", true);
renderCanvaPdf();
initialize();
