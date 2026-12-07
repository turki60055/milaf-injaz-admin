const STORAGE_KEYS = {
  PROFILE: "milaf_injaz_profile_v1",
  EVIDENCE: "milaf_injaz_evidence_v1"
};

const DEFAULT_PROFILE = {
  name: "تركي بالحارث",
  role: "الكادر الإداري للتعليم",
  school: "إدارة التعليم بمنطقة نجران",
  academicYear: "1447 - 1448 هـ",
  headerTitle: "ملف الإنجاز الإداري والمؤسسي",
  headerSubtitle: "وزارة التعليم — الكادر الإداري للتعليم",
  track: "الإدارة المدرسية والتوثيق المؤسسي",
  contact: "التواصل عبر المنصات الرسمية",
  bio: "توثيق متكامل للأعمال الإدارية، خطط الإخلاء والطوارئ، متابعة الصادر والوارد، الجداول والانتظار، السجلات والانضباط، والمبادرات التنظيمية الداعمة لجودة العمل المدرسي."
};

const DEFAULT_EVIDENCE = [
  {
    id: "ev-1",
    title: "تنظيم خطة الإخلاء والجاهزية المدرسية",
    category: "الأمن والسلامة والجاهزية",
    date: "1448/02/15 هـ",
    summary: "إعداد وتنفيذ خطة الإخلاء وتوزيع المهام وتوثيق نقاط التجمع لضمان سرعة الاستجابة وسلامة منسوبي المدرسة.",
    image: ""
  },
  {
    id: "ev-2",
    title: "أرشفة ومتابعة الصادر والوارد المدرسي",
    category: "الصادر والوارد والأرشفة",
    date: "1448/03/04 هـ",
    summary: "تنظيم سجل المعاملات الواردة والصادرة وتصنيفها وحفظها إلكترونيًا وورقيًا لتسهيل المتابعة والرجوع إليها.",
    image: ""
  },
  {
    id: "ev-3",
    title: "إعداد الجداول المدرسية وحصص الانتظار",
    category: "الأعمال الإدارية والتنظيمية",
    date: "1448/03/18 هـ",
    summary: "تنسيق الجداول الدراسية وتغطية حصص الانتظار بانسيابية وعدالة بما يحافظ على استقرار اليوم الدراسي.",
    image: ""
  },
  {
    id: "ev-4",
    title: "متابعة الانضباط والحضور للطلاب والمنسوبين",
    category: "الانضباط والمتابعة والحضور",
    date: "1448/04/02 هـ",
    summary: "إعداد تقارير الغياب والتأخر اليومية والشهرية ورفع المؤشرات الداعمة للانضباط المدرسي.",
    image: ""
  }
];

let state = {
  profile: loadProfile(),
  evidence: loadEvidence(),
  searchQuery: "",
  selectedCategory: "all",
  tempImageData: ""
};

function loadProfile() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function loadEvidence() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.EVIDENCE);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
    return structuredClone(DEFAULT_EVIDENCE);
  } catch {
    return structuredClone(DEFAULT_EVIDENCE);
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
}

function saveEvidence() {
  localStorage.setItem(STORAGE_KEYS.EVIDENCE, JSON.stringify(state.evidence));
}

function getInitials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "إ.ج";
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}.${parts[parts.length - 1][0]}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderProfile() {
  const p = state.profile;
  document.title = `ملف الإنجاز — ${p.name} | ${p.role}`;
  document.getElementById("displayHeaderTitle").textContent = p.headerTitle;
  document.getElementById("displayHeaderSubtitle").textContent = p.headerSubtitle;
  document.getElementById("profileInitials").textContent = getInitials(p.name);
  document.getElementById("displayEmployeeName").textContent = p.name;
  document.getElementById("displayEmployeeRole").textContent = p.role;
  document.getElementById("displayAcademicYear").textContent = p.academicYear;
  document.getElementById("displayEmployeeBio").textContent = p.bio;
  document.getElementById("displaySchoolName").textContent = p.school;
  document.getElementById("displayContactInfo").textContent = p.contact;
  document.getElementById("displayTrackInfo").textContent = p.track;

  document.getElementById("printSchoolName").textContent = p.school;
  document.getElementById("printDocTitle").textContent = p.headerTitle;
  document.getElementById("printDocSub").textContent = p.headerSubtitle;
  document.getElementById("printEmployeeName").textContent = p.name;
  document.getElementById("printEmployeeRole").textContent = p.role;
  document.getElementById("printAcademicYear").textContent = p.academicYear;
}

function renderCategoryFilter() {
  const select = document.getElementById("categoryFilter");
  const categories = [...new Set(state.evidence.map((item) => item.category).filter(Boolean))];
  const current = state.selectedCategory;

  select.innerHTML = '<option value="all">جميع المحاور</option>';
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });

  select.value = categories.includes(current) ? current : "all";
  state.selectedCategory = select.value;
}

function getFilteredEvidence() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.evidence.filter((item) => {
    const matchCategory = state.selectedCategory === "all" || item.category === state.selectedCategory;
    const hay = `${item.title} ${item.category} ${item.date} ${item.summary}`.toLowerCase();
    const matchSearch = !q || hay.includes(q);
    return matchCategory && matchSearch;
  });
}

function renderStats() {
  const total = state.evidence.length;
  const uniqueCats = new Set(state.evidence.map((i) => i.category).filter(Boolean)).size;
  const withImg = state.evidence.filter((i) => Boolean(i.image)).length;
  const readiness = total > 0 ? "100%" : "0%";

  document.getElementById("statTotalCount").textContent = total;
  document.getElementById("statCategoriesCount").textContent = uniqueCats;
  document.getElementById("statWithImageCount").textContent = withImg;
  document.getElementById("statCompletionRate").textContent = readiness;
}

function renderEvidence() {
  renderStats();
  renderCategoryFilter();

  const grid = document.getElementById("evidenceGrid");
  const filtered = getFilteredEvidence();
  document.getElementById("visibleCountBadge").textContent = `${filtered.length} شاهد`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p>لا توجد شواهد مطابقة للبحث أو التصفية الحالية.</p>
        <button type="button" class="btn btn-primary" onclick="openEvidenceModal()">+ إضافة شاهد جديد</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const mediaHtml = item.image
        ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" />`
        : `<span class="evidence-placeholder">شاهد موثق بدون صورة مرفقة</span>`;

      return `
        <article class="evidence-card">
          <div class="evidence-media" onclick="openViewModal('${item.id}')" title="انقر لمعاينة الشاهد">
            ${mediaHtml}
          </div>
          <div class="evidence-body">
            <div class="evidence-tags">
              <span class="cat-tag">${escapeHtml(item.category)}</span>
              <span class="date-tag">${escapeHtml(item.date || "غير محدد")}</span>
            </div>
            <h4 class="evidence-title">${escapeHtml(item.title)}</h4>
            <p class="evidence-summary">${escapeHtml(item.summary)}</p>
            <div class="evidence-actions no-print">
              <button type="button" class="card-btn" onclick="openViewModal('${item.id}')">معاينة</button>
              <button type="button" class="card-btn" onclick="openEvidenceModal('${item.id}')">تعديل</button>
              <button type="button" class="card-btn delete" onclick="deleteEvidence('${item.id}')">حذف</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

function openEvidenceModal(editId = null) {
  const form = document.getElementById("evidenceForm");
  form.reset();
  state.tempImageData = "";
  document.getElementById("evImagePreviewBox").hidden = true;
  document.getElementById("evImagePreview").src = "";

  if (editId) {
    const item = state.evidence.find((e) => e.id === editId);
    if (!item) return;
    document.getElementById("evidenceModalTitle").textContent = "تعديل الشاهد";
    document.getElementById("evidenceId").value = item.id;
    document.getElementById("evTitle").value = item.title;
    document.getElementById("evCategory").value = item.category;
    document.getElementById("evDate").value = item.date || "";
    document.getElementById("evSummary").value = item.summary;
    if (item.image) {
      state.tempImageData = item.image;
      document.getElementById("evImagePreview").src = item.image;
      document.getElementById("evImagePreviewBox").hidden = false;
    }
  } else {
    document.getElementById("evidenceModalTitle").textContent = "إضافة شاهد جديد";
    document.getElementById("evidenceId").value = "";
  }

  openModal("evidenceModal");
}

function openViewModal(id) {
  const item = state.evidence.find((e) => e.id === id);
  if (!item) return;

  document.getElementById("viewModalTitle").textContent = item.title;
  const imgBlock = item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" />` : "";

  document.getElementById("viewModalBody").innerHTML = `
    <div class="evidence-tags">
      <span class="cat-tag">${escapeHtml(item.category)}</span>
      <span class="date-tag">${escapeHtml(item.date || "غير محدد")}</span>
    </div>
    ${imgBlock}
    <p style="margin:0; white-space:pre-line;">${escapeHtml(item.summary)}</p>
  `;
  openModal("viewModal");
}

function deleteEvidence(id) {
  if (!confirm("هل أنت متأكد من حذف هذا الشاهد؟")) return;
  state.evidence = state.evidence.filter((e) => e.id !== id);
  saveEvidence();
  renderEvidence();
}

function openProfileModal() {
  const p = state.profile;
  document.getElementById("profName").value = p.name;
  document.getElementById("profRole").value = p.role;
  document.getElementById("profSchool").value = p.school;
  document.getElementById("profYear").value = p.academicYear;
  document.getElementById("profHeaderTitle").value = p.headerTitle;
  document.getElementById("profHeaderSub").value = p.headerSubtitle;
  document.getElementById("profTrack").value = p.track;
  document.getElementById("profContact").value = p.contact;
  document.getElementById("profBio").value = p.bio;
  openModal("profileModal");
}

function exportToWord() {
  const p = state.profile;
  const rowsHtml = state.evidence
    .map(
      (item, idx) => `
      <div style="border:1px solid #cbd5e1; border-radius:8px; padding:12px; margin-bottom:14px;">
        <h3 style="margin:0 0 6px; color:#0f5132;">${idx + 1}. ${escapeHtml(item.title)}</h3>
        <p style="margin:0 0 8px; font-size:13px; color:#475569;">
          <strong>المحور:</strong> ${escapeHtml(item.category)} | <strong>التاريخ:</strong> ${escapeHtml(item.date || "—")}
        </p>
        <p style="margin:0 0 10px; font-size:14px;">${escapeHtml(item.summary)}</p>
        ${item.image ? `<img src="${item.image}" style="max-width:420px; height:auto; border:1px solid #e2e8f0;" />` : ""}
      </div>
    `
    )
    .join("");

  const docHtml = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:w="urn:schemas-microsoft-com:office:word"
          xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <title>${escapeHtml(p.headerTitle)}</title>
    </head>
    <body dir="rtl" style="font-family: 'Cairo', 'Tajawal', sans-serif; color:#0f172a;">
      <div style="border-bottom:2px solid #0f5132; padding-bottom:10px; margin-bottom:16px;">
        <h1 style="margin:0; color:#0f5132;">${escapeHtml(p.headerTitle)}</h1>
        <p style="margin:4px 0 0; color:#475569;">${escapeHtml(p.headerSubtitle)}</p>
      </div>
      <table style="width:100%; border-collapse:collapse; margin-bottom:18px; font-size:14px;">
        <tr>
          <td style="padding:6px; border:1px solid #cbd5e1;"><strong>الاسم:</strong> ${escapeHtml(p.name)}</td>
          <td style="padding:6px; border:1px solid #cbd5e1;"><strong>المسمى:</strong> ${escapeHtml(p.role)}</td>
        </tr>
        <tr>
          <td style="padding:6px; border:1px solid #cbd5e1;"><strong>الجهة:</strong> ${escapeHtml(p.school)}</td>
          <td style="padding:6px; border:1px solid #cbd5e1;"><strong>العام الدراسي:</strong> ${escapeHtml(p.academicYear)}</td>
        </tr>
      </table>
      <p style="margin-bottom:18px;">${escapeHtml(p.bio)}</p>
      <h2 style="color:#0f5132; border-bottom:1px solid #e2e8f0; padding-bottom:6px;">الشواهد والإنجازات (${state.evidence.length})</h2>
      ${rowsHtml}
    </body>
    </html>
  `;

  const blob = new Blob(["\ufeff", docHtml], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ملف_الإنجاز_${(p.name || "الموظف").replaceAll(" ", "_")}.doc`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProfile();
  renderEvidence();

  document.getElementById("btnAddEvidence").addEventListener("click", () => openEvidenceModal());
  document.getElementById("btnEditProfile").addEventListener("click", openProfileModal);
  document.getElementById("btnExportWord").addEventListener("click", exportToWord);
  document.getElementById("btnPrintPage").addEventListener("click", () => window.print());

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    if (!confirm("هل تريد استعادة الشواهد الافتراضية وحذف التعديلات الحالية للشواهد؟")) return;
    state.evidence = structuredClone(DEFAULT_EVIDENCE);
    saveEvidence();
    renderEvidence();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderEvidence();
  });

  document.getElementById("categoryFilter").addEventListener("change", (e) => {
    state.selectedCategory = e.target.value;
    renderEvidence();
  });

  document.getElementById("evImageInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.tempImageData = String(reader.result || "");
      document.getElementById("evImagePreview").src = state.tempImageData;
      document.getElementById("evImagePreviewBox").hidden = false;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btnRemoveEvImage").addEventListener("click", () => {
    state.tempImageData = "";
    document.getElementById("evImageInput").value = "";
    document.getElementById("evImagePreview").src = "";
    document.getElementById("evImagePreviewBox").hidden = true;
  });

  document.getElementById("evidenceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("evidenceId").value;
    const title = document.getElementById("evTitle").value.trim();
    const category = document.getElementById("evCategory").value.trim();
    const date = document.getElementById("evDate").value.trim();
    const summary = document.getElementById("evSummary").value.trim();

    if (!title || !category || !summary) return;

    if (idVal) {
      const idx = state.evidence.findIndex((item) => item.id === idVal);
      if (idx !== -1) {
        state.evidence[idx] = {
          ...state.evidence[idx],
          title,
          category,
          date,
          summary,
          image: state.tempImageData
        };
      }
    } else {
      state.evidence.unshift({
        id: `ev-${Date.now()}`,
        title,
        category,
        date,
        summary,
        image: state.tempImageData
      });
    }

    saveEvidence();
    renderEvidence();
    closeModal("evidenceModal");
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile = {
      name: document.getElementById("profName").value.trim(),
      role: document.getElementById("profRole").value.trim(),
      school: document.getElementById("profSchool").value.trim(),
      academicYear: document.getElementById("profYear").value.trim(),
      headerTitle: document.getElementById("profHeaderTitle").value.trim(),
      headerSubtitle: document.getElementById("profHeaderSub").value.trim(),
      track: document.getElementById("profTrack").value.trim(),
      contact: document.getElementById("profContact").value.trim(),
      bio: document.getElementById("profBio").value.trim()
    };
    saveProfile();
    renderProfile();
    closeModal("profileModal");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });
});
