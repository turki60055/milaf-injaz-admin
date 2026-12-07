const STORAGE_KEY = "milaf_injaz_admin_turki_v2";

const SECTION_META = {
  committees: { title: "التكليفات واللجان المدرسية", icon: "📋", subtitle: "اللجان والتكليفات الرسمية المعتمدة داخل المدرسة" },
  tasks: { title: "المهام والخطة التشغيلية", icon: "⚙️", subtitle: "المهام الإدارية اليومية والدورية وفق الخطة التشغيلية" },
  records: { title: "السجلات ونماذج العمل", icon: "🗂️", subtitle: "السجلات الإلكترونية والورقية المنظمة للعمل الإداري" },
  training: { title: "التطوير المهني والدورات", icon: "🎓", subtitle: "البرامج التدريبية وورش العمل المعتمدة في نظام فارس" },
  initiatives: { title: "المبادرات والعمل التطوعي", icon: "💡", subtitle: "المبادرات التطويرية والأعمال التطوعية الداعمة للبيئة المدرسية" },
  thanks: { title: "خطابات الشكر والتكريم", icon: "🏅", subtitle: "شهادات الشكر والتقدير من القيادة المدرسية وإدارة التعليم" },
  evidence: { title: "إدارة الوثائق والشواهد", icon: "📎", subtitle: "الشواهد المصورة والوثائق الداعمة للأداء الوظيفي" }
};

function getInitialData() {
  return {
    header: {
      country: "المملكة العربية السعودية",
      ministry: "وزارة التعليم",
      portfolioTitle: "ملف الإنجاز المهني للكادر الإداري بالتعليم",
      schoolName: "المغيرة بن شعبة المتوسطة والثانوية",
      principalTitle: "مدير المدرسة",
      principalName: "أ. جمال عبدالله عسيري",
      eduDirectorate: "الإدارة العامة للتعليم بمنطقة نجران",
      eduOffice: "تعليم نجران",
      academicYear: "1447 - 1448 هـ",
      logoData: ""
    },
    stamp: {
      text: "معتمد رسمياً",
      sub: "الإدارة المدرسية",
      year: "1448 هـ",
      color: "#1e3a8a",
      customImage: ""
    },
    profile: {
      empName: "أ. تركي محمد بالحارث",
      empRole: "مساعد إداري",
      empRank: "الكادر الإداري بالتعليم",
      empId: "— — —",
      empQualification: "بكالوريوس",
      empPhone: "منصة مسار / نظام فارس",
      empVision: "الارتقاء بجودة العمل الإداري المدرسي وتنظيم السجلات والمعاملات إلكترونيًا وورقيًا بدقة وموثوقية عالية بما يدعم استقرار البيئة التعليمية وتحقيق مستهدفات وزارة التعليم.",
      selfReflection: "تم توثيق كافة المهام الإدارية والتكليفات واللجان والسجلات الرسمية والشواهد المدعومة بالصور وفق معايير الأداء الوظيفي للكادر الإداري بالتعليم للعام الدراسي 1447 - 1448 هـ."
    },
    sections: {
      committees: [
        { id: "c1", title: "عضو لجنة الأمن والسلامة والطوارئ المدرسية", meta: "قرار تكليف إداري", date: "1447/02/10 هـ", desc: "متابعة جاهزية مخارج الطوارئ وتنفيذ خطط الإخلاء الدورية وتوثيق محاضر السلامة.", image: "" },
        { id: "c2", title: "عضو لجنة الانضباط المدرسي ومتابعة الحضور", meta: "الإدارة المدرسية", date: "1447/02/15 هـ", desc: "رصد حالات الغياب والتأخر اليومي عبر نظام نور والتواصل الفوري مع أولياء الأمور.", image: "" }
      ],
      tasks: [
        { id: "t1", title: "إدارة وتنظيم الصادر والوارد والمعاملات الإدارية", meta: "السكرتارية والأرشفة", date: "طوال العام الدراسي", desc: "قيد المعاملات الواردة والصادرة وتصنيفها وحفظها إلكترونيًا وورقيًا لسرعة الاسترجاع.", image: "" },
        { id: "t2", title: "تنظيم الجداول المدرسية وحصص الانتظار اليومية", meta: "الشؤون الإدارية", date: "طوال العام الدراسي", desc: "إعداد جداول الانتظار وتوزيعها بعدالة لضمان استقرار اليوم الدراسي وعدم تأثر الحصص.", image: "" }
      ],
      records: [
        { id: "r1", title: "سجل الصادر والوارد الإلكتروني والورقي", meta: "نموذج عمل معتمد", date: "1447 - 1448 هـ", desc: "سجل منظم برقم القيد والتاريخ والجهة والموضوع والمرفقات وحالة الإنجاز.", image: "" },
        { id: "r2", title: "سجل متابعة حضور وانصراف المنسوبين والطلاب", meta: "نظام نور / حضوري", date: "1447 - 1448 هـ", desc: "توثيق الإحصاءات اليومية والشهرية للانضباط المدرسي ورفعها لإدارة المدرسة.", image: "" }
      ],
      training: [
        { id: "tr1", title: "مهارات السكرتارية الحديثة وإدارة المكاتب الرقمية", meta: "معهد الإدارة / نظام فارس", date: "1447/05/12 هـ", hours: 20, desc: "تطبيق أساليب الأرشفة الرقمية وصياغة المراسلات الإدارية الرسمية بكفاءة.", image: "" },
        { id: "tr2", title: "إدارة المخاطر وخطط الإخلاء في المنشآت التعليمية", meta: "إدارة الأمن والسلامة", date: "1447/08/04 هـ", hours: 15, desc: "التدريب العملي على إجراءات السلامة المدرسية وإدارة نقاط التجمع.", image: "" }
      ],
      initiatives: [
        { id: "in1", title: "مبادرة الأرشفة الرقمية السريعة للمعاملات المدرسية", meta: "مبادرة تطويرية", date: "1447/04/20 هـ", desc: "تحويل السجلات الورقية المتكررة إلى نماذج رقمية قابلة للبحث والطباعة الفورية لتقليل الهدر الورقي.", image: "" }
      ],
      thanks: [
        { id: "th1", title: "خطاب شكر وتقدير من مدير المدرسة", meta: "المغيرة بن شعبة المتوسطة والثانوية", date: "1447/09/18 هـ", desc: "تقديرًا للجهود المتميزة والانضباط العالي في تنظيم السجلات الإدارية ومتابعة أعمال المدرسة.", image: "" }
      ],
      evidence: [
        { id: "ev1", title: "شاهد تنفيذ خطة الإخلاء الفرضية بالمدرسة", meta: "الأمن والسلامة", date: "1447/03/11 هـ", desc: "توثيق زمن الاستجابة وتوزيع الأدوار على منسوبي المدرسة.", image: "" },
        { id: "ev2", title: "شاهد تنظيم ملفات وسجلات الصادر والوارد", meta: "الأرشفة الإدارية", date: "1447/04/05 هـ", desc: "فهرسة الملفات الإدارية وترقيمها وفق الدليل التنظيمي.", image: "" },
        { id: "ev3", title: "شاهد متابعة تقارير الغياب والانضباط في نظام نور", meta: "شؤون الطلاب", date: "1447/05/22 هـ", desc: "إصدار الإشعارات اليومية ومتابعة نسب الحضور.", image: "" },
        { id: "ev4", title: "شاهد إعداد جدول حصص الانتظار اليومي", meta: "التنظيم المدرسي", date: "1447/06/14 هـ", desc: "تغطية الحصص الشاغرة وتوثيق التوقيعات اليومية.", image: "" },
        { id: "ev5", title: "شاهد تجهيز ملفات اللجان المدرسية", meta: "اللجان المدرسية", date: "1447/07/09 هـ", desc: "حصر قرارات اللجان ومحاضر الاجتماعات الدورية.", image: "" },
        { id: "ev6", title: "شاهد تحديث بيانات المنسوبين والرفع في نظام فارس", meta: "الموارد البشرية", date: "1448/01/19 هـ", desc: "تدقيق البيانات الإدارية ومتابعة الطلبات إلكترونيًا.", image: "" }
      ]
    }
  };
}

let appData = loadData();
let activeTab = "header";
let modalTempImage = "";

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialData();
    const parsed = JSON.parse(raw);
    const base = getInitialData();
    return {
      header: { ...base.header, ...(parsed.header || {}) },
      stamp: { ...base.stamp, ...(parsed.stamp || {}) },
      profile: { ...base.profile, ...(parsed.profile || {}) },
      sections: { ...base.sections, ...(parsed.sections || {}) }
    };
  } catch {
    return getInitialData();
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  syncAllUI();
}

function esc(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildStampSvg(stamp) {
  if (stamp.customImage) {
    return `<img src="${stamp.customImage}" alt="الختم الرسمي" />`;
  }
  const c = stamp.color || "#1e3a8a";
  return `
    <svg viewBox="0 0 150 150" width="122" height="122" xmlns="http://www.w3.org/2000/svg">
      <circle cx="75" cy="75" r="68" fill="none" stroke="${c}" stroke-width="3"/>
      <circle cx="75" cy="75" r="61" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="4 2"/>
      <circle cx="75" cy="75" r="42" fill="none" stroke="${c}" stroke-width="1.5"/>
      <text x="75" y="25" text-anchor="middle" fill="${c}" font-family="Cairo, sans-serif" font-size="9.5" font-weight="800">${esc(appData.header.ministry)}</text>
      <text x="75" y="135" text-anchor="middle" fill="${c}" font-family="Cairo, sans-serif" font-size="8.5" font-weight="700">${esc(stamp.sub)}</text>
      <text x="75" y="72" text-anchor="middle" fill="${c}" font-family="Cairo, sans-serif" font-size="13" font-weight="900">${esc(stamp.text)}</text>
      <text x="75" y="90" text-anchor="middle" fill="${c}" font-family="Cairo, sans-serif" font-size="10.5" font-weight="800">${esc(stamp.year)}</text>
    </svg>
  `;
}

function syncAllUI() {
  const h = appData.header;
  const p = appData.profile;
  const s = appData.sections;

  document.getElementById("topHeaderTitle").textContent = h.portfolioTitle;
  document.getElementById("topSchoolSubtitle").textContent = h.schoolName;
  document.getElementById("heroAcademicYear").textContent = h.academicYear;
  document.getElementById("heroEmployeeName").textContent = p.empName;
  document.getElementById("heroEmployeeRole").textContent = p.empRole;
  document.getElementById("heroSchoolName").textContent = h.schoolName;

  // Logo sync
  const topMini = document.getElementById("topMiniLogo");
  const heroLogo = document.getElementById("heroLogoBox");
  const prevFrame = document.getElementById("logoPreviewFrame");
  const resetLogoBtn = document.getElementById("btnResetLogo");

  if (h.logoData) {
    topMini.innerHTML = `<img src="${h.logoData}" alt="شعار" />`;
    heroLogo.innerHTML = `<img src="${h.logoData}" alt="شعار" />`;
    prevFrame.innerHTML = `<img src="${h.logoData}" alt="معاينة الشعار" />`;
    resetLogoBtn.hidden = false;
  } else {
    resetLogoBtn.hidden = true;
  }

  // Stamp sync
  const stampHtml = buildStampSvg(appData.stamp);
  document.getElementById("stampCanvasRender").innerHTML = stampHtml;
  document.getElementById("evalStampHolder").innerHTML = stampHtml;
  document.getElementById("btnResetStamp").hidden = !appData.stamp.customImage;

  // Stats & badges
  const totalHours = (s.training || []).reduce((acc, item) => acc + (Number(item.hours) || 0), 0);
  document.getElementById("statEvidence").textContent = s.evidence.length;
  document.getElementById("statHours").textContent = totalHours;
  document.getElementById("statInitiatives").textContent = s.initiatives.length;
  document.getElementById("statThanks").textContent = s.thanks.length;

  Object.keys(SECTION_META).forEach((key) => {
    const badge = document.getElementById(`badge-${key}`);
    if (badge) badge.textContent = (s[key] || []).length;
  });

  // Self eval sync
  document.getElementById("evalEmpName").textContent = p.empName;
  document.getElementById("evalEmpRole").textContent = p.empRole;
  document.getElementById("evalPrincipalTitle").textContent = h.principalTitle;
  document.getElementById("evalPrincipalName").textContent = h.principalName;
  document.getElementById("evalSchoolName").textContent = h.schoolName;

  document.getElementById("evalSummaryGrid").innerHTML = `
    <div class="eval-box"><strong>${s.evidence.length}</strong><span>شواهد موثقة</span></div>
    <div class="eval-box"><strong>${totalHours}</strong><span>ساعة تدريبية</span></div>
    <div class="eval-box"><strong>${s.committees.length + s.tasks.length}</strong><span>تكليفات ومهام</span></div>
    <div class="eval-box"><strong>${s.initiatives.length + s.thanks.length}</strong><span>مبادرات وشكر</span></div>
  `;

  if (SECTION_META[activeTab]) {
    renderDynamicSection(activeTab);
  }
}

function hydrateInputs() {
  const h = appData.header;
  const p = appData.profile;
  const st = appData.stamp;

  document.getElementById("inpCountry").value = h.country;
  document.getElementById("inpMinistry").value = h.ministry;
  document.getElementById("inpPortfolioTitle").value = h.portfolioTitle;
  document.getElementById("inpSchoolName").value = h.schoolName;
  document.getElementById("inpPrincipalTitle").value = h.principalTitle;
  document.getElementById("inpPrincipalName").value = h.principalName;
  document.getElementById("inpEduDirectorate").value = h.eduDirectorate;
  document.getElementById("inpEduOffice").value = h.eduOffice;
  document.getElementById("inpAcademicYear").value = h.academicYear;

  document.getElementById("inpStampText").value = st.text;
  document.getElementById("inpStampSub").value = st.sub;
  document.getElementById("inpStampYear").value = st.year;

  document.querySelectorAll(".ink-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ink === st.color);
  });

  document.getElementById("inpEmpName").value = p.empName;
  document.getElementById("inpEmpRole").value = p.empRole;
  document.getElementById("inpEmpRank").value = p.empRank;
  document.getElementById("inpEmpId").value = p.empId;
  document.getElementById("inpEmpQualification").value = p.empQualification;
  document.getElementById("inpEmpPhone").value = p.empPhone;
  document.getElementById("inpEmpVision").value = p.empVision;
  document.getElementById("inpSelfReflection").value = p.selfReflection;
}

function switchTab(tabKey) {
  activeTab = tabKey;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabKey);
  });

  document.getElementById("tab-header").classList.toggle("active", tabKey === "header");
  document.getElementById("tab-profile").classList.toggle("active", tabKey === "profile");
  document.getElementById("tab-selfeval").classList.toggle("active", tabKey === "selfeval");

  const isDynamic = Boolean(SECTION_META[tabKey]);
  document.getElementById("tab-dynamic").classList.toggle("active", isDynamic);
  if (isDynamic) {
    renderDynamicSection(tabKey);
  }
}

function renderDynamicSection(key) {
  const meta = SECTION_META[key];
  const list = appData.sections[key] || [];
  document.getElementById("dynIcon").textContent = meta.icon;
  document.getElementById("dynTitle").textContent = meta.title;
  document.getElementById("dynSubtitle").textContent = meta.subtitle;

  const container = document.getElementById("dynamicItemsList");
  if (list.length === 0) {
    container.innerHTML = `<p style="color:#64748b; text-align:center; padding:24px;">لا توجد عناصر مسجلة في هذا القسم بعد. انقر على "+ إضافة عنصر جديد".</p>`;
    return;
  }

  container.innerHTML = list
    .map(
      (item) => `
      <div class="item-row-card">
        ${item.image ? `<img class="item-thumb" src="${item.image}" alt="${esc(item.title)}" />` : ""}
        <div class="item-row-main">
          <div class="item-row-top">
            <h4 class="item-row-title">${esc(item.title)}</h4>
            ${item.meta ? `<span class="item-pill">${esc(item.meta)}</span>` : ""}
            ${item.hours ? `<span class="item-pill">${esc(item.hours)} ساعة</span>` : ""}
            <span class="item-date">${esc(item.date || "")}</span>
          </div>
          <p class="item-row-desc">${esc(item.desc)}</p>
        </div>
        <div class="item-row-actions">
          <button type="button" class="tbtn" onclick="openEditItem('${key}', '${item.id}')">تعديل</button>
          <button type="button" class="tbtn tbtn-danger-outline" onclick="deleteSectionItem('${key}', '${item.id}')">حذف</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openAddItem() {
  if (!SECTION_META[activeTab]) return;
  document.getElementById("itemModalForm").reset();
  document.getElementById("editItemId").value = "";
  document.getElementById("itemModalHeading").textContent = `إضافة إلى: ${SECTION_META[activeTab].title}`;
  document.getElementById("hoursFieldWrap").hidden = activeTab !== "training";
  modalTempImage = "";
  document.getElementById("mItemImgPreviewBox").hidden = true;
  document.getElementById("itemModal").hidden = false;
}

function openEditItem(sectionKey, id) {
  const item = (appData.sections[sectionKey] || []).find((i) => i.id === id);
  if (!item) return;
  activeTab = sectionKey;
  document.getElementById("editItemId").value = item.id;
  document.getElementById("itemModalHeading").textContent = `تعديل: ${item.title}`;
  document.getElementById("mItemTitle").value = item.title;
  document.getElementById("mItemMeta").value = item.meta || "";
  document.getElementById("mItemDate").value = item.date || "";
  document.getElementById("mItemDesc").value = item.desc;
  document.getElementById("hoursFieldWrap").hidden = sectionKey !== "training";
  if (sectionKey === "training") {
    document.getElementById("mItemHours").value = item.hours || 0;
  }
  modalTempImage = item.image || "";
  if (modalTempImage) {
    document.getElementById("mItemImgPreview").src = modalTempImage;
    document.getElementById("mItemImgPreviewBox").hidden = false;
  } else {
    document.getElementById("mItemImgPreviewBox").hidden = true;
  }
  document.getElementById("itemModal").hidden = false;
}

function deleteSectionItem(sectionKey, id) {
  if (!confirm("هل تريد حذف هذا السجل؟")) return;
  appData.sections[sectionKey] = (appData.sections[sectionKey] || []).filter((i) => i.id !== id);
  saveData();
}

function buildOfficialHeaderHtml() {
  const h = appData.header;
  const logoHtml = h.logoData
    ? `<img src="${h.logoData}" style="width:64px; height:64px; object-fit:contain;" />`
    : `<div style="font-weight:900; color:#144536; font-size:1.1rem;">${esc(h.portfolioTitle)}</div>`;

  return `
    <div class="a4-official-header">
      <div class="right-col">
        <div>${esc(h.country)}</div>
        <div>${esc(h.ministry)}</div>
        <div>${esc(h.eduDirectorate)}</div>
        <div>${esc(h.eduOffice)} — ${esc(h.schoolName)}</div>
      </div>
      <div class="center-col">${logoHtml}</div>
      <div class="left-col">
        <div>العام الدراسي: ${esc(h.academicYear)}</div>
        <div>الموظف: ${esc(appData.profile.empName)}</div>
        <div>المسمى: ${esc(appData.profile.empRole)}</div>
      </div>
    </div>
  `;
}

function renderBookletView() {
  const h = appData.header;
  const p = appData.profile;
  const s = appData.sections;

  const sectionsHtml = Object.keys(SECTION_META)
    .map((key) => {
      const meta = SECTION_META[key];
      const rows = (s[key] || [])
        .map(
          (item, idx) => `
          <tr>
            <td style="width:36px; text-align:center;">${idx + 1}</td>
            <td><strong>${esc(item.title)}</strong><div style="font-size:0.78rem; color:#475569;">${esc(item.meta || "")}</div></td>
            <td style="width:110px;">${esc(item.date || "—")}</td>
            <td>${esc(item.desc)}${item.image ? `<div style="margin-top:6px;"><img src="${item.image}" style="max-width:200px; max-height:130px; border:1px solid #cbd5e1; border-radius:6px;" /></div>` : ""}</td>
          </tr>
        `
        )
        .join("");

      return `
        <div class="a4-section-title">${meta.icon} ${meta.title} (${(s[key] || []).length})</div>
        <table class="a4-table">
          <thead>
            <tr>
              <th>م</th>
              <th>العنوان / البيان</th>
              <th>التاريخ</th>
              <th>الوصف والشواهد</th>
            </tr>
          </thead>
          <tbody>
            ${rows || '<tr><td colspan="4" style="text-align:center;">لا توجد بيانات مدخلة</td></tr>'}
          </tbody>
        </table>
      `;
    })
    .join("");

  document.getElementById("bookletPages").innerHTML = `
    <div class="a4-page">
      ${buildOfficialHeaderHtml()}
      <div style="text-align:center; padding:26px 16px; border:2px solid #144536; border-radius:14px; margin-bottom:20px; background:#f8fafc;">
        <div style="color:#144536; font-weight:800; font-size:0.95rem;">${esc(h.eduDirectorate)} — ${esc(h.eduOffice)}</div>
        <h1 style="margin:8px 0; color:#0f172a; font-size:1.65rem;">${esc(h.portfolioTitle)}</h1>
        <div style="font-size:1.1rem; font-weight:800; color:#144536;">إعداد: ${esc(p.empName)} (${esc(p.empRole)})</div>
        <div style="margin-top:6px; color:#475569; font-weight:700;">${esc(h.schoolName)} | العام الدراسي ${esc(h.academicYear)}</div>
      </div>

      <div class="a4-section-title">👤 البيانات الشخصية والمهنية</div>
      <table class="a4-table">
        <tr>
          <th>الاسم الكامل</th><td>${esc(p.empName)}</td>
          <th>المسمى الوظيفي</th><td>${esc(p.empRole)}</td>
        </tr>
        <tr>
          <th>الفئة الوظيفية</th><td>${esc(p.empRank)}</td>
          <th>المؤهل العلمي</th><td>${esc(p.empQualification)}</td>
        </tr>
        <tr>
          <th>المدرسة</th><td>${esc(h.schoolName)}</td>
          <th>القيادة المشرفة</th><td>${esc(h.principalTitle)}: ${esc(h.principalName)}</td>
        </tr>
        <tr>
          <th>الرؤية المهنية</th><td colspan="3">${esc(p.empVision)}</td>
        </tr>
      </table>

      ${sectionsHtml}

      <div class="a4-section-title">✅ الاعتماد والختم الرسمي</div>
      <p style="font-size:0.86rem;">${esc(p.selfReflection)}</p>
      <div class="approval-preview" style="background:#fff;">
        <div class="approval-col">
          <strong>الموظف الإداري</strong>
          <div>${esc(p.empName)}</div>
          <div class="muted">${esc(p.empRole)}</div>
        </div>
        <div class="approval-col center">${buildStampSvg(appData.stamp)}</div>
        <div class="approval-col">
          <strong>${esc(h.principalTitle)}</strong>
          <div>${esc(h.principalName)}</div>
          <div class="muted">${esc(h.schoolName)}</div>
        </div>
      </div>
    </div>
  `;
}

function exportWordDoc() {
  renderBookletView();
  const content = document.getElementById("bookletPages").innerHTML;
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="utf-8"><title>${esc(appData.header.portfolioTitle)}</title></head>
    <body dir="rtl" style="font-family: 'Cairo', 'Tajawal', sans-serif;">${content}</body>
    </html>
  `;
  const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ملف_إنجاز_${appData.profile.empName.replaceAll(" ", "_")}.doc`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateInputs();
  syncAllUI();

  // ربط حقول الترويسة
  const headerBindings = [
    ["inpCountry", "country"],
    ["inpMinistry", "ministry"],
    ["inpPortfolioTitle", "portfolioTitle"],
    ["inpSchoolName", "schoolName"],
    ["inpPrincipalTitle", "principalTitle"],
    ["inpPrincipalName", "principalName"],
    ["inpEduDirectorate", "eduDirectorate"],
    ["inpEduOffice", "eduOffice"],
    ["inpAcademicYear", "academicYear"]
  ];
  headerBindings.forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      appData.header[key] = e.target.value;
      saveData();
    });
  });

  // ربط حقول الملف الشخصي
  const profileBindings = [
    ["inpEmpName", "empName"],
    ["inpEmpRole", "empRole"],
    ["inpEmpRank", "empRank"],
    ["inpEmpId", "empId"],
    ["inpEmpQualification", "empQualification"],
    ["inpEmpPhone", "empPhone"],
    ["inpEmpVision", "empVision"],
    ["inpSelfReflection", "selfReflection"]
  ];
  profileBindings.forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      appData.profile[key] = e.target.value;
      saveData();
    });
  });

  // ربط الختم
  [["inpStampText", "text"], ["inpStampSub", "sub"], ["inpStampYear", "year"]].forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      appData.stamp[key] = e.target.value;
      saveData();
    });
  });

  document.querySelectorAll(".ink-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      appData.stamp.color = btn.dataset.ink;
      document.querySelectorAll(".ink-btn").forEach((b) => b.classList.toggle("active", b === btn));
      saveData();
    });
  });

  // رفع الشعار
  document.getElementById("logoFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      appData.header.logoData = String(reader.result || "");
      saveData();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btnResetLogo").addEventListener("click", () => {
    appData.header.logoData = "";
    saveData();
    location.reload();
  });

  // رفع صورة الختم
  document.getElementById("stampFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      appData.stamp.customImage = String(reader.result || "");
      saveData();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btnResetStamp").addEventListener("click", () => {
    appData.stamp.customImage = "";
    saveData();
  });

  // القائمة الجانبية
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // أزرار الشريط العلوي
  document.getElementById("btnBookletPreview").addEventListener("click", () => {
    renderBookletView();
    document.getElementById("dashboardShell").hidden = true;
    document.getElementById("bookletWrapper").hidden = false;
    document.getElementById("btnBookletPreview").classList.add("active");
    document.getElementById("btnDashboardMode").classList.remove("active");
  });

  const backToDash = () => {
    document.getElementById("bookletWrapper").hidden = true;
    document.getElementById("dashboardShell").hidden = false;
    document.getElementById("btnDashboardMode").classList.add("active");
    document.getElementById("btnBookletPreview").classList.remove("active");
  };

  document.getElementById("btnDashboardMode").addEventListener("click", backToDash);
  document.getElementById("btnBackToDashboard").addEventListener("click", backToDash);

  document.getElementById("btnPrintPdf").addEventListener("click", () => {
    renderBookletView();
    window.print();
  });

  document.getElementById("btnExportWord").addEventListener("click", exportWordDoc);

  // تصدير واستيراد JSON
  document.getElementById("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "milaf-injaz-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnImportJson").addEventListener("click", () => {
    document.getElementById("importJsonInput").click();
  });

  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        appData = { ...getInitialData(), ...parsed };
        saveData();
        hydrateInputs();
        alert("تم استيراد النسخة الاحتياطية بنجاح.");
      } catch {
        alert("تعذر قراءة ملف JSON.");
      }
    };
    reader.readAsText(file);
  });

  // تفريغ أو استعادة النموذج الإرشادي
  document.getElementById("btnResetAll").addEventListener("click", () => {
    if (!confirm("هل تريد تفريغ جميع السجلات والشواهد للبدء من الصفر؟")) return;
    Object.keys(appData.sections).forEach((k) => (appData.sections[k] = []));
    saveData();
  });

  const loadDemoHandler = () => {
    if (!confirm("هل تريد تحميل البيانات الإرشادية الكاملة لملف إنجاز أ. تركي محمد بالحارث؟")) return;
    appData = getInitialData();
    saveData();
    hydrateInputs();
  };
  document.getElementById("btnLoadDemo").addEventListener("click", loadDemoHandler);
  document.getElementById("btnLoadDemo2").addEventListener("click", loadDemoHandler);

  // نافذة إضافة / تعديل عنصر
  document.getElementById("btnAddSectionItem").addEventListener("click", openAddItem);
  document.getElementById("btnCloseItemModal").addEventListener("click", () => (document.getElementById("itemModal").hidden = true));
  document.getElementById("btnCancelItemModal").addEventListener("click", () => (document.getElementById("itemModal").hidden = true));

  document.getElementById("mItemImage").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      modalTempImage = String(reader.result || "");
      document.getElementById("mItemImgPreview").src = modalTempImage;
      document.getElementById("mItemImgPreviewBox").hidden = false;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btnClearItemImg").addEventListener("click", () => {
    modalTempImage = "";
    document.getElementById("mItemImage").value = "";
    document.getElementById("mItemImgPreviewBox").hidden = true;
  });

  document.getElementById("itemModalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!SECTION_META[activeTab]) return;
    const editId = document.getElementById("editItemId").value;
    const entry = {
      id: editId || `item-${Date.now()}`,
      title: document.getElementById("mItemTitle").value.trim(),
      meta: document.getElementById("mItemMeta").value.trim(),
      date: document.getElementById("mItemDate").value.trim(),
      desc: document.getElementById("mItemDesc").value.trim(),
      hours: activeTab === "training" ? Number(document.getElementById("mItemHours").value) || 0 : undefined,
      image: modalTempImage
    };

    if (editId) {
      const idx = appData.sections[activeTab].findIndex((i) => i.id === editId);
      if (idx !== -1) appData.sections[activeTab][idx] = entry;
    } else {
      appData.sections[activeTab].unshift(entry);
    }

    saveData();
    document.getElementById("itemModal").hidden = true;
  });
});
