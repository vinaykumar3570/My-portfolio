       const projects = [
      {
        id: 1, title: "TechNova Website", category: "frontend", categoryLabel: "Frontend Development",
        description: "A modern and responsive technology company website designed to showcase digital services, business solutions, and company information. Features a clean user interface, structured content sections, and an engaging browsing experience across different screen sizes.",
        image: "images/projects/project1.jpg",
        gallery: [], tags: ["HTML", "CSS", "JavaScript"],
        live: "https://technova-site-work.netlify.app", github: "https://github.com/vinaykumar3570/TechNova-website", year: "2026"
      },
      {
        id: 2, title: "Education Landing Page", category: "frontend", categoryLabel: "Frontend Development",
        description: "A responsive educational website landing page designed to present learning opportunities, courses, and educational services. Focuses on clear information hierarchy, intuitive navigation, and user-friendly layouts to help visitors explore educational offerings.",
        image: "images/projects/project2.jpg",
        gallery: [], tags: ["HTML", "CSS", "Bootstrap", "Responsive UI"],
        live: "https://edustage-site-work.netlify.app", github: "https://github.com/vinaykumar3570/EduStage-Website", year: "2026"
      },
      {
        id: 3, title: "Gym Website", category: "frontend", categoryLabel: "Frontend Development",
        description: "A modern fitness website developed to showcase gym facilities, workout programs, and fitness services. Features an engaging visual layout, organized content sections, and a responsive design that provides a consistent browsing experience on desktop and mobile devices.",
        image: "images/projects/project4.jpg",
        gallery: [], tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        live: "https://gym-site-work.netlify.app/", github: "https://github.com/vinaykumar3570/Gym-Website", year: "2026"
      },
      {
        id: 4, title: "Magazine Covers", category: "graphic", categoryLabel: "Graphic Design",
        description: "A creative collection of magazine cover designs exploring typography, visual composition, image selection, and editorial layouts. Each design focuses on creating an attractive visual hierarchy while maintaining a consistent and professional magazine aesthetic.",
        image: "images/projects/magazine3.jpg",
        gallery: [
          "images/projects/magazine2.jpg",
          "images/projects/magazine4.jpg",
          "images/projects/magazine6.jpg",
          "images/projects/magazine7.jpg",
          "images/projects/magazine.jpg"
        ], tags: ["Photoshop", "Fashion", "Cover Page"], year: "2026"
      },
      {
        id: 5, title: "Social Media Posts", category: "graphic", categoryLabel: "Graphic Design",
        description: "A collection of promotional social media designs created for different products and brands. The designs focus on eye-catching visuals, creative typography, product presentation, and effective color combinations to create engaging digital marketing content.",
        image: "images/projects/airpods.jpg",
        gallery: [
          "images/projects/olay-cream.jpg",
          "images/projects/burger-king.jpg",
          "images/projects/classic-watch.jpg",
          "images/projects/villain-perfume.jpg",
          "images/projects/digital-marketing.jpg",
          "images/projects/gaming-headphone.jpg",
          "images/projects/nike-shoes.jpg",
          "images/projects/web-design.jpg",
        ], tags: ["Poster", "Social Media", "Photoshop"], year: "2026"
      },
      {
        id: 6, title: "Face Wash Packaging", category: "graphic", categoryLabel: "Product & Ad Design",
        description: "A product packaging and advertising design project focused on creating an attractive visual presentation for a skincare product. Includes packaging concepts, label design, product visualization, and promotional graphics with attention to branding and visual consistency.",
        image: "images/projects/face-wash-3d.jpg",
        gallery: [
          // "images/projects/face-wash-label.jpg",
          "images/projects/face-wash.png",
          "images/projects/face-wash-packaging.jpg",
          "images/projects/face-wash-poster.jpg",
        ], tags: ["Product Ad", "Design", "Photoshop", "Illustrator"], year: "2026"
      },
      {
        id: 7, title: "Earbuds Packaging", category: "graphic", categoryLabel: "Product & Ad Design",
        description: "A creative product packaging design concept for wireless earbuds, focusing on modern packaging aesthetics, product presentation, typography, and visual hierarchy. Designed to communicate product features through a clean and appealing visual presentation.",
        image: "images/projects/earbuds-packaging-3d.jpg",
        gallery: [
          "images/projects/earbuds-packaging.jpg",
          "images/projects/earbuds-poster.jpg"
        ],
        tags: ["Product Ad", "Design", "Photoshop", "Illustrator"], year: "2026"
      },
      {
        id: 8, title: "Gym Website UI Design", category: "ui-design", categoryLabel: "UI/UX Design",
        description: "A modern gym website UI/UX design focused on creating a visually appealing and user-friendly experience. Features intuitive navigation, clean layouts, and well-organized sections to showcase fitness programs, gym facilities, and membership plans across desktop and mobile devices.",
        image: "images/projects/Gym/thumbnail.webp",
        gallery: [
          "images/projects/Gym/home.jpg",
          "images/projects/Gym/about.jpg",
          "images/projects/Gym/gallery.jpg",
          "images/projects/Gym/pricing.jpg",
          "images/projects/Gym/contact.jpg"
        ],
        tags: ["UI Design", "Figma", "Prototyping"],
        live: "https://www.figma.com/design/5jKVGElvvKYo6R8eHs58MQ/Gym-Website", year: "2026"
      },
      {
        id: 9, title: "Technova Website UI Design", category: "ui-design", categoryLabel: "UI/UX Design",
        description: "A modern technology website UI/UX design focused on creating a seamless and user-friendly digital experience. Features a clean interface, intuitive navigation, visually engaging layouts, and well-organized sections to present company information, digital services, and business solutions.",
        image: "images/projects/Technova/thumbnail.webp",
        gallery: [
          "images/projects/Technova/home.jpg",
          "images/projects/Technova/about.jpg",
          "images/projects/Technova/project.jpg",
          "images/projects/Technova/service.jpg",
          "images/projects/Technova/contact.jpg"
        ],
        tags: ["UI Design", "Figma", "Prototyping"],
        live: "https://www.figma.com/design/zCSNSV2ed9hoafSFQm1bGR/Technova", year: "2026"
      },
      // {
      //   id: 10, title: "Event Promo Edit", category: "video", categoryLabel: "Video Editing",
      //   description: "An energetic promotional edit concept for events, launches and social platforms.",
      //   image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
      //   gallery: [], tags: ["Video Editing", "Motion Graphics", "Short-form"],
      //   video: "https://www.youtube.com/embed/ScMzIvxBSi4", year: "2026"
      // }
    ];

    const grid = document.getElementById("projectGrid");
    const emptyState = document.getElementById("emptyState");
    const modalElement = document.getElementById("projectModal");
    const projectModal = new bootstrap.Modal(modalElement);
    let activeProject = null;

    function escapeHTML(value = "") {
      return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
    }
    function renderProjects(filter = "all") {
      const filtered = projects.filter(p => filter === "all" || p.category === filter);
      grid.innerHTML = filtered.map(p => `
      <div class="col-md-6 col-lg-4 project-item">
        <article class="project-card glass-effect" tabindex="0" role="button" aria-label="Preview ${escapeHTML(p.title)}" data-project-id="${p.id}">
          <div class="project-image-wrap">
            <img class="project-image" loading="lazy" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)} preview" loading="lazy">
            <div class="image-overlay"></div>
            <span class="preview-hint"><i class="bi bi-arrows-angle-expand me-1"></i>Preview work</span>
          </div>
          <div class="project-body">
            <div class="project-category"><i class="bi bi-circle-fill" style="font-size:.42rem"></i>${escapeHTML(p.categoryLabel)}</div>
            <h3 class="project-title">${escapeHTML(p.title)}</h3>
            <p class="project-desc">${escapeHTML(p.description)}</p>
            <div class="tech-list">${p.tags.slice(0, 4).map(tag => `<span class="tech-chip">${escapeHTML(tag)}</span>`).join("")}</div>
            <div class="card-footer-row">
              <span class="small text-white-50">${p.gallery && p.gallery.length ? `<i class="bi bi-images me-1"></i>${p.gallery.length} gallery images` : p.video ? `<i class="bi bi-play-circle me-1"></i>Video preview` : `<i class="bi bi-window me-1"></i>Website preview`}</span>
              <button class="open-project" type="button" data-project-id="${p.id}">View project <i class="bi bi-arrow-right ms-1"></i></button>
            </div>
          </div>
        </article>
      </div>`).join("");
      emptyState.style.display = filtered.length ? "none" : "block";
      document.getElementById("count-all").textContent = `(${projects.length})`;
    }
    function openProject(id) {
      const p = projects.find(item => item.id === Number(id));
      if (!p) return;
      activeProject = p;
      document.getElementById("modalCategory").textContent = p.categoryLabel;
      document.getElementById("modalTitle").textContent = p.title;
      document.getElementById("modalDescription").textContent = p.description;
      document.getElementById("modalTags").innerHTML = p.tags.map(tag => `<span class="tech-chip">${escapeHTML(tag)}</span>`).join("");
      document.getElementById("modalMeta").textContent = `Project showcase · ${p.year || "2026"}`;
      const modalImage = document.getElementById("modalImage");
      const galleryStrip = document.getElementById("galleryStrip");
      modalImage.src = p.image;
      modalImage.alt = p.title + " preview";
      modalImage.hidden = false;
      galleryStrip.innerHTML = "";
      const images = p.gallery && p.gallery.length ? [p.image, ...p.gallery.filter(src => src !== p.image)] : [];
      galleryStrip.hidden = images.length === 0;
      if (images.length) {
        images.forEach((src, index) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "gallery-thumb" + (index === 0 ? " active" : "");
          button.setAttribute("aria-label", `Show image ${index + 1}`);
          const img = document.createElement("img");
          img.src = src; img.alt = `${p.title} image ${index + 1}`;
          button.appendChild(img);
          button.addEventListener("click", () => {
            modalImage.src = src;
            galleryStrip.querySelectorAll(".gallery-thumb").forEach(el => el.classList.remove("active"));
            button.classList.add("active");
          });
          galleryStrip.appendChild(button);
        });
      }
      const actions = document.getElementById("modalActions");
      actions.innerHTML = "";
      if (p.video) {
        const videoBtn = document.createElement("button");
        videoBtn.className = "btn-blue";
        videoBtn.innerHTML = '<i class="bi bi-play-fill me-2"></i>Play video';
        videoBtn.type = "button";
        videoBtn.addEventListener("click", () => showVideo(p));
        actions.appendChild(videoBtn);
      } else if (p.category === "frontend") {
        if (p.live) actions.appendChild(makeLink(p.live, "Live Preview", "bi-box-arrow-up-right", "btn-blue"));
        if (p.github) actions.appendChild(makeLink(p.github, "GitHub", "bi-github", "btn-outline-blue"));
      }else if (p.category === "ui-design") {
        if (p.live) actions.appendChild(makeLink(p.live, "Figma Link", "bi-box-arrow-up-right", "btn-blue"));
      } else {
        const galleryNote = document.createElement("span");
        galleryNote.className = "small text-white-50 align-self-center";
        galleryNote.innerHTML = '<i class="bi bi-images me-1"></i>Click a thumbnail to explore the gallery';
        actions.appendChild(galleryNote);
      }
      projectModal.show();
    }
    function makeLink(href, label, icon, className) {
      const a = document.createElement("a");
      a.className = "btn " + className;
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<i class="bi ${icon} me-2"></i>${label}`;
      return a;
    }
    function showVideo(p) {
      const modalImage = document.getElementById("modalImage");
      modalImage.hidden = true;
      const oldFrame = document.getElementById("videoFrame");
      if (oldFrame) oldFrame.remove();
      const frame = document.createElement("iframe");
      frame.id = "videoFrame";
      frame.src = p.video + "?autoplay=1";
      frame.title = p.title + " video";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.style.cssText = "width:100%;aspect-ratio:16/9;border:0;display:block;background:#000";
      modalImage.parentElement.insertBefore(frame, modalImage);
    }
    modalElement.addEventListener("hidden.bs.modal", () => {
      const frame = document.getElementById("videoFrame");
      if (frame) frame.remove();
      document.getElementById("modalImage").hidden = false;
    });
    document.querySelector(".filter-bar").addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.toggle("active", btn === button));
      renderProjects(button.dataset.filter);
    });
    grid.addEventListener("click", event => {
      const trigger = event.target.closest("[data-project-id]");
      if (trigger) openProject(trigger.dataset.projectId);
    });
    grid.addEventListener("keydown", event => {
      if ((event.key === "Enter" || event.key === " ") && event.target.matches(".project-card")) {
        event.preventDefault(); openProject(event.target.dataset.projectId);
      }
    });
    renderProjects();