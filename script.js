const dimensions = [
  {
    id: "business",
    name: "商务管理",
    weight: 25,
    preview: { visible: true, required: true },
    groups: [
      {
        id: "business-group-1",
        name: "商务合作",
        level: 1,
        parentId: "",
        items: [
          {
            id: "business-item-1",
            name: "创新与支持",
            weight: 15,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard:
              "100分：具有独立持续创新能力，且拥有自主知识产权，针对项目给予 100% 资源调配支持。",
          },
          {
            id: "business-item-2",
            name: "经营风险",
            weight: 15,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：经营风险为低风险；60分：经营风险为中风险。",
          },
        ],
      },
      {
        id: "business-group-2",
        name: "成本管理",
        level: 1,
        parentId: "",
        items: [
          {
            id: "business-item-3",
            name: "成本竞争力",
            weight: 15,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：目标成本达成度 ≥100%；80分：目标成本达成度 95（含）~100%。",
          },
          {
            id: "business-item-4",
            name: "成本配合度",
            weight: 15,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：经营风险为低风险；60分：经营风险为中风险。",
          },
        ],
      },
      {
        id: "business-group-3",
        name: "合作意愿",
        level: 2,
        parentId: "business-group-1",
        items: [
          {
            id: "business-item-5",
            name: "信息反馈及时性",
            weight: 10,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：目标成本达成度 ≥100%；80分：目标成本达成度 95（含）~100%。",
          },
          {
            id: "business-item-6",
            name: "样品配合度",
            weight: 5,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：目标成本达成度 ≥100%；80分：目标成本达成度 95（含）~100%。",
          },
          {
            id: "business-item-7",
            name: "信息安全",
            weight: 5,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：目标成本达成度 ≥100%；80分：目标成本达成度 95（含）~100%。",
          },
        ],
      },
      {
        id: "business-group-4",
        name: "信息安全",
        level: 1,
        parentId: "",
        items: [
          {
            id: "business-item-8",
            name: "保密措施",
            weight: 20,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：目标成本达成度 ≥100%；80分：目标成本达成度 95（含）~100%。",
          },
        ],
      },
    ],
  },
  {
    id: "quality",
    name: "供应商质量",
    weight: 25,
    preview: { visible: true, required: true },
    groups: [
      {
        id: "quality-group-1",
        name: "质量保证",
        level: 1,
        parentId: "",
        items: [
          {
            id: "quality-item-1",
            name: "创新与支持",
            weight: 15,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：具有独立持续创新能力，且拥有自主知识产权，针对项目给予资源支持。",
          },
          {
            id: "quality-item-2",
            name: "经营风险",
            weight: 85,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "100分：具有独立持续创新能力，且拥有自主知识产权，针对项目给予资源支持。",
          },
        ],
      },
    ],
  },
  {
    id: "delivery",
    name: "时效",
    weight: 20,
    preview: { visible: true, required: true },
    groups: [
      {
        id: "delivery-group-1",
        name: "交付履约",
        level: 1,
        parentId: "",
        items: [
          {
            id: "delivery-item-1",
            name: "交付时效",
            weight: 60,
            method: "系统计算",
            role: "项目经理",
            rule: "评分 (0-100)",
            standard: "交付准时率越高，得分越高。",
          },
          {
            id: "delivery-item-2",
            name: "异常响应",
            weight: 40,
            method: "手动评分",
            role: "验收人",
            rule: "评级 (F-I-M-E)",
            standard: "异常处理响应时长与闭环质量综合评估。",
          },
        ],
      },
    ],
  },
  {
    id: "cost",
    name: "成本",
    weight: 15,
    preview: { visible: true, required: true },
    groups: [
      {
        id: "cost-group-1",
        name: "成本表现",
        level: 1,
        parentId: "",
        items: [
          {
            id: "cost-item-1",
            name: "成本达成",
            weight: 70,
            method: "系统计算",
            role: "采购BP",
            rule: "评分 (0-100)",
            standard: "目标成本达成率高于基线时取得更高分数。",
          },
          {
            id: "cost-item-2",
            name: "优化协同",
            weight: 30,
            method: "手动评分",
            role: "验收人",
            rule: "评分 (0-100)",
            standard: "看协同意愿、方案优化与执行配合质量。",
          },
        ],
      },
    ],
  },
  {
    id: "compliance",
    name: "合规",
    weight: 15,
    preview: { visible: true, required: false },
    groups: [
      {
        id: "compliance-group-1",
        name: "合规运营",
        level: 1,
        parentId: "",
        items: [
          {
            id: "compliance-item-1",
            name: "安全资质",
            weight: 50,
            method: "系统校验",
            role: "法务",
            rule: "通过/不通过",
            standard: "资质文件完整、有效且在审核周期内。",
          },
          {
            id: "compliance-item-2",
            name: "政策遵循",
            weight: 50,
            method: "手动评分",
            role: "法务",
            rule: "评分 (0-100)",
            standard: "违规项越少、整改越及时，得分越高。",
          },
        ],
      },
    ],
  },
];

const gradeRules = [
  { label: "F", title: "不合格", min: 0, max: 20, className: "tag-f" },
  { label: "I", title: "待改进", min: 20, max: 40, className: "tag-i" },
  { label: "M-", title: "符合预期-", min: 40, max: 60, className: "tag-m" },
  { label: "M", title: "符合预期", min: 60, max: 80, className: "tag-m" },
  { label: "M+", title: "符合预期+", min: 80, max: 90, className: "tag-m" },
  { label: "E", title: "超出预期", min: 90, max: 100, className: "tag-e" },
];

let currentStep = 0;
let currentPreviewDimension = 0;
let groupModalDimensionId = "";
let dragState = null;
let previewPaneDragging = false;

const stepButtons = [...document.querySelectorAll(".step")];
const screens = [...document.querySelectorAll(".screen")];
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const dimensionTabs = document.getElementById("dimensionTabs");
const indicatorView = document.getElementById("indicatorView");
const ruleGrid = document.getElementById("ruleGrid");
const bandGrid = document.getElementById("bandGrid");
const templateMiniTable = document.getElementById("templateMiniTable");
const previewDimensionTabs = document.getElementById("previewDimensionTabs");
const previewSections = document.getElementById("previewSections");
const dimensionRows = document.getElementById("dimensionRows");
const groupModalBackdrop = document.getElementById("groupModalBackdrop");
const groupManagerList = document.getElementById("groupManagerList");
const closeGroupModal = document.getElementById("closeGroupModal");
const cancelGroupButton = document.getElementById("cancelGroupButton");
const saveGroupButton = document.getElementById("saveGroupButton");
const addGroupButton = document.getElementById("addGroupButton");
const previewResizer = document.getElementById("previewResizer");
const previewLayout = document.querySelector(".preview-layout");

function moveItem(array, fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
  const [moved] = array.splice(fromIndex, 1);
  array.splice(toIndex, 0, moved);
}

function getVisibleDimensions() {
  return dimensions.filter((dimension) => dimension.preview.visible);
}

function getPreviewDimensionIndex() {
  const visible = getVisibleDimensions();
  if (!visible.length) return 0;
  return Math.min(currentPreviewDimension, visible.length - 1);
}

function renderDimensionRows() {
  dimensionRows.innerHTML = dimensions
    .map(
      (dimension, index) => `
        <div class="table-row draggable-row" draggable="true" data-drag-type="dimension" data-dimension-index="${index}">
          <span class="drag-label"><span class="drag-handle">⋮⋮</span>${dimension.name}</span>
          <input class="mini-input" type="text" value="${dimension.weight}%" />
          <div class="grade-tags">
            <span class="tag tag-f">F</span>
            <span class="tag tag-i">I</span>
            <span class="tag tag-m">M-</span>
          </div>
          <span>评级（F, I, M-, M, M+, E）</span>
          <button class="text-button" type="button">删除</button>
        </div>
      `,
    )
    .join("");
}

function renderAnchorTabs() {
  dimensionTabs.innerHTML = dimensions
    .map(
      (dimension) => `
        <button class="subnav-tab" data-anchor-target="${dimension.id}" type="button">
          ${dimension.name}
        </button>
      `,
    )
    .join("");
  updateAnchorActiveState();
}

function renderIndicatorView() {
  indicatorView.innerHTML = dimensions
    .map(
      (dimension) => `
        <section class="card anchor-section" id="section-${dimension.id}" data-section-id="${dimension.id}">
          <div class="indicator-dimension-title">
            <div>
              <p class="eyebrow">Dimension</p>
              <h2>${dimension.name}（${dimension.weight}%）</h2>
            </div>
            <button class="secondary-button" type="button" data-open-group-modal="${dimension.id}">指标分组管理</button>
          </div>

          <div class="indicator-card">
            <div class="indicator-head">
              <span>指标名称</span>
              <span>权重</span>
              <span>评估方式</span>
              <span>评估角色</span>
              <span>评估规则</span>
              <span>评估标准</span>
              <span>操作</span>
            </div>
            ${dimension.groups
              .map(
                (group, groupIndex) => `
                  <div class="group-block">
                    <div class="group-title group-title-level-${group.level}">
                      <span>${group.level > 1 ? "└ " : ""}▾ ${group.name}</span>
                      <button type="button">层级 ${group.level}${group.parentId ? " · 已挂到上级" : ""}</button>
                    </div>
                    ${group.items
                      .map(
                        (item, itemIndex) => `
                          <div class="indicator-row draggable-row" draggable="true" data-drag-type="indicator" data-dimension-id="${dimension.id}" data-group-index="${groupIndex}" data-item-index="${itemIndex}">
                            <span class="drag-label"><span class="drag-handle">⋮⋮</span>${item.name}</span>
                            <input class="mini-input" type="text" value="${item.weight}%" />
                            <span>${item.method}</span>
                            <span>${item.role}</span>
                            <span>${item.rule}</span>
                            <span>${item.standard}</span>
                            <div class="indicator-actions">
                              <button class="action-link" type="button">编辑</button>
                              <button class="action-link" type="button">删除</button>
                            </div>
                          </div>
                        `,
                      )
                      .join("")}
                    <div class="group-footer">
                      <button class="link-button" type="button">＋ 新建指标</button>
                      <button class="link-button" type="button">↳ 从指标库添加</button>
                    </div>
                  </div>
                `,
              )
              .join("")}
          </div>
        </section>
      `,
    )
    .join("");
  updateAnchorActiveState();
}

function renderRuleGrid() {
  ruleGrid.innerHTML = gradeRules
    .map(
      (rule, index) => `
        <div class="rule-row">
          <div class="rule-boundary">
            <input class="rule-input" type="text" value="${rule.min}" ${index === 0 ? "disabled" : ""} />
            <span>≤ 得分 ${index === gradeRules.length - 1 ? "≤" : "<"}</span>
            <input class="rule-input" type="text" value="${rule.max}" ${index === gradeRules.length - 1 ? "disabled" : ""} />
          </div>
          <div class="rule-label">
            <span class="tag ${rule.className}">${rule.label}</span>
            <span>${rule.title}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderBandGrid() {
  bandGrid.innerHTML = gradeRules
    .map((rule, index) => {
      const backgroundMap = {
        "tag-f": "rgba(255, 217, 214, 0.44)",
        "tag-i": "rgba(255, 240, 184, 0.44)",
        "tag-m": "rgba(220, 231, 255, 0.52)",
        "tag-e": "rgba(217, 244, 210, 0.5)",
      };
      const symbol = index === gradeRules.length - 1 ? "≤" : "<";
      return `
        <div class="band-card" style="background:${backgroundMap[rule.className]}">
          <span class="tag ${rule.className}">${rule.label}</span>
          <strong>${rule.min} ≤ 得分 ${symbol} ${rule.max}</strong>
        </div>
      `;
    })
    .join("");
}

function renderTemplateMiniTable() {
  templateMiniTable.innerHTML = `
    <div class="template-mini-head">
      <span>维度</span>
      <span>指标</span>
      <span>显示</span>
      <span>必填</span>
    </div>
    ${dimensions
      .map((dimension, index) => {
        const firstItem = dimension.groups[0]?.items[0]?.name || "—";
        return `
          <div class="template-mini-row">
            <span>${dimension.name}</span>
            <span>${firstItem}</span>
            <span>
              <input type="checkbox" data-preview-toggle="visible" data-preview-index="${index}" ${dimension.preview.visible ? "checked" : ""} />
            </span>
            <span>
              <input type="checkbox" data-preview-toggle="required" data-preview-index="${index}" ${dimension.preview.required ? "checked" : ""} />
            </span>
          </div>
        `;
      })
      .join("")}
  `;
}

function renderPreviewDimensionTabs() {
  const visibleDimensions = getVisibleDimensions();
  currentPreviewDimension = getPreviewDimensionIndex();

  previewDimensionTabs.innerHTML = visibleDimensions
    .map(
      (dimension, index) => `
        <button class="preview-dim-tab ${index === currentPreviewDimension ? "is-active" : ""}" data-preview-dimension-index="${index}" type="button">
          ${dimension.name}
        </button>
      `,
    )
    .join("");
}

function renderPreviewSections() {
  const visibleDimensions = getVisibleDimensions();
  if (!visibleDimensions.length) {
    previewSections.innerHTML = `
      <div class="empty-state">
        <strong>当前没有可展示的指标</strong>
        <span>在左侧勾选“显示”后，右侧会立即恢复预览。</span>
      </div>
    `;
    return;
  }

  previewSections.innerHTML = visibleDimensions
    .map((dimension, index) => {
      const previewItem = dimension.groups[0]?.items[0];
      return `
        <div class="preview-section ${index !== currentPreviewDimension ? "is-muted" : ""}">
          <h2>${dimension.name}</h2>
          <div class="preview-item-title">
            <span class="preview-marker"></span>
            <span>${previewItem.name} ${dimension.preview.required ? '<span style="color:#ff5b57">*</span>' : ""}</span>
          </div>
          <div class="score-chips">
            ${[0, 1, 2, 3, 4, 5]
              .map((score) => `<button class="score-chip ${score === 4 ? "is-selected" : ""}" type="button">${score}</button>`)
              .join("")}
          </div>
          <div class="score-summary">
            <span>对应等级</span>
            <span class="tag tag-m">M+</span>
            <a href="#">查看规则</a>
          </div>
          <div class="rule-copy">
            0 (F)：提供的产品/服务完全不能满足项目需求，项目交付过程中出现重大问题，总体严重偏离项目预期且产生负面影响。<br />
            1 (I)：提供的产品/服务完全不能满足项目需求，项目交付过程中出现重大问题，总体结果不符合项目预期且相差较远。<br />
            2 (M-)：提供的产品/服务不能完全满足项目需求，项目交付过程中出现问题，总体结果不符合项目预期。<br />
            3 (M)：基于项目要求，提供满足业务需求的产品/服务，项目交付过程中有瑕疵或待改进的，但总体结果符合项目预期。<br />
            4 (M+)：基于项目要求，提供满足业务需求的产品/服务，并有符合项目预期的结果。<br />
            5 (E)：基于项目要求，提供高品质的产品/服务，且有高出预期的项目产出结果。
          </div>
          <a class="comment-link" href="#">💬 添加评论</a>
        </div>
      `;
    })
    .join("");
}

function renderGroupModal() {
  const dimension = dimensions.find((item) => item.id === groupModalDimensionId);
  if (!dimension) return;

  const topGroups = dimension.groups.filter((group) => !group.parentId);
  groupManagerList.innerHTML = topGroups
    .map((group) => {
      const children = dimension.groups.filter((item) => item.parentId === group.id);
      return `
        <div class="group-block-manager">
          <div class="group-manager-item">
            <div class="group-manager-title">
              <span class="drag-handle">⋮⋮</span>
              <input class="group-name-input" type="text" value="${group.name}" data-group-field="name" data-group-id="${group.id}" />
            </div>
            <div class="group-manager-tools">
              <span class="group-level-badge">一级分组</span>
              <div class="group-manager-actions">
                <button class="icon-text-button" type="button" data-group-action="add-child" data-group-id="${group.id}">＋</button>
                <button class="icon-text-button" type="button" data-group-action="delete" data-group-id="${group.id}">🗑</button>
              </div>
            </div>
          </div>
          ${
            children.length
              ? `
                <div class="group-child-list">
                  ${children
                    .map(
                      (child) => `
                        <div class="group-manager-item is-child">
                          <div class="group-manager-title">
                            <span class="drag-handle">⋮⋮</span>
                            <input class="group-name-input" type="text" value="${child.name}" data-group-field="name" data-group-id="${child.id}" />
                          </div>
                          <div class="group-manager-tools">
                            <span class="group-level-badge">二级分组</span>
                            <div class="group-manager-actions">
                              <button class="icon-text-button" type="button" data-group-action="delete" data-group-id="${child.id}">🗑</button>
                            </div>
                          </div>
                        </div>
                      `,
                    )
                    .join("")}
                </div>
              `
              : ""
          }
        </div>
      `;
    })
    .join("");
}

function openGroupModal(dimensionId) {
  groupModalDimensionId = dimensionId;
  renderGroupModal();
  groupModalBackdrop.classList.remove("is-hidden");
}

function closeModal() {
  groupModalBackdrop.classList.add("is-hidden");
}

function startPreviewResize() {
  previewPaneDragging = true;
  document.body.style.userSelect = "none";
}

function stopPreviewResize() {
  previewPaneDragging = false;
  document.body.style.userSelect = "";
}

function resizePreviewPane(clientX) {
  if (!previewPaneDragging || !previewLayout) return;
  const bounds = previewLayout.getBoundingClientRect();
  const nextWidth = Math.min(Math.max(clientX - bounds.left, 280), 520);
  previewLayout.style.gridTemplateColumns = `${nextWidth}px 10px minmax(0, 1fr)`;
}

function updateStepView(nextStep) {
  currentStep = nextStep;
  stepButtons.forEach((button, index) => {
    button.classList.toggle("is-active", index === currentStep);
  });
  screens.forEach((screen, index) => {
    screen.classList.toggle("is-active", index === currentStep);
  });
  prevButton.style.display = currentStep === 0 ? "none" : "inline-flex";
  nextButton.textContent = currentStep === stepButtons.length - 1 ? "提交" : "下一步";
}

function updateAnchorActiveState() {
  const sections = [...document.querySelectorAll(".anchor-section")];
  const tabs = [...document.querySelectorAll("[data-anchor-target]")];
  if (!sections.length) return;

  const offset = 120;
  let activeId = sections[0].dataset.sectionId;
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top - offset <= 0) {
      activeId = section.dataset.sectionId;
    }
  });

  tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.anchorTarget === activeId);
  });
}

function bindDragEvents() {
  document.querySelectorAll(".draggable-row").forEach((row) => {
    row.addEventListener("dragstart", () => {
      dragState = { ...row.dataset };
      row.classList.add("is-dragging");
    });

    row.addEventListener("dragend", () => {
      row.classList.remove("is-dragging");
      dragState = null;
      document.querySelectorAll(".drop-target").forEach((target) => target.classList.remove("drop-target"));
    });

    row.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (!dragState || dragState.dragType !== row.dataset.dragType) return;
      if (dragState.dragType === "indicator" && dragState.dimensionId !== row.dataset.dimensionId) return;
      if (dragState.dragType === "indicator" && dragState.groupIndex !== row.dataset.groupIndex) return;
      row.classList.add("drop-target");
    });

    row.addEventListener("dragleave", () => row.classList.remove("drop-target"));

    row.addEventListener("drop", (event) => {
      event.preventDefault();
      row.classList.remove("drop-target");
      if (!dragState || dragState.dragType !== row.dataset.dragType) return;

      if (dragState.dragType === "dimension") {
        moveItem(dimensions, Number(dragState.dimensionIndex), Number(row.dataset.dimensionIndex));
        renderAll();
        return;
      }

      const dimension = dimensions.find((item) => item.id === row.dataset.dimensionId);
      if (!dimension) return;
      const group = dimension.groups[Number(row.dataset.groupIndex)];
      moveItem(group.items, Number(dragState.itemIndex), Number(row.dataset.itemIndex));
      renderAll();
    });
  });
}

function renderAll() {
  renderDimensionRows();
  renderAnchorTabs();
  renderIndicatorView();
  renderRuleGrid();
  renderBandGrid();
  renderTemplateMiniTable();
  renderPreviewDimensionTabs();
  renderPreviewSections();
  bindDragEvents();
}

function attachEvents() {
  stepButtons.forEach((button, index) => {
    button.addEventListener("click", () => updateStepView(index));
  });

  prevButton.addEventListener("click", () => {
    if (currentStep > 0) updateStepView(currentStep - 1);
  });

  nextButton.addEventListener("click", () => {
    if (currentStep < stepButtons.length - 1) {
      updateStepView(currentStep + 1);
      return;
    }
    window.alert("模板已提交，当前为静态演示版本。");
  });

  dimensionTabs.addEventListener("click", (event) => {
    const target = event.target.closest("[data-anchor-target]");
    if (!target) return;
    document.getElementById(`section-${target.dataset.anchorTarget}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  indicatorView.addEventListener("click", (event) => {
    const modalTrigger = event.target.closest("[data-open-group-modal]");
    if (modalTrigger) openGroupModal(modalTrigger.dataset.openGroupModal);
  });

  templateMiniTable.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const index = Number(target.dataset.previewIndex);
    const field = target.dataset.previewToggle;
    if (Number.isNaN(index) || !field) return;
    dimensions[index].preview[field] = target.checked;
    if (!dimensions[index].preview.visible) {
      dimensions[index].preview.required = false;
    }
    renderTemplateMiniTable();
    renderPreviewDimensionTabs();
    renderPreviewSections();
  });

  previewDimensionTabs.addEventListener("click", (event) => {
    const target = event.target.closest("[data-preview-dimension-index]");
    if (!target) return;
    currentPreviewDimension = Number(target.dataset.previewDimensionIndex);
    renderPreviewDimensionTabs();
    renderPreviewSections();
  });

  closeGroupModal.addEventListener("click", closeModal);
  cancelGroupButton.addEventListener("click", closeModal);
  saveGroupButton.addEventListener("click", () => {
    renderIndicatorView();
    bindDragEvents();
    closeModal();
  });
  groupModalBackdrop.addEventListener("click", (event) => {
    if (event.target === groupModalBackdrop) closeModal();
  });

  addGroupButton.addEventListener("click", () => {
    const dimension = dimensions.find((item) => item.id === groupModalDimensionId);
    if (!dimension) return;
    dimension.groups.push({
      id: `${dimension.id}-group-${Date.now()}`,
      name: "新分组",
      level: 1,
      parentId: "",
      items: [],
    });
    renderGroupModal();
  });

  groupManagerList.addEventListener("input", (event) => {
    const target = event.target;
    const groupId = target.dataset.groupId;
    const field = target.dataset.groupField;
    const dimension = dimensions.find((item) => item.id === groupModalDimensionId);
    const group = dimension?.groups.find((item) => item.id === groupId);
    if (!group || !field) return;
    group[field] = target.value;
  });

  groupManagerList.addEventListener("click", (event) => {
    const target = event.target.closest("[data-group-action]");
    if (!target) return;
    const action = target.dataset.groupAction;
    const groupId = target.dataset.groupId;
    const dimension = dimensions.find((item) => item.id === groupModalDimensionId);
    const group = dimension?.groups.find((item) => item.id === groupId);
    if (!dimension || !group) return;

    if (action === "add-child") {
      if (group.level >= 2) return;
      dimension.groups.push({
        id: `${dimension.id}-group-${Date.now()}`,
        name: `${group.name}子分组`,
        level: 2,
        parentId: group.id,
        items: [],
      });
      renderGroupModal();
    }

    if (action === "delete") {
      dimension.groups = dimension.groups.filter((item) => item.id !== group.id && item.parentId !== group.id);
      renderGroupModal();
    }
  });

  previewResizer.addEventListener("mousedown", startPreviewResize);
  window.addEventListener("mousemove", (event) => resizePreviewPane(event.clientX));
  window.addEventListener("mouseup", stopPreviewResize);

  window.addEventListener("scroll", updateAnchorActiveState, { passive: true });
}

function init() {
  renderAll();
  updateStepView(0);
  attachEvents();
}

init();
