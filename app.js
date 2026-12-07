/* =========================================================
   PERSONAL FINANCE MANAGER
   app.js

   Features:
   - Month-wise LocalStorage
   - Daily Expense CRUD
   - Main Cost CRUD
   - Debt / Loan CRUD
   - Income CRUD
   - Search / Filters
   - Monthly Analytics
   - Responsive navigation
   - JSON Backup / Restore
   - Monthly PDF export
   - Reset month / Reset all
   - Custom category
========================================================= */

(() => {
  "use strict";

  /* =========================================================
     CONFIG
  ========================================================= */

  const STORAGE_KEY = "personalFinanceManager_v2";
  const STORAGE_VERSION = 2;
  const THEME_KEY = "pfm_theme_preference";

  const DEFAULT_DAILY_CATEGORIES = [
    "Food",
    "Transport",
    "Shopping",
    "Medicine/Health",
    "Entertainment",
    "Education",
    "Personal",
    "Mobile/Recharge",
    "Other"
  ];

  const DEFAULT_MAIN_COST_CATEGORIES = [
    "Mess Rent",
    "Khala Bill",
    "WiFi",
    "Pani",
    "Electricity",
    "Gas",
    "Semester/Credit Fee",
    "Tour/Event"
  ];

  const ANALYTICS_PALETTE = [
    "#8fe996",
    "#ff635b",
    "#a8c1c5",
    "#46c96a",
    "#ff8c86",
    "#6b9299",
    "#22c55e",
    "#38bdf8",
    "#fb7185",
    "#475569"
  ];

  const PAGE_TITLES = {
    dashboard: "Dashboard",
    daily: "Daily Expense",
    "main-cost": "Main Cost",
    debt: "Debt / Loan",
    income: "Income",
    analytics: "Analytics",
    report: "Report & Backup"
  };


  /* =========================================================
     DOM HELPERS
  ========================================================= */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


  /* =========================================================
     DOM REFERENCES
  ========================================================= */

  const dom = {
    pageTitle: $("#pageTitle"),

    monthPicker: $("#monthPicker"),
    previousMonthBtn: $("#previousMonthBtn"),
    nextMonthBtn: $("#nextMonthBtn"),

    topQuickAddBtn: $("#topQuickAddBtn"),
    topbarPdfBtn: $("#topbarPdfBtn"),
    themeToggleBtn: $("#themeToggleBtn"),
    mobileQuickAddBtn: $("#mobileQuickAddBtn"),

    mobileMoreBtn: $("#mobileMoreBtn"),
    mobileMoreMenu: $("#mobileMoreMenu"),
    closeMobileMoreBtn: $("#closeMobileMoreBtn"),

    dashboardMonthTitle: $("#dashboardMonthTitle"),
    dashboardPdfBtn: $("#dashboardPdfBtn"),
    heroQuickAddBtn: $("#heroQuickAddBtn"),
    heroNetCashflow: $("#heroNetCashflow"),
    heroCashflowBadge: $("#heroCashflowBadge"),
    heroSpendBreakdown: $("#heroSpendBreakdown"),

    summaryTotalExpense: $("#summaryTotalExpense"),
    summaryDailyExpense: $("#summaryDailyExpense"),
    summaryMainCost: $("#summaryMainCost"),
    summaryAverageDaily: $("#summaryAverageDaily"),
    summaryIncome: $("#summaryIncome"),
    summaryReceivable: $("#summaryReceivable"),
    summaryPayable: $("#summaryPayable"),

    dailyChartTotalBadge: $("#dailyChartTotalBadge"),
    dashboardDailyChart: $("#dashboardDailyChart"),

    highestSpendDay: $("#highestSpendDay"),
    highestSpendAmount: $("#highestSpendAmount"),
    topDailyCategory: $("#topDailyCategory"),
    totalTransactionCount: $("#totalTransactionCount"),

    dashboardRecentTransactions: $("#dashboardRecentTransactions"),
    dashboardRecentEmpty: $("#dashboardRecentEmpty"),

    openDailyExpenseModalBtn: $("#openDailyExpenseModalBtn"),
    manageDailyOptionsBtn: $("#manageDailyOptionsBtn"),
    dailyPageTotal: $("#dailyPageTotal"),
    dailyPageCount: $("#dailyPageCount"),
    dailyPageTopCategory: $("#dailyPageTopCategory"),

    dailySearchInput: $("#dailySearchInput"),
    dailyCategoryFilter: $("#dailyCategoryFilter"),
    dailyDateFilter: $("#dailyDateFilter"),
    clearDailyFiltersBtn: $("#clearDailyFiltersBtn"),

    dailyExpenseList: $("#dailyExpenseList"),
    dailyExpenseEmpty: $("#dailyExpenseEmpty"),

    openMainCostModalBtn: $("#openMainCostModalBtn"),
    manageMainOptionsBtn: $("#manageMainOptionsBtn"),
    mainCostPageTotal: $("#mainCostPageTotal"),
    mainCostPageCount: $("#mainCostPageCount"),
    highestMainCost: $("#highestMainCost"),
    mainCostList: $("#mainCostList"),
    mainCostEmpty: $("#mainCostEmpty"),

    openDebtModalBtn: $("#openDebtModalBtn"),
    debtReceivableTotal: $("#debtReceivableTotal"),
    debtPayableTotal: $("#debtPayableTotal"),
    receivableList: $("#receivableList"),
    receivableEmpty: $("#receivableEmpty"),
    payableList: $("#payableList"),
    payableEmpty: $("#payableEmpty"),

    openIncomeModalBtn: $("#openIncomeModalBtn"),
    incomePageTotal: $("#incomePageTotal"),
    incomeList: $("#incomeList"),
    incomeEmpty: $("#incomeEmpty"),

    analyticsDailyChart: $("#analyticsDailyChart"),
    mainVsDailyChart: $("#mainVsDailyChart"),
    categoryAnalysisList: $("#categoryAnalysisList"),
    mainCostAnalysisList: $("#mainCostAnalysisList"),

    downloadPdfBtn: $("#downloadPdfBtn"),
    printPdfBtn: $("#printPdfBtn"),
    printReportSheet: $("#printReportSheet"),
    exportBackupBtn: $("#exportBackupBtn"),
    importBackupBtn: $("#importBackupBtn"),
    importBackupInput: $("#importBackupInput"),
    resetCurrentMonthBtn: $("#resetCurrentMonthBtn"),
    resetAllDataBtn: $("#resetAllDataBtn"),

    dailyExpenseModal: $("#dailyExpenseModal"),
    dailyExpenseModalTitle: $("#dailyExpenseModalTitle"),
    dailyExpenseForm: $("#dailyExpenseForm"),
    dailyExpenseEditId: $("#dailyExpenseEditId"),
    dailyExpenseDate: $("#dailyExpenseDate"),
    dailyExpenseAmount: $("#dailyExpenseAmount"),
    dailyExpenseCategory: $("#dailyExpenseCategory"),
    quickAddDailyOptionBtn: $("#quickAddDailyOptionBtn"),
    customDailyCategoryWrap: $("#customDailyCategoryWrap"),
    customDailyCategory: $("#customDailyCategory"),
    saveCustomDailyOptionBtn: $("#saveCustomDailyOptionBtn"),
    dailyExpenseNote: $("#dailyExpenseNote"),

    mainCostModal: $("#mainCostModal"),
    mainCostModalTitle: $("#mainCostModalTitle"),
    mainCostForm: $("#mainCostForm"),
    mainCostEditId: $("#mainCostEditId"),
    mainCostCategory: $("#mainCostCategory"),
    quickAddMainOptionBtn: $("#quickAddMainOptionBtn"),
    customMainCategoryWrap: $("#customMainCategoryWrap"),
    customMainCategory: $("#customMainCategory"),
    saveCustomMainOptionBtn: $("#saveCustomMainOptionBtn"),
    mainCostDate: $("#mainCostDate"),
    mainCostAmount: $("#mainCostAmount"),
    mainCostNote: $("#mainCostNote"),

    optionsManagerModal: $("#optionsManagerModal"),
    optionsManagerKicker: $("#optionsManagerKicker"),
    optionsManagerTitle: $("#optionsManagerTitle"),
    optionsManagerForm: $("#optionsManagerForm"),
    optionsManagerType: $("#optionsManagerType"),
    optionsManagerInput: $("#optionsManagerInput"),
    optionsManagerList: $("#optionsManagerList"),
    resetOptionsDefaultsBtn: $("#resetOptionsDefaultsBtn"),

    debtModal: $("#debtModal"),
    debtModalTitle: $("#debtModalTitle"),
    debtForm: $("#debtForm"),
    debtEditId: $("#debtEditId"),
    debtType: $("#debtType"),
    debtPerson: $("#debtPerson"),
    debtDate: $("#debtDate"),
    debtAmount: $("#debtAmount"),
    debtStatus: $("#debtStatus"),
    debtNote: $("#debtNote"),

    incomeModal: $("#incomeModal"),
    incomeModalTitle: $("#incomeModalTitle"),
    incomeForm: $("#incomeForm"),
    incomeEditId: $("#incomeEditId"),
    incomeDate: $("#incomeDate"),
    incomeAmount: $("#incomeAmount"),
    incomeSource: $("#incomeSource"),
    incomeNote: $("#incomeNote"),

    confirmModal: $("#confirmModal"),
    confirmTitle: $("#confirmTitle"),
    confirmMessage: $("#confirmMessage"),
    confirmCancelBtn: $("#confirmCancelBtn"),
    confirmActionBtn: $("#confirmActionBtn"),

    toastContainer: $("#toastContainer")
  };


  /* =========================================================
     BASIC UTILITIES
  ========================================================= */

  function createId() {
    if (
      window.crypto &&
      typeof window.crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }

    return (
      Date.now().toString(36) +
      Math.random().toString(36).slice(2, 10)
    );
  }


  function getTodayString() {
    const date = new Date();

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }


  function getCurrentMonthKey() {
    return getTodayString().slice(0, 7);
  }


  function getMonthName(monthKey) {
    if (!monthKey) return "";

    const [year, month] =
      monthKey.split("-").map(Number);

    const date =
      new Date(year, month - 1, 1);

    return date.toLocaleDateString(
      "en-US",
      {
        month: "long",
        year: "numeric"
      }
    );
  }


  function getDaysInMonth(monthKey) {
    const [year, month] =
      monthKey.split("-").map(Number);

    return new Date(
      year,
      month,
      0
    ).getDate();
  }


  function getMonthBounds(monthKey) {
    const days =
      getDaysInMonth(monthKey);

    return {
      min: `${monthKey}-01`,
      max: `${monthKey}-${String(days).padStart(2, "0")}`
    };
  }


  function getDefaultDateForSelectedMonth() {
    const today =
      getTodayString();

    if (
      today.startsWith(
        state.selectedMonth
      )
    ) {
      return today;
    }

    return `${state.selectedMonth}-01`;
  }


  function formatDate(dateString) {
    if (!dateString) return "—";

    const date =
      new Date(
        `${dateString}T00:00:00`
      );

    if (
      Number.isNaN(date.getTime())
    ) {
      return dateString;
    }

    return date.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  }


  function formatShortDate(dateString) {
    if (!dateString) return "—";

    const date =
      new Date(
        `${dateString}T00:00:00`
      );

    return date.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short"
      }
    );
  }


  function formatMoney(value) {
    const amount =
      Number(value) || 0;

    return (
      "৳" +
      amount.toLocaleString(
        "en-BD",
        {
          minimumFractionDigits:
            Number.isInteger(amount)
              ? 0
              : 2,

          maximumFractionDigits: 2
        }
      )
    );
  }


  function sumAmounts(items) {
    return items.reduce(
      (total, item) =>
        total +
        (Number(item.amount) || 0),
      0
    );
  }


  function escapeHTML(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }


  function sortByNewest(items) {
    return [...items].sort(
      (a, b) => {
        const dateCompare =
          String(b.date || "")
            .localeCompare(
              String(a.date || "")
            );

        if (dateCompare !== 0) {
          return dateCompare;
        }

        return String(
          b.createdAt || ""
        ).localeCompare(
          String(a.createdAt || "")
        );
      }
    );
  }


  function isValidPositiveAmount(value) {
    const number =
      Number(value);

    return (
      Number.isFinite(number) &&
      number > 0
    );
  }


  function ensureDateInsideMonth(
    dateString
  ) {
    return Boolean(
      dateString &&
      dateString.startsWith(
        `${state.selectedMonth}-`
      )
    );
  }


  /* =========================================================
     DATA STRUCTURE
  ========================================================= */

  function createEmptyMonth() {
    return {
      dailyExpenses: [],
      mainCosts: [],
      debts: [],
      incomes: []
    };
  }


  function normalizeCategoryList(list, defaults) {
    if (!Array.isArray(list) || !list.length) {
      return [...defaults];
    }

    const seen = new Set();
    const cleaned = [];

    list.forEach(item => {
      const name = String(item || "").trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      cleaned.push(name);
    });

    return cleaned.length ? cleaned : [...defaults];
  }


  function createDefaultStore() {
    return {
      version: STORAGE_VERSION,
      selectedMonth:
        getCurrentMonthKey(),
      dailyCategories: [
        ...DEFAULT_DAILY_CATEGORIES
      ],
      mainCostCategories: [
        ...DEFAULT_MAIN_COST_CATEGORIES
      ],
      months: {}
    };
  }


  function normalizeMonthData(month) {
    const input =
      month &&
      typeof month === "object"
        ? month
        : {};

    return {
      dailyExpenses:
        Array.isArray(
          input.dailyExpenses
        )
          ? input.dailyExpenses
          : [],

      mainCosts:
        Array.isArray(
          input.mainCosts
        )
          ? input.mainCosts
          : [],

      debts:
        Array.isArray(
          input.debts
        )
          ? input.debts
          : [],

      incomes:
        Array.isArray(
          input.incomes
        )
          ? input.incomes
          : []
    };
  }


  function normalizeStore(raw) {
    const fallback =
      createDefaultStore();

    if (
      !raw ||
      typeof raw !== "object"
    ) {
      return fallback;
    }

    const normalized = {
      version: STORAGE_VERSION,

      selectedMonth:
        /^\d{4}-\d{2}$/.test(
          raw.selectedMonth || ""
        )
          ? raw.selectedMonth
          : getCurrentMonthKey(),

      dailyCategories:
        normalizeCategoryList(
          raw.dailyCategories,
          DEFAULT_DAILY_CATEGORIES
        ),

      mainCostCategories:
        normalizeCategoryList(
          raw.mainCostCategories,
          DEFAULT_MAIN_COST_CATEGORIES
        ),

      months: {}
    };

    if (
      raw.months &&
      typeof raw.months === "object"
    ) {
      Object.entries(
        raw.months
      ).forEach(
        ([monthKey, monthData]) => {
          if (
            /^\d{4}-\d{2}$/.test(
              monthKey
            )
          ) {
            normalized.months[
              monthKey
            ] =
              normalizeMonthData(
                monthData
              );
          }
        }
      );
    }

    return normalized;
  }


  function loadStore() {
    try {
      const saved =
        localStorage.getItem(
          STORAGE_KEY
        );

      if (!saved) {
        return createDefaultStore();
      }

      return normalizeStore(
        JSON.parse(saved)
      );
    } catch (error) {
      console.error(
        "Storage load failed:",
        error
      );

      return createDefaultStore();
    }
  }


  let state = loadStore();


  function saveStore() {
    try {
      state.version =
        STORAGE_VERSION;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
      );

      return true;
    } catch (error) {
      console.error(
        "Storage save failed:",
        error
      );

      showToast(
        "Could not save data. Browser storage may be full.",
        "error"
      );

      return false;
    }
  }


  function getCurrentMonthData() {
    if (
      !state.months[
        state.selectedMonth
      ]
    ) {
      state.months[
        state.selectedMonth
      ] = createEmptyMonth();
    }

    return state.months[
      state.selectedMonth
    ];
  }


  /* =========================================================
     TOAST
  ========================================================= */

  function showToast(
    message,
    type = "success"
  ) {
    if (!dom.toastContainer) return;

    const toast =
      document.createElement("div");

    toast.className =
      `toast ${type}`;

    toast.textContent =
      message;

    dom.toastContainer.appendChild(
      toast
    );

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform =
        "translateY(-8px)";
    }, 2800);

    setTimeout(() => {
      toast.remove();
    }, 3200);
  }


  /* =========================================================
     MODALS
  ========================================================= */

  function updateBodyLock() {
    const hasOpenModal =
      Boolean(
        document.querySelector(
          ".modal.open"
        )
      );

    const moreOpen =
      dom.mobileMoreMenu?.classList
        .contains("open");

    document.body.classList.toggle(
      "modal-open",
      hasOpenModal || moreOpen
    );
  }


  function openModal(modal) {
    if (!modal) return;

    modal.classList.add("open");
    modal.setAttribute(
      "aria-hidden",
      "false"
    );

    updateBodyLock();
  }


  function closeModal(modal) {
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute(
      "aria-hidden",
      "true"
    );

    updateBodyLock();
  }


  $$("[data-close-modal]").forEach(
    button => {
      button.addEventListener(
        "click",
        () => {
          const modal =
            button.closest(".modal");

          closeModal(modal);
        }
      );
    }
  );


  document.addEventListener(
    "keydown",
    event => {
      if (event.key !== "Escape") {
        return;
      }

      const openModalElement =
        document.querySelector(
          ".modal.open"
        );

      if (openModalElement) {
        closeModal(
          openModalElement
        );
      }

      closeMobileMoreMenu();
    }
  );


  /* =========================================================
     CONFIRM DIALOG
  ========================================================= */

  let confirmCallback = null;


  function askConfirmation({
    title = "Are you sure?",
    message =
      "This action cannot be undone.",
    confirmText = "Confirm",
    onConfirm
  }) {
    dom.confirmTitle.textContent =
      title;

    dom.confirmMessage.textContent =
      message;

    dom.confirmActionBtn.textContent =
      confirmText;

    confirmCallback =
      typeof onConfirm === "function"
        ? onConfirm
        : null;

    openModal(dom.confirmModal);
  }


  dom.confirmCancelBtn.addEventListener(
    "click",
    () => {
      confirmCallback = null;
      closeModal(dom.confirmModal);
    }
  );


  dom.confirmActionBtn.addEventListener(
    "click",
    () => {
      const callback =
        confirmCallback;

      confirmCallback = null;

      closeModal(dom.confirmModal);

      if (callback) {
        callback();
      }
    }
  );


  /* =========================================================
     NAVIGATION
  ========================================================= */

  function navigateTo(page) {
    if (!PAGE_TITLES[page]) {
      page = "dashboard";
    }

    $$(".page-section").forEach(
      section => {
        section.classList.toggle(
          "active",
          section.dataset.page === page
        );
      }
    );

    $$("[data-page-target]").forEach(
      button => {
        button.classList.toggle(
          "active",
          button.dataset.pageTarget ===
            page
        );
      }
    );

    if (dom.mobileMoreBtn) {
      const morePages = [
        "debt",
        "income",
        "analytics",
        "report"
      ];
      dom.mobileMoreBtn.classList.toggle(
        "active",
        morePages.includes(page)
      );
    }

    dom.pageTitle.textContent =
      PAGE_TITLES[page];

    closeMobileMoreMenu();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    if (page === "analytics") {
      renderAnalytics();
    }
  }


  $$("[data-page-target]").forEach(
    button => {
      button.addEventListener(
        "click",
        () => {
          navigateTo(
            button.dataset.pageTarget
          );
        }
      );
    }
  );


  /* =========================================================
     MOBILE MORE MENU
  ========================================================= */

  function openMobileMoreMenu() {
    dom.mobileMoreMenu.classList.add(
      "open"
    );

    dom.mobileMoreMenu.setAttribute(
      "aria-hidden",
      "false"
    );

    updateBodyLock();
  }


  function closeMobileMoreMenu() {
    if (!dom.mobileMoreMenu) {
      return;
    }

    dom.mobileMoreMenu.classList.remove(
      "open"
    );

    dom.mobileMoreMenu.setAttribute(
      "aria-hidden",
      "true"
    );

    updateBodyLock();
  }


  dom.mobileMoreBtn.addEventListener(
    "click",
    openMobileMoreMenu
  );


  dom.closeMobileMoreBtn.addEventListener(
    "click",
    closeMobileMoreMenu
  );


  dom.mobileMoreMenu.addEventListener(
    "click",
    event => {
      if (
        event.target ===
        dom.mobileMoreMenu
      ) {
        closeMobileMoreMenu();
      }
    }
  );


  /* =========================================================
     MONTH SWITCHING
  ========================================================= */

  function setSelectedMonth(
    monthKey
  ) {
    if (
      !/^\d{4}-\d{2}$/.test(
        monthKey || ""
      )
    ) {
      return;
    }

    state.selectedMonth =
      monthKey;

    state.months[monthKey] =
      state.months[monthKey] ||
      createEmptyMonth();

    dom.monthPicker.value =
      monthKey;

    state.selectedMonth =
      monthKey;

    dom.dailyDateFilter.value = "";

    updateDateInputLimits();

    saveStore();
    renderAll();
  }


  function shiftMonth(amount) {
    const [year, month] =
      state.selectedMonth
        .split("-")
        .map(Number);

    const date =
      new Date(
        year,
        month - 1 + amount,
        1
      );

    const newKey =
      `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

    setSelectedMonth(newKey);
  }


  dom.monthPicker.addEventListener(
    "change",
    () => {
      if (
        dom.monthPicker.value
      ) {
        setSelectedMonth(
          dom.monthPicker.value
        );
      }
    }
  );


  dom.previousMonthBtn.addEventListener(
    "click",
    () => shiftMonth(-1)
  );


  dom.nextMonthBtn.addEventListener(
    "click",
    () => shiftMonth(1)
  );


  /* =========================================================
     DATE INPUT LIMITS
  ========================================================= */

  function updateDateInputLimits() {
    const bounds =
      getMonthBounds(
        state.selectedMonth
      );

    [
      dom.dailyExpenseDate,
      dom.mainCostDate,
      dom.debtDate,
      dom.incomeDate
    ].forEach(input => {
      input.min = bounds.min;
      input.max = bounds.max;
    });

    dom.dailyDateFilter.min =
      bounds.min;

    dom.dailyDateFilter.max =
      bounds.max;
  }


  /* =========================================================
     CUSTOM CATEGORY / OPTION MANAGER
  ========================================================= */

  function getCategoryOptions(type) {
    return type === "main"
      ? state.mainCostCategories
      : state.dailyCategories;
  }


  function populateCategorySelect(
    selectEl,
    options,
    placeholder,
    extraValue = ""
  ) {
    const list = [...options];
    if (
      extraValue &&
      extraValue !== "__custom__" &&
      !list.includes(extraValue)
    ) {
      list.push(extraValue);
    }

    selectEl.innerHTML =
      `<option value="">${escapeHTML(
        placeholder
      )}</option>` +
      list
        .map(
          opt =>
            `<option value="${escapeHTML(
              opt
            )}">${escapeHTML(opt)}</option>`
        )
        .join("") +
      `<option value="__custom__">+ Create New Option</option>`;
  }


  function refreshOptionSelects(
    dailyExtra = "",
    mainExtra = ""
  ) {
    populateCategorySelect(
      dom.dailyExpenseCategory,
      state.dailyCategories,
      "Select category",
      dailyExtra
    );

    populateCategorySelect(
      dom.mainCostCategory,
      state.mainCostCategories,
      "Select cost type",
      mainExtra
    );
  }


  function addCategoryOption(type, rawName) {
    const name = String(rawName || "").trim();
    if (!name) return null;

    const list =
      type === "main"
        ? state.mainCostCategories
        : state.dailyCategories;

    const existing = list.find(
      item =>
        item.toLowerCase() ===
        name.toLowerCase()
    );

    if (existing) {
      return existing;
    }

    list.push(name);
    saveStore();
    refreshOptionSelects();
    updateCategoryFilter();
    return name;
  }


  function removeCategoryOption(type, name) {
    const list =
      type === "main"
        ? state.mainCostCategories
        : state.dailyCategories;

    if (list.length <= 1) {
      showToast(
        "Keep at least one option.",
        "error"
      );
      return;
    }

    const next = list.filter(
      item => item !== name
    );

    if (type === "main") {
      state.mainCostCategories = next;
    } else {
      state.dailyCategories = next;
    }

    saveStore();
    refreshOptionSelects();
    updateCategoryFilter();
    renderOptionsManagerList(type);
    showToast(`Removed "${name}".`);
  }


  function renderOptionsManagerList(type) {
    const options =
      getCategoryOptions(type);

    dom.optionsManagerList.innerHTML =
      options
        .map(
          name => `
            <div class="option-chip-row">
              <span class="option-chip-name">${escapeHTML(
                name
              )}</span>
              <button
                class="option-delete-btn"
                type="button"
                data-remove-option="${escapeHTML(
                  name
                )}"
                aria-label="Remove ${escapeHTML(
                  name
                )}"
                title="Remove option"
              >
                ×
              </button>
            </div>
          `
        )
        .join("");
  }


  function openOptionsManager(type) {
    dom.optionsManagerType.value = type;
    dom.optionsManagerKicker.textContent =
      type === "main"
        ? "MAIN COST OPTIONS"
        : "DAILY COST OPTIONS";
    dom.optionsManagerTitle.textContent =
      type === "main"
        ? "Manage Main Cost Options"
        : "Manage Daily Cost Options";
    dom.optionsManagerInput.value = "";
    dom.optionsManagerInput.placeholder =
      type === "main"
        ? "e.g. Gym, Tuition, Maid"
        : "e.g. Snacks, Coffee, Laundry";

    renderOptionsManagerList(type);
    openModal(dom.optionsManagerModal);

    setTimeout(() => {
      dom.optionsManagerInput.focus();
    }, 100);
  }


  dom.manageDailyOptionsBtn.addEventListener(
    "click",
    () => openOptionsManager("daily")
  );

  dom.manageMainOptionsBtn.addEventListener(
    "click",
    () => openOptionsManager("main")
  );

  dom.optionsManagerForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();
      const type =
        dom.optionsManagerType.value === "main"
          ? "main"
          : "daily";
      const raw =
        dom.optionsManagerInput.value.trim();

      if (!raw) return;

      const list = getCategoryOptions(type);
      const alreadyExists = list.some(
        item =>
          item.toLowerCase() ===
          raw.toLowerCase()
      );

      const added = addCategoryOption(
        type,
        raw
      );

      if (added) {
        dom.optionsManagerInput.value = "";
        renderOptionsManagerList(type);
        showToast(
          alreadyExists
            ? `"${added}" already exists.`
            : `Option "${added}" created.`
        );
      }
    }
  );

  dom.optionsManagerList.addEventListener(
    "click",
    event => {
      const btn = event.target.closest(
        "[data-remove-option]"
      );
      if (!btn) return;
      const type =
        dom.optionsManagerType.value === "main"
          ? "main"
          : "daily";
      const name = btn.getAttribute(
        "data-remove-option"
      );
      if (name) {
        removeCategoryOption(type, name);
      }
    }
  );

  dom.resetOptionsDefaultsBtn.addEventListener(
    "click",
    () => {
      const type =
        dom.optionsManagerType.value === "main"
          ? "main"
          : "daily";

      if (type === "main") {
        state.mainCostCategories = [
          ...DEFAULT_MAIN_COST_CATEGORIES
        ];
      } else {
        state.dailyCategories = [
          ...DEFAULT_DAILY_CATEGORIES
        ];
      }

      saveStore();
      refreshOptionSelects();
      updateCategoryFilter();
      renderOptionsManagerList(type);
      showToast("Default options restored.");
    }
  );


  /* =========================================================
     DAILY EXPENSE FORM
  ========================================================= */

  function resetDailyExpenseForm() {
    dom.dailyExpenseForm.reset();

    dom.dailyExpenseEditId.value =
      "";

    dom.dailyExpenseDate.value =
      getDefaultDateForSelectedMonth();

    refreshOptionSelects();

    dom.customDailyCategoryWrap.classList.add(
      "hidden"
    );

    dom.customDailyCategory.value =
      "";

    dom.dailyExpenseModalTitle.textContent =
      "Add Expense";
  }


  function openDailyExpenseForm(
    expense = null
  ) {
    resetDailyExpenseForm();

    if (expense) {
      refreshOptionSelects(
        expense.category || "",
        ""
      );

      dom.dailyExpenseEditId.value =
        expense.id;

      dom.dailyExpenseDate.value =
        expense.date;

      dom.dailyExpenseAmount.value =
        expense.amount;

      dom.dailyExpenseCategory.value =
        expense.category || "";

      dom.dailyExpenseNote.value =
        expense.note || "";

      dom.dailyExpenseModalTitle.textContent =
        "Edit Expense";
    }

    openModal(
      dom.dailyExpenseModal
    );

    setTimeout(() => {
      dom.dailyExpenseAmount.focus();
    }, 100);
  }


  dom.openDailyExpenseModalBtn.addEventListener(
    "click",
    () => openDailyExpenseForm()
  );


  dom.topQuickAddBtn.addEventListener(
    "click",
    () => openDailyExpenseForm()
  );


  dom.mobileQuickAddBtn.addEventListener(
    "click",
    () => openDailyExpenseForm()
  );

  if (dom.heroQuickAddBtn) {
    dom.heroQuickAddBtn.addEventListener(
      "click",
      () => openDailyExpenseForm()
    );
  }


  function toggleInlineCustomOption(
    wrapEl,
    inputEl,
    show
  ) {
    wrapEl.classList.toggle("hidden", !show);
    if (show) {
      inputEl.focus();
    }
  }


  dom.quickAddDailyOptionBtn.addEventListener(
    "click",
    () => {
      const isHidden =
        dom.customDailyCategoryWrap.classList.contains(
          "hidden"
        );
      if (isHidden) {
        dom.dailyExpenseCategory.value =
          "__custom__";
      }
      toggleInlineCustomOption(
        dom.customDailyCategoryWrap,
        dom.customDailyCategory,
        isHidden
      );
    }
  );


  dom.saveCustomDailyOptionBtn.addEventListener(
    "click",
    () => {
      const created = addCategoryOption(
        "daily",
        dom.customDailyCategory.value
      );
      if (!created) {
        showToast(
          "Enter an option name first.",
          "error"
        );
        dom.customDailyCategory.focus();
        return;
      }
      dom.dailyExpenseCategory.value =
        created;
      dom.customDailyCategory.value = "";
      dom.customDailyCategoryWrap.classList.add(
        "hidden"
      );
      showToast(
        `Daily option "${created}" added.`
      );
    }
  );

  dom.customDailyCategory.addEventListener(
    "keydown",
    event => {
      if (event.key === "Enter") {
        event.preventDefault();
        dom.saveCustomDailyOptionBtn.click();
      }
    }
  );


  dom.dailyExpenseCategory.addEventListener(
    "change",
    () => {
      const custom =
        dom.dailyExpenseCategory.value ===
        "__custom__";

      toggleInlineCustomOption(
        dom.customDailyCategoryWrap,
        dom.customDailyCategory,
        custom
      );
    }
  );


  dom.dailyExpenseForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();

      const amount =
        Number(
          dom.dailyExpenseAmount.value
        );

      const date =
        dom.dailyExpenseDate.value;

      let category =
        dom.dailyExpenseCategory.value;

      if (
        category === "__custom__"
      ) {
        const created = addCategoryOption(
          "daily",
          dom.customDailyCategory.value
        );

        if (!created) {
          showToast(
            "Please enter a custom option name.",
            "error"
          );

          dom.customDailyCategory.focus();
          return;
        }

        category = created;
      }

      if (
        !isValidPositiveAmount(
          amount
        )
      ) {
        showToast(
          "Please enter a valid amount.",
          "error"
        );

        return;
      }

      if (
        !ensureDateInsideMonth(
          date
        )
      ) {
        showToast(
          `Date must be inside ${getMonthName(
            state.selectedMonth
          )}.`,
          "error"
        );

        return;
      }

      if (!category) {
        showToast(
          "Please select a category.",
          "error"
        );

        return;
      }

      const monthData =
        getCurrentMonthData();

      const editId =
        dom.dailyExpenseEditId.value;

      if (editId) {
        const index =
          monthData.dailyExpenses
            .findIndex(
              item =>
                item.id === editId
            );

        if (index !== -1) {
          monthData.dailyExpenses[
            index
          ] = {
            ...monthData
              .dailyExpenses[index],

            date,
            amount,
            category,
            note:
              dom.dailyExpenseNote
                .value.trim(),

            updatedAt:
              new Date().toISOString()
          };
        }

        showToast(
          "Expense updated successfully."
        );
      } else {
        monthData.dailyExpenses.push({
          id: createId(),
          date,
          amount,
          category,
          note:
            dom.dailyExpenseNote
              .value.trim(),
          createdAt:
            new Date().toISOString()
        });

        showToast(
          "Expense saved successfully."
        );
      }

      saveStore();
      closeModal(
        dom.dailyExpenseModal
      );

      renderAll();
    }
  );


  /* =========================================================
     MAIN COST FORM
  ========================================================= */

  function resetMainCostForm() {
    dom.mainCostForm.reset();

    dom.mainCostEditId.value =
      "";

    dom.mainCostDate.value =
      getDefaultDateForSelectedMonth();

    refreshOptionSelects();

    dom.customMainCategoryWrap.classList.add(
      "hidden"
    );

    dom.customMainCategory.value =
      "";

    dom.mainCostModalTitle.textContent =
      "Add Main Cost";
  }


  function openMainCostForm(
    item = null
  ) {
    resetMainCostForm();

    if (item) {
      refreshOptionSelects(
        "",
        item.category || ""
      );

      dom.mainCostEditId.value =
        item.id;

      dom.mainCostCategory.value =
        item.category;

      dom.mainCostDate.value =
        item.date;

      dom.mainCostAmount.value =
        item.amount;

      dom.mainCostNote.value =
        item.note || "";

      dom.mainCostModalTitle.textContent =
        "Edit Main Cost";
    }

    openModal(dom.mainCostModal);

    setTimeout(() => {
      if (item) {
        dom.mainCostAmount.focus();
      } else {
        dom.mainCostCategory.focus();
      }
    }, 100);
  }


  dom.openMainCostModalBtn.addEventListener(
    "click",
    () => openMainCostForm()
  );


  dom.quickAddMainOptionBtn.addEventListener(
    "click",
    () => {
      const isHidden =
        dom.customMainCategoryWrap.classList.contains(
          "hidden"
        );
      if (isHidden) {
        dom.mainCostCategory.value =
          "__custom__";
      }
      toggleInlineCustomOption(
        dom.customMainCategoryWrap,
        dom.customMainCategory,
        isHidden
      );
    }
  );


  dom.saveCustomMainOptionBtn.addEventListener(
    "click",
    () => {
      const created = addCategoryOption(
        "main",
        dom.customMainCategory.value
      );
      if (!created) {
        showToast(
          "Enter an option name first.",
          "error"
        );
        dom.customMainCategory.focus();
        return;
      }
      dom.mainCostCategory.value =
        created;
      dom.customMainCategory.value = "";
      dom.customMainCategoryWrap.classList.add(
        "hidden"
      );
      showToast(
        `Main cost option "${created}" added.`
      );
    }
  );

  dom.customMainCategory.addEventListener(
    "keydown",
    event => {
      if (event.key === "Enter") {
        event.preventDefault();
        dom.saveCustomMainOptionBtn.click();
      }
    }
  );


  dom.mainCostCategory.addEventListener(
    "change",
    () => {
      const custom =
        dom.mainCostCategory.value ===
        "__custom__";

      toggleInlineCustomOption(
        dom.customMainCategoryWrap,
        dom.customMainCategory,
        custom
      );
    }
  );


  dom.mainCostForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();

      const amount =
        Number(
          dom.mainCostAmount.value
        );

      let category =
        dom.mainCostCategory.value;

      if (category === "__custom__") {
        const created = addCategoryOption(
          "main",
          dom.customMainCategory.value
        );

        if (!created) {
          showToast(
            "Please enter a custom cost type.",
            "error"
          );
          dom.customMainCategory.focus();
          return;
        }

        category = created;
      }

      const date =
        dom.mainCostDate.value;

      if (
        !isValidPositiveAmount(
          amount
        )
      ) {
        showToast(
          "Please enter a valid amount.",
          "error"
        );

        return;
      }

      if (!category) {
        showToast(
          "Please select a cost type.",
          "error"
        );

        return;
      }

      if (
        !ensureDateInsideMonth(
          date
        )
      ) {
        showToast(
          `Date must be inside ${getMonthName(
            state.selectedMonth
          )}.`,
          "error"
        );

        return;
      }

      const monthData =
        getCurrentMonthData();

      const editId =
        dom.mainCostEditId.value;

      if (editId) {
        const index =
          monthData.mainCosts
            .findIndex(
              item =>
                item.id === editId
            );

        if (index !== -1) {
          monthData.mainCosts[
            index
          ] = {
            ...monthData.mainCosts[
              index
            ],
            category,
            date,
            amount,
            note:
              dom.mainCostNote
                .value.trim(),
            updatedAt:
              new Date().toISOString()
          };
        }

        showToast(
          "Main cost updated."
        );
      } else {
        monthData.mainCosts.push({
          id: createId(),
          category,
          date,
          amount,
          note:
            dom.mainCostNote
              .value.trim(),
          createdAt:
            new Date().toISOString()
        });

        showToast(
          "Main cost saved."
        );
      }

      saveStore();

      closeModal(
        dom.mainCostModal
      );

      renderAll();
    }
  );


  /* =========================================================
     DEBT FORM
  ========================================================= */

  function resetDebtForm() {
    dom.debtForm.reset();

    dom.debtEditId.value = "";

    dom.debtType.value =
      "receivable";

    dom.debtStatus.value =
      "pending";

    dom.debtDate.value =
      getDefaultDateForSelectedMonth();

    dom.debtModalTitle.textContent =
      "Add Debt";
  }


  function openDebtForm(
    debt = null
  ) {
    resetDebtForm();

    if (debt) {
      dom.debtEditId.value =
        debt.id;

      dom.debtType.value =
        debt.type;

      dom.debtPerson.value =
        debt.person;

      dom.debtDate.value =
        debt.date;

      dom.debtAmount.value =
        debt.amount;

      dom.debtStatus.value =
        debt.status || "pending";

      dom.debtNote.value =
        debt.note || "";

      dom.debtModalTitle.textContent =
        "Edit Debt";
    }

    openModal(dom.debtModal);

    setTimeout(() => {
      dom.debtPerson.focus();
    }, 100);
  }


  dom.openDebtModalBtn.addEventListener(
    "click",
    () => openDebtForm()
  );


  dom.debtForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();

      const person =
        dom.debtPerson.value.trim();

      const amount =
        Number(dom.debtAmount.value);

      const date =
        dom.debtDate.value;

      const type =
        dom.debtType.value;

      const status =
        dom.debtStatus.value;

      if (!person) {
        showToast(
          "Please enter the person's name.",
          "error"
        );

        return;
      }

      if (
        !isValidPositiveAmount(
          amount
        )
      ) {
        showToast(
          "Please enter a valid amount.",
          "error"
        );

        return;
      }

      if (
        !ensureDateInsideMonth(
          date
        )
      ) {
        showToast(
          `Date must be inside ${getMonthName(
            state.selectedMonth
          )}.`,
          "error"
        );

        return;
      }

      const monthData =
        getCurrentMonthData();

      const editId =
        dom.debtEditId.value;

      if (editId) {
        const index =
          monthData.debts
            .findIndex(
              item =>
                item.id === editId
            );

        if (index !== -1) {
          monthData.debts[
            index
          ] = {
            ...monthData.debts[
              index
            ],

            person,
            amount,
            date,
            type,
            status,

            note:
              dom.debtNote
                .value.trim(),

            updatedAt:
              new Date().toISOString()
          };
        }

        showToast(
          "Debt entry updated."
        );
      } else {
        monthData.debts.push({
          id: createId(),
          person,
          amount,
          date,
          type,
          status,
          note:
            dom.debtNote
              .value.trim(),
          createdAt:
            new Date().toISOString()
        });

        showToast(
          "Debt entry saved."
        );
      }

      saveStore();

      closeModal(dom.debtModal);

      renderAll();
    }
  );


  /* =========================================================
     INCOME FORM
  ========================================================= */

  function resetIncomeForm() {
    dom.incomeForm.reset();

    dom.incomeEditId.value =
      "";

    dom.incomeDate.value =
      getDefaultDateForSelectedMonth();

    dom.incomeModalTitle.textContent =
      "Add Income";
  }


  function openIncomeForm(
    income = null
  ) {
    resetIncomeForm();

    if (income) {
      dom.incomeEditId.value =
        income.id;

      dom.incomeDate.value =
        income.date;

      dom.incomeAmount.value =
        income.amount;

      dom.incomeSource.value =
        income.source;

      dom.incomeNote.value =
        income.note || "";

      dom.incomeModalTitle.textContent =
        "Edit Income";
    }

    openModal(dom.incomeModal);

    setTimeout(() => {
      dom.incomeAmount.focus();
    }, 100);
  }


  dom.openIncomeModalBtn.addEventListener(
    "click",
    () => openIncomeForm()
  );


  dom.incomeForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();

      const amount =
        Number(
          dom.incomeAmount.value
        );

      const source =
        dom.incomeSource
          .value.trim();

      const date =
        dom.incomeDate.value;

      if (
        !isValidPositiveAmount(
          amount
        )
      ) {
        showToast(
          "Please enter a valid income amount.",
          "error"
        );

        return;
      }

      if (!source) {
        showToast(
          "Please enter an income source.",
          "error"
        );

        return;
      }

      if (
        !ensureDateInsideMonth(
          date
        )
      ) {
        showToast(
          `Date must be inside ${getMonthName(
            state.selectedMonth
          )}.`,
          "error"
        );

        return;
      }

      const monthData =
        getCurrentMonthData();

      const editId =
        dom.incomeEditId.value;

      if (editId) {
        const index =
          monthData.incomes
            .findIndex(
              item =>
                item.id === editId
            );

        if (index !== -1) {
          monthData.incomes[
            index
          ] = {
            ...monthData.incomes[
              index
            ],
            amount,
            source,
            date,
            note:
              dom.incomeNote
                .value.trim(),

            updatedAt:
              new Date().toISOString()
          };
        }

        showToast(
          "Income updated."
        );
      } else {
        monthData.incomes.push({
          id: createId(),
          amount,
          source,
          date,
          note:
            dom.incomeNote
              .value.trim(),
          createdAt:
            new Date().toISOString()
        });

        showToast(
          "Income saved."
        );
      }

      saveStore();

      closeModal(
        dom.incomeModal
      );

      renderAll();
    }
  );


  /* =========================================================
     DAILY FILTERS
  ========================================================= */

  function updateCategoryFilter() {
    const monthData =
      getCurrentMonthData();

    const customCategories =
      monthData.dailyExpenses
        .map(item => item.category)
        .filter(Boolean);

    const categories =
      [
        ...new Set([
          ...state.dailyCategories,
          ...customCategories
        ])
      ].sort();

    const currentValue =
      dom.dailyCategoryFilter.value;

    dom.dailyCategoryFilter.innerHTML =
      `
        <option value="all">
          All Categories
        </option>
      ` +
      categories
        .map(
          category => `
            <option value="${escapeHTML(
              category
            )}">
              ${escapeHTML(category)}
            </option>
          `
        )
        .join("");

    if (
      categories.includes(
        currentValue
      )
    ) {
      dom.dailyCategoryFilter.value =
        currentValue;
    } else {
      dom.dailyCategoryFilter.value =
        "all";
    }
  }


  function getFilteredDailyExpenses() {
    const monthData =
      getCurrentMonthData();

    const search =
      dom.dailySearchInput.value
        .trim()
        .toLowerCase();

    const category =
      dom.dailyCategoryFilter.value;

    const date =
      dom.dailyDateFilter.value;

    return sortByNewest(
      monthData.dailyExpenses.filter(
        item => {
          const searchText =
            `${item.category || ""} ${item.note || ""}`
              .toLowerCase();

          const matchesSearch =
            !search ||
            searchText.includes(search);

          const matchesCategory =
            category === "all" ||
            item.category === category;

          const matchesDate =
            !date ||
            item.date === date;

          return (
            matchesSearch &&
            matchesCategory &&
            matchesDate
          );
        }
      )
    );
  }


  [
    dom.dailySearchInput,
    dom.dailyCategoryFilter,
    dom.dailyDateFilter
  ].forEach(control => {
    control.addEventListener(
      control.tagName === "INPUT"
        ? "input"
        : "change",
      renderDailyExpenseList
    );
  });


  dom.dailyDateFilter.addEventListener(
    "change",
    renderDailyExpenseList
  );


  dom.clearDailyFiltersBtn.addEventListener(
    "click",
    () => {
      dom.dailySearchInput.value =
        "";

      dom.dailyCategoryFilter.value =
        "all";

      dom.dailyDateFilter.value =
        "";

      renderDailyExpenseList();
    }
  );


  /* =========================================================
     CALCULATIONS
  ========================================================= */

  function getDailyCategoryTotals(
    expenses
  ) {
    const totals = {};

    expenses.forEach(item => {
      const category =
        item.category || "Other";

      totals[category] =
        (totals[category] || 0) +
        (Number(item.amount) || 0);
    });

    return totals;
  }


  function getMainCostCategoryTotals(
    costs
  ) {
    const totals = {};

    costs.forEach(item => {
      const category =
        item.category || "Other";

      totals[category] =
        (totals[category] || 0) +
        (Number(item.amount) || 0);
    });

    return totals;
  }


  function getTopEntry(totals) {
    const entries =
      Object.entries(totals);

    if (!entries.length) {
      return null;
    }

    return entries.sort(
      (a, b) => b[1] - a[1]
    )[0];
  }


  function getDailyTotalsByDate(
    expenses
  ) {
    const totals = {};

    expenses.forEach(item => {
      totals[item.date] =
        (totals[item.date] || 0) +
        (Number(item.amount) || 0);
    });

    return totals;
  }


  function calculateAveragePerDay(
    totalExpense
  ) {
    const selected =
      state.selectedMonth;

    const current =
      getCurrentMonthKey();

    let divisor =
      getDaysInMonth(selected);

    if (selected === current) {
      divisor =
        new Date().getDate();
    }

    if (selected > current) {
      divisor = 0;
    }

    return divisor > 0
      ? totalExpense / divisor
      : 0;
  }


  /* =========================================================
     SUMMARY
  ========================================================= */

  function renderSummary() {
    const monthData =
      getCurrentMonthData();

    const dailyTotal =
      sumAmounts(
        monthData.dailyExpenses
      );

    const mainTotal =
      sumAmounts(
        monthData.mainCosts
      );

    const totalExpense =
      dailyTotal + mainTotal;

    const incomeTotal =
      sumAmounts(
        monthData.incomes
      );

    const pendingReceivable =
      sumAmounts(
        monthData.debts.filter(
          debt =>
            debt.type ===
              "receivable" &&
            debt.status !==
              "settled"
        )
      );

    const pendingPayable =
      sumAmounts(
        monthData.debts.filter(
          debt =>
            debt.type ===
              "payable" &&
            debt.status !==
              "settled"
        )
      );

    dom.summaryTotalExpense.textContent =
      formatMoney(totalExpense);

    dom.summaryDailyExpense.textContent =
      formatMoney(dailyTotal);

    dom.summaryMainCost.textContent =
      formatMoney(mainTotal);

    dom.summaryAverageDaily.textContent =
      formatMoney(
        calculateAveragePerDay(
          totalExpense
        )
      );

    dom.summaryIncome.textContent =
      formatMoney(incomeTotal);

    dom.summaryReceivable.textContent =
      formatMoney(
        pendingReceivable
      );

    dom.summaryPayable.textContent =
      formatMoney(pendingPayable);

    dom.dailyChartTotalBadge.textContent =
      formatMoney(dailyTotal);

    dom.dashboardMonthTitle.textContent =
      `${getMonthName(
        state.selectedMonth
      )} Finance Overview`;

    if (dom.heroNetCashflow) {
      const net = incomeTotal - totalExpense;
      const prefix = net < 0 ? "-" : "";
      dom.heroNetCashflow.textContent =
        prefix + formatMoney(Math.abs(net));

      if (dom.heroCashflowBadge) {
        if (incomeTotal > 0) {
          const savedPct = Math.round(
            (net / incomeTotal) * 100
          );
          dom.heroCashflowBadge.textContent =
            `${savedPct >= 0 ? "+" : ""}${savedPct}%`;
          dom.heroCashflowBadge.classList.toggle(
            "negative",
            savedPct < 0
          );
        } else {
          dom.heroCashflowBadge.textContent =
            totalExpense > 0 ? "Expense" : "Ready";
          dom.heroCashflowBadge.classList.toggle(
            "negative",
            totalExpense > 0
          );
        }
      }

      if (dom.heroSpendBreakdown) {
        dom.heroSpendBreakdown.textContent =
          `Income ${formatMoney(incomeTotal)} · Spend ${formatMoney(totalExpense)}`;
      }
    }
  }


  /* =========================================================
     DASHBOARD INSIGHTS
  ========================================================= */

  function renderDashboardInsights() {
    const monthData =
      getCurrentMonthData();

    const dailyTotals =
      getDailyTotalsByDate(
        monthData.dailyExpenses
      );

    const entries =
      Object.entries(dailyTotals);

    let highest = null;

    if (entries.length) {
      highest =
        entries.sort(
          (a, b) =>
            b[1] - a[1]
        )[0];
    }

    if (highest) {
      dom.highestSpendDay.textContent =
        formatShortDate(
          highest[0]
        );

      dom.highestSpendAmount.textContent =
        formatMoney(
          highest[1]
        );
    } else {
      dom.highestSpendDay.textContent =
        "—";

      dom.highestSpendAmount.textContent =
        formatMoney(0);
    }

    const categoryTotals =
      getDailyCategoryTotals(
        monthData.dailyExpenses
      );

    const topCategory =
      getTopEntry(categoryTotals);

    dom.topDailyCategory.textContent =
      topCategory
        ? topCategory[0]
        : "—";

    dom.totalTransactionCount.textContent =
      String(
        monthData.dailyExpenses.length
      );
  }


  /* =========================================================
     TRANSACTION MARKUP
  ========================================================= */

  function getCategoryInitial(
    category
  ) {
    if (!category) return "৳";

    return category
      .trim()
      .charAt(0)
      .toUpperCase();
  }


  function dailyTransactionMarkup(
    item,
    includeActions = true
  ) {
    return `
      <div
        class="transaction-item"
        data-id="${escapeHTML(item.id)}"
      >

        <div class="transaction-icon">
          ${escapeHTML(
            getCategoryInitial(
              item.category
            )
          )}
        </div>

        <div class="transaction-content">

          <p class="transaction-title">
            ${escapeHTML(
              item.category ||
              "Expense"
            )}
          </p>

          <div class="transaction-meta">

            <span>
              ${escapeHTML(
                formatShortDate(
                  item.date
                )
              )}
            </span>

            ${
              item.note
                ? `
                  <span>•</span>
                  <span>
                    ${escapeHTML(
                      item.note
                    )}
                  </span>
                `
                : ""
            }

          </div>

        </div>

        <div class="transaction-amount">
          ${formatMoney(
            item.amount
          )}
        </div>

        ${
          includeActions
            ? `
              <div class="transaction-actions">

                <button
                  class="edit-action"
                  type="button"
                  data-action="edit-daily"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Edit
                </button>

                <button
                  class="delete-action"
                  type="button"
                  data-action="delete-daily"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Delete
                </button>

              </div>
            `
            : ""
        }

      </div>
    `;
  }


  /* =========================================================
     DASHBOARD RECENT
  ========================================================= */

  function renderDashboardRecent() {
    const monthData =
      getCurrentMonthData();

    const items =
      sortByNewest(
        monthData.dailyExpenses
      ).slice(0, 5);

    dom.dashboardRecentTransactions.innerHTML =
      items
        .map(item =>
          dailyTransactionMarkup(
            item,
            false
          )
        )
        .join("");

    dom.dashboardRecentEmpty.hidden =
      items.length > 0;

    dom.dashboardRecentTransactions.hidden =
      items.length === 0;
  }


  /* =========================================================
     DAILY EXPENSE LIST
  ========================================================= */

  function renderDailyExpenseList() {
    const monthData =
      getCurrentMonthData();

    const filtered =
      getFilteredDailyExpenses();

    dom.dailyExpenseList.innerHTML =
      filtered
        .map(item =>
          dailyTransactionMarkup(
            item,
            true
          )
        )
        .join("");

    dom.dailyExpenseEmpty.hidden =
      filtered.length > 0;

    dom.dailyExpenseList.hidden =
      filtered.length === 0;

    const total =
      sumAmounts(
        monthData.dailyExpenses
      );

    const categoryTotals =
      getDailyCategoryTotals(
        monthData.dailyExpenses
      );

    const topCategory =
      getTopEntry(categoryTotals);

    dom.dailyPageTotal.textContent =
      formatMoney(total);

    dom.dailyPageCount.textContent =
      String(
        monthData.dailyExpenses.length
      );

    dom.dailyPageTopCategory.textContent =
      topCategory
        ? topCategory[0]
        : "—";
  }


  /* =========================================================
     DAILY ACTION HANDLER
  ========================================================= */

  function handleDailyAction(
    action,
    id
  ) {
    const monthData =
      getCurrentMonthData();

    const item =
      monthData.dailyExpenses.find(
        expense =>
          expense.id === id
      );

    if (!item) return;

    if (action === "edit-daily") {
      openDailyExpenseForm(item);
      return;
    }

    if (
      action === "delete-daily"
    ) {
      askConfirmation({
        title: "Delete expense?",
        message:
          `${item.category} - ${formatMoney(
            item.amount
          )} will be permanently deleted.`,

        confirmText: "Delete",

        onConfirm: () => {
          monthData.dailyExpenses =
            monthData.dailyExpenses.filter(
              expense =>
                expense.id !== id
            );

          saveStore();
          renderAll();

          showToast(
            "Expense deleted.",
            "success"
          );
        }
      });
    }
  }


  dom.dailyExpenseList.addEventListener(
    "click",
    event => {
      const button =
        event.target.closest(
          "[data-action]"
        );

      if (!button) return;

      handleDailyAction(
        button.dataset.action,
        button.dataset.id
      );
    }
  );


  /* =========================================================
     MAIN COST LIST
  ========================================================= */

  function renderMainCosts() {
    const monthData =
      getCurrentMonthData();

    const items =
      sortByNewest(
        monthData.mainCosts
      );

    const total =
      sumAmounts(items);

    const highest =
      items.length
        ? Math.max(
            ...items.map(
              item =>
                Number(
                  item.amount
                ) || 0
            )
          )
        : 0;

    dom.mainCostPageTotal.textContent =
      formatMoney(total);

    dom.mainCostPageCount.textContent =
      String(items.length);

    dom.highestMainCost.textContent =
      formatMoney(highest);

    dom.mainCostList.innerHTML =
      items
        .map(
          item => `
            <article
              class="cost-card"
              data-id="${escapeHTML(
                item.id
              )}"
            >

              <div class="cost-card-top">

                <div>
                  <p class="cost-card-title">
                    ${escapeHTML(
                      item.category
                    )}
                  </p>

                  <div class="cost-card-meta">
                    ${escapeHTML(
                      formatDate(
                        item.date
                      )
                    )}
                  </div>
                </div>

                <strong class="cost-card-amount">
                  ${formatMoney(
                    item.amount
                  )}
                </strong>

              </div>

              ${
                item.note
                  ? `
                    <p class="cost-card-note">
                      ${escapeHTML(
                        item.note
                      )}
                    </p>
                  `
                  : ""
              }

              <div class="cost-card-actions">

                <button
                  class="edit-action"
                  type="button"
                  data-action="edit-main"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Edit
                </button>

                <button
                  class="delete-action"
                  type="button"
                  data-action="delete-main"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Delete
                </button>

              </div>

            </article>
          `
        )
        .join("");

    dom.mainCostEmpty.hidden =
      items.length > 0;

    dom.mainCostList.hidden =
      items.length === 0;
  }


  dom.mainCostList.addEventListener(
    "click",
    event => {
      const button =
        event.target.closest(
          "[data-action]"
        );

      if (!button) return;

      const monthData =
        getCurrentMonthData();

      const item =
        monthData.mainCosts.find(
          cost =>
            cost.id ===
            button.dataset.id
        );

      if (!item) return;

      if (
        button.dataset.action ===
        "edit-main"
      ) {
        openMainCostForm(item);
      }

      if (
        button.dataset.action ===
        "delete-main"
      ) {
        askConfirmation({
          title: "Delete main cost?",

          message:
            `${item.category} - ${formatMoney(
              item.amount
            )} will be deleted.`,

          confirmText: "Delete",

          onConfirm: () => {
            monthData.mainCosts =
              monthData.mainCosts.filter(
                cost =>
                  cost.id !==
                  item.id
              );

            saveStore();
            renderAll();

            showToast(
              "Main cost deleted."
            );
          }
        });
      }
    }
  );


  /* =========================================================
     DEBT LIST
  ========================================================= */

  function debtMarkup(item) {
    const settled =
      item.status === "settled";

    return `
      <div
        class="debt-item"
        data-id="${escapeHTML(item.id)}"
      >

        <div class="debt-item-head">

          <div class="debt-person">

            <strong>
              ${escapeHTML(
                item.person
              )}
            </strong>

            <small>
              ${escapeHTML(
                formatDate(
                  item.date
                )
              )}
            </small>

          </div>

          <div class="debt-amount">
            ${formatMoney(
              item.amount
            )}
          </div>

        </div>

        <span
          class="status-badge ${
            settled
              ? "settled"
              : "pending"
          }"
        >
          ${
            settled
              ? "Settled"
              : "Pending"
          }
        </span>

        ${
          item.note
            ? `
              <p class="cost-card-note">
                ${escapeHTML(
                  item.note
                )}
              </p>
            `
            : ""
        }

        <div class="cost-card-actions">

          ${
            !settled
              ? `
                <button
                  class="settle-action"
                  type="button"
                  data-action="settle-debt"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Mark Settled
                </button>
              `
              : `
                <button
                  class="settle-action"
                  type="button"
                  data-action="pending-debt"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Mark Pending
                </button>
              `
          }

          <button
            class="edit-action"
            type="button"
            data-action="edit-debt"
            data-id="${escapeHTML(
              item.id
            )}"
          >
            Edit
          </button>

          <button
            class="delete-action"
            type="button"
            data-action="delete-debt"
            data-id="${escapeHTML(
              item.id
            )}"
          >
            Delete
          </button>

        </div>

      </div>
    `;
  }


  function renderDebts() {
    const monthData =
      getCurrentMonthData();

    const receivables =
      sortByNewest(
        monthData.debts.filter(
          item =>
            item.type ===
            "receivable"
        )
      );

    const payables =
      sortByNewest(
        monthData.debts.filter(
          item =>
            item.type ===
            "payable"
        )
      );

    const pendingReceivable =
      sumAmounts(
        receivables.filter(
          item =>
            item.status !==
            "settled"
        )
      );

    const pendingPayable =
      sumAmounts(
        payables.filter(
          item =>
            item.status !==
            "settled"
        )
      );

    dom.debtReceivableTotal.textContent =
      formatMoney(
        pendingReceivable
      );

    dom.debtPayableTotal.textContent =
      formatMoney(
        pendingPayable
      );

    dom.receivableList.innerHTML =
      receivables
        .map(debtMarkup)
        .join("");

    dom.payableList.innerHTML =
      payables
        .map(debtMarkup)
        .join("");

    dom.receivableEmpty.hidden =
      receivables.length > 0;

    dom.receivableList.hidden =
      receivables.length === 0;

    dom.payableEmpty.hidden =
      payables.length > 0;

    dom.payableList.hidden =
      payables.length === 0;
  }


  function handleDebtAction(
    action,
    id
  ) {
    const monthData =
      getCurrentMonthData();

    const item =
      monthData.debts.find(
        debt => debt.id === id
      );

    if (!item) return;

    if (action === "edit-debt") {
      openDebtForm(item);
      return;
    }

    if (
      action === "settle-debt" ||
      action === "pending-debt"
    ) {
      item.status =
        action === "settle-debt"
          ? "settled"
          : "pending";

      item.updatedAt =
        new Date().toISOString();

      saveStore();
      renderAll();

      showToast(
        item.status === "settled"
          ? "Debt marked as settled."
          : "Debt marked as pending."
      );

      return;
    }

    if (
      action === "delete-debt"
    ) {
      askConfirmation({
        title: "Delete debt entry?",

        message:
          `${item.person} - ${formatMoney(
            item.amount
          )} will be permanently deleted.`,

        confirmText: "Delete",

        onConfirm: () => {
          monthData.debts =
            monthData.debts.filter(
              debt =>
                debt.id !== id
            );

          saveStore();
          renderAll();

          showToast(
            "Debt entry deleted."
          );
        }
      });
    }
  }


  [
    dom.receivableList,
    dom.payableList
  ].forEach(list => {
    list.addEventListener(
      "click",
      event => {
        const button =
          event.target.closest(
            "[data-action]"
          );

        if (!button) return;

        handleDebtAction(
          button.dataset.action,
          button.dataset.id
        );
      }
    );
  });


  /* =========================================================
     INCOME LIST
  ========================================================= */

  function renderIncomes() {
    const monthData =
      getCurrentMonthData();

    const items =
      sortByNewest(
        monthData.incomes
      );

    const total =
      sumAmounts(items);

    dom.incomePageTotal.textContent =
      formatMoney(total);

    dom.incomeList.innerHTML =
      items
        .map(
          item => `
            <div
              class="transaction-item"
              data-id="${escapeHTML(
                item.id
              )}"
            >

              <div
                class="transaction-icon"
                style="
                  color: var(--success);
                  background: var(--success-soft);
                "
              >
                +
              </div>

              <div class="transaction-content">

                <p class="transaction-title">
                  ${escapeHTML(
                    item.source
                  )}
                </p>

                <div class="transaction-meta">

                  <span>
                    ${escapeHTML(
                      formatShortDate(
                        item.date
                      )
                    )}
                  </span>

                  ${
                    item.note
                      ? `
                        <span>•</span>

                        <span>
                          ${escapeHTML(
                            item.note
                          )}
                        </span>
                      `
                      : ""
                  }

                </div>

              </div>

              <div
                class="transaction-amount"
                style="color: var(--success);"
              >
                ${formatMoney(
                  item.amount
                )}
              </div>

              <div class="transaction-actions">

                <button
                  class="edit-action"
                  type="button"
                  data-action="edit-income"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Edit
                </button>

                <button
                  class="delete-action"
                  type="button"
                  data-action="delete-income"
                  data-id="${escapeHTML(
                    item.id
                  )}"
                >
                  Delete
                </button>

              </div>

            </div>
          `
        )
        .join("");

    dom.incomeEmpty.hidden =
      items.length > 0;

    dom.incomeList.hidden =
      items.length === 0;
  }


  dom.incomeList.addEventListener(
    "click",
    event => {
      const button =
        event.target.closest(
          "[data-action]"
        );

      if (!button) return;

      const monthData =
        getCurrentMonthData();

      const item =
        monthData.incomes.find(
          income =>
            income.id ===
            button.dataset.id
        );

      if (!item) return;

      if (
        button.dataset.action ===
        "edit-income"
      ) {
        openIncomeForm(item);
        return;
      }

      if (
        button.dataset.action ===
        "delete-income"
      ) {
        askConfirmation({
          title: "Delete income?",

          message:
            `${item.source} - ${formatMoney(
              item.amount
            )} will be deleted.`,

          confirmText: "Delete",

          onConfirm: () => {
            monthData.incomes =
              monthData.incomes.filter(
                income =>
                  income.id !==
                  item.id
              );

            saveStore();
            renderAll();

            showToast(
              "Income deleted."
            );
          }
        });
      }
    }
  );


  /* =========================================================
     DAILY BAR CHART
  ========================================================= */

  function renderDailyBarChart(
    container
  ) {
    if (!container) return;

    const monthData =
      getCurrentMonthData();

    const totals =
      getDailyTotalsByDate(
        monthData.dailyExpenses
      );

    const days =
      getDaysInMonth(
        state.selectedMonth
      );

    const values =
      Array.from(
        { length: days },
        (_, index) => {
          const day =
            index + 1;

          const date =
            `${state.selectedMonth}-${String(
              day
            ).padStart(2, "0")}`;

          return {
            day,
            date,
            amount:
              totals[date] || 0
          };
        }
      );

    const maxValue =
      Math.max(
        ...values.map(
          item => item.amount
        ),
        0
      );

    if (maxValue <= 0) {
      container.innerHTML = `
        <div class="chart-empty-state">
          <span>▥</span>
          <p>No daily expenses yet.</p>
        </div>
      `;

      return;
    }

    const chart =
      document.createElement("div");

    chart.style.display = "flex";
    chart.style.alignItems =
      "flex-end";

    chart.style.gap = "7px";

    chart.style.height = "260px";

    chart.style.minWidth =
      `${Math.max(
        days * 31,
        container.clientWidth || 300
      )}px`;

    chart.style.padding =
      "12px 6px 0";

    chart.style.borderBottom =
      "2px solid var(--border)";

    values.forEach(item => {
      const column =
        document.createElement("div");

      column.style.display =
        "flex";

      column.style.flexDirection =
        "column";

      column.style.justifyContent =
        "flex-end";

      column.style.alignItems =
        "center";

      column.style.width =
        "24px";

      column.style.flex =
        "0 0 24px";

      column.style.height =
        "100%";

      const valueLabel =
        document.createElement(
          "span"
        );

      valueLabel.textContent =
        item.amount > 0
          ? Math.round(item.amount)
          : "";

      valueLabel.title =
        formatMoney(item.amount);

      valueLabel.style.fontSize =
        "8px";

      valueLabel.style.fontWeight =
        "700";

      valueLabel.style.color =
        "var(--text-muted)";

      valueLabel.style.marginBottom =
        "5px";

      valueLabel.style.maxWidth =
        "36px";

      valueLabel.style.overflow =
        "hidden";

      const bar =
        document.createElement("div");

      const barHeight =
        item.amount > 0
          ? Math.max(
              5,
              (item.amount /
                maxValue) *
                185
            )
          : 2;

      bar.style.width = "15px";

      bar.style.height =
        `${barHeight}px`;

      bar.style.borderRadius =
        "6px 6px 2px 2px";

      bar.style.border =
        item.amount > 0
          ? "1.5px solid var(--ink)"
          : "none";

      bar.style.background =
        item.amount > 0
          ? "#8fe996"
          : "var(--surface-2)";

      bar.style.boxShadow =
        item.amount > 0
          ? "2px 2px 0 var(--ink)"
          : "none";

      bar.title =
        `Day ${item.day}: ${formatMoney(
          item.amount
        )}`;

      const dayLabel =
        document.createElement(
          "span"
        );

      dayLabel.textContent =
        item.day;

      dayLabel.style.marginTop =
        "7px";

      dayLabel.style.fontSize =
        "9px";

      dayLabel.style.fontWeight =
        "700";

      dayLabel.style.color =
        "var(--text-muted)";

      column.append(
        valueLabel,
        bar,
        dayLabel
      );

      chart.appendChild(column);
    });

    container.innerHTML = "";
    container.appendChild(chart);
  }


  /* =========================================================
     ANALYTICS
  ========================================================= */

  function buildSvgDonut(
    segments,
    total,
    centerLabel,
    centerSublabel
  ) {
    const size = 140;
    const stroke = 18;
    const radius = (size - stroke) / 2;
    const circumference =
      2 * Math.PI * radius;

    let offset = 0;

    const circles = segments
      .filter(seg => seg.value > 0)
      .map(seg => {
        const fraction =
          total > 0 ? seg.value / total : 0;
        const dash = fraction * circumference;
        const gap = circumference - dash;
        const circle = `
          <circle
            cx="${size / 2}"
            cy="${size / 2}"
            r="${radius}"
            fill="none"
            stroke="${seg.color}"
            stroke-width="${stroke}"
            stroke-dasharray="${dash.toFixed(
              2
            )} ${gap.toFixed(2)}"
            stroke-dashoffset="${(-offset).toFixed(
              2
            )}"
            stroke-linecap="butt"
          />
        `;
        offset += dash;
        return circle;
      })
      .join("");

    return `
      <div class="donut-wrap">
        <svg
          class="analytics-donut"
          viewBox="0 0 ${size} ${size}"
          aria-hidden="true"
        >
          <circle
            cx="${size / 2}"
            cy="${size / 2}"
            r="${radius}"
            fill="none"
            stroke="var(--surface-2)"
            stroke-width="${stroke}"
          />
          ${circles}
        </svg>
        <div class="donut-center">
          <strong>${escapeHTML(
            centerLabel
          )}</strong>
          <span>${escapeHTML(
            centerSublabel
          )}</span>
        </div>
      </div>
    `;
  }


  function renderMainVsDaily() {
    const monthData =
      getCurrentMonthData();

    const daily =
      sumAmounts(
        monthData.dailyExpenses
      );

    const main =
      sumAmounts(
        monthData.mainCosts
      );

    const total = daily + main;

    if (total <= 0) {
      dom.mainVsDailyChart.innerHTML = `
        <div class="empty-state compact">
          <span>▥</span>
          <h4>No expense data yet</h4>
        </div>
      `;
      return;
    }

    const dailyPct = Math.round(
      (daily / total) * 100
    );
    const mainPct = 100 - dailyPct;

    const donutHtml = buildSvgDonut(
      [
        {
          label: "Daily Cost",
          value: daily,
          color: "#8fe996"
        },
        {
          label: "Main Cost",
          value: main,
          color: "#ff635b"
        }
      ],
      total,
      formatMoney(total),
      "Total Spend"
    );

    const dominantText =
      main > daily
        ? `Fixed Main Costs account for ${mainPct}% of your monthly outflow.`
        : daily > main
          ? `Variable Daily Costs make up ${dailyPct}% of your monthly spending.`
          : "Main Cost and Daily Cost are evenly balanced (50% / 50%).";

    dom.mainVsDailyChart.innerHTML = `
      <div class="split-analytics-box">
        ${donutHtml}
        <div class="split-metrics">
          <div class="split-metric-card daily">
            <div class="split-metric-top">
              <span class="split-dot" style="background:#8fe996"></span>
              <span>Daily Cost</span>
              <strong class="split-pct">${dailyPct}%</strong>
            </div>
            <div class="split-metric-val">${formatMoney(
              daily
            )}</div>
            <small>${
              monthData.dailyExpenses.length
            } entries · ${formatMoney(
              calculateAveragePerDay(daily)
            )}/day</small>
          </div>

          <div class="split-metric-card main">
            <div class="split-metric-top">
              <span class="split-dot" style="background:#ff635b"></span>
              <span>Main Cost</span>
              <strong class="split-pct">${mainPct}%</strong>
            </div>
            <div class="split-metric-val">${formatMoney(
              main
            )}</div>
            <small>${
              monthData.mainCosts.length
            } fixed/major entries</small>
          </div>
        </div>
        <p class="split-insight-pill">${escapeHTML(
          dominantText
        )}</p>
      </div>
    `;
  }


  function renderDailyCategoryAnalysis(
    container,
    dailyExpenses
  ) {
    if (!dailyExpenses.length) {
      container.innerHTML = `
        <div class="empty-state compact">
          <span>↗</span>
          <h4>No daily category data</h4>
        </div>
      `;
      return;
    }

    const grouped = {};
    dailyExpenses.forEach(item => {
      const cat = item.category || "Other";
      if (!grouped[cat]) {
        grouped[cat] = {
          amount: 0,
          count: 0
        };
      }
      grouped[cat].amount +=
        Number(item.amount) || 0;
      grouped[cat].count += 1;
    });

    const entries = Object.entries(
      grouped
    ).sort(
      (a, b) => b[1].amount - a[1].amount
    );

    const totalDaily = entries.reduce(
      (sum, [, info]) => sum + info.amount,
      0
    );

    const segments = entries.map(
      ([name, info], idx) => ({
        label: name,
        value: info.amount,
        color:
          ANALYTICS_PALETTE[
            idx % ANALYTICS_PALETTE.length
          ]
      })
    );

    const donutHtml = buildSvgDonut(
      segments,
      totalDaily,
      formatMoney(totalDaily),
      `${entries.length} Categories`
    );

    const rowsHtml = entries
      .map(([name, info], idx) => {
        const color =
          ANALYTICS_PALETTE[
            idx % ANALYTICS_PALETTE.length
          ];
        const pct =
          totalDaily > 0
            ? Math.round(
                (info.amount / totalDaily) *
                  100
              )
            : 0;
        const avg =
          info.count > 0
            ? info.amount / info.count
            : 0;

        return `
          <div class="category-analysis-item">
            <div class="category-analysis-top">
              <span class="cat-name-with-dot">
                <i class="cat-dot" style="background:${color}"></i>
                ${escapeHTML(name)}
                <small class="cat-count-badge">${
                  info.count
                }× · avg ${formatMoney(
                  avg
                )}</small>
              </span>
              <strong>${formatMoney(
                info.amount
              )} <small class="cat-pct">(${pct}%)</small></strong>
            </div>
            <div class="progress-track">
              <div
                class="progress-fill"
                style="width:${Math.max(
                  3,
                  pct
                )}%;background:${color};"
              ></div>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="daily-donut-layout">
        ${donutHtml}
        <div class="daily-cat-rows">
          ${rowsHtml}
        </div>
      </div>
    `;
  }


  function renderMainCostAnalysis(
    container,
    mainCosts,
    totalMonthlyExpense
  ) {
    if (!mainCosts.length) {
      container.innerHTML = `
        <div class="empty-state compact">
          <span>▦</span>
          <h4>No main cost data</h4>
        </div>
      `;
      return;
    }

    const grouped = {};
    mainCosts.forEach(item => {
      const cat = item.category || "Other";
      if (!grouped[cat]) {
        grouped[cat] = {
          amount: 0,
          count: 0,
          latestDate: item.date || ""
        };
      }
      grouped[cat].amount +=
        Number(item.amount) || 0;
      grouped[cat].count += 1;
      if (
        item.date &&
        item.date > grouped[cat].latestDate
      ) {
        grouped[cat].latestDate = item.date;
      }
    });

    const entries = Object.entries(
      grouped
    ).sort(
      (a, b) => b[1].amount - a[1].amount
    );

    const totalMain = entries.reduce(
      (sum, [, info]) => sum + info.amount,
      0
    );

    const stackedBar = entries
      .map(([name, info], idx) => {
        const color =
          ANALYTICS_PALETTE[
            (idx + 1) %
              ANALYTICS_PALETTE.length
          ];
        const pct =
          totalMain > 0
            ? (info.amount / totalMain) * 100
            : 0;
        return `<div class="stacked-seg" style="width:${pct.toFixed(
          2
        )}%;background:${color}" title="${escapeHTML(
          name
        )}: ${formatMoney(
          info.amount
        )}"></div>`;
      })
      .join("");

    const cardsHtml = entries
      .map(([name, info], idx) => {
        const color =
          ANALYTICS_PALETTE[
            (idx + 1) %
              ANALYTICS_PALETTE.length
          ];
        const mainPct =
          totalMain > 0
            ? Math.round(
                (info.amount / totalMain) * 100
              )
            : 0;
        const budgetPct =
          totalMonthlyExpense > 0
            ? Math.round(
                (info.amount /
                  totalMonthlyExpense) *
                  100
              )
            : 0;

        return `
          <div class="main-analysis-card">
            <div class="main-analysis-head">
              <span class="cat-name-with-dot">
                <i class="cat-dot" style="background:${color}"></i>
                <strong>${escapeHTML(
                  name
                )}</strong>
              </span>
              <span class="main-share-pill">${mainPct}% of Main</span>
            </div>

            <div class="main-analysis-amount">${formatMoney(
              info.amount
            )}</div>

            <div class="main-analysis-meta">
              <span>${info.count} ${
                info.count === 1
                  ? "entry"
                  : "entries"
              }</span>
              <span>${budgetPct}% of total spend</span>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="main-allocation-summary">
        <div class="main-allocation-top">
          <span>Total Fixed / Main Costs</span>
          <strong>${formatMoney(
            totalMain
          )}</strong>
        </div>
        <div class="stacked-allocation-bar">
          ${stackedBar}
        </div>
      </div>

      <div class="main-analysis-grid">
        ${cardsHtml}
      </div>
    `;
  }


  function renderAnalytics() {
    const monthData =
      getCurrentMonthData();

    const totalExpense =
      sumAmounts(monthData.dailyExpenses) +
      sumAmounts(monthData.mainCosts);

    renderDailyBarChart(
      dom.analyticsDailyChart
    );

    renderMainVsDaily();

    renderDailyCategoryAnalysis(
      dom.categoryAnalysisList,
      monthData.dailyExpenses
    );

    renderMainCostAnalysis(
      dom.mainCostAnalysisList,
      monthData.mainCosts,
      totalExpense
    );
  }


  /* =========================================================
     BACKUP EXPORT
  ========================================================= */

  function downloadBlob(
    blob,
    filename
  ) {
    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    link.style.display = "none";

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 15000);
  }


  dom.exportBackupBtn.addEventListener(
    "click",
    () => {
      const backup = {
        ...state,

        exportedAt:
          new Date().toISOString()
      };

      const blob =
        new Blob(
          [
            JSON.stringify(
              backup,
              null,
              2
            )
          ],
          {
            type:
              "application/json"
          }
        );

      downloadBlob(
        blob,
        `personal-finance-backup-${getTodayString()}.json`
      );

      showToast(
        "Backup exported."
      );
    }
  );


  /* =========================================================
     BACKUP IMPORT
  ========================================================= */

  dom.importBackupBtn.addEventListener(
    "click",
    () => {
      dom.importBackupInput.value =
        "";

      dom.importBackupInput.click();
    }
  );


  dom.importBackupInput.addEventListener(
    "change",
    async () => {
      const file =
        dom.importBackupInput
          .files?.[0];

      if (!file) return;

      try {
        const text =
          await file.text();

        const parsed =
          JSON.parse(text);

        if (
          !parsed ||
          typeof parsed !==
            "object" ||
          !parsed.months ||
          typeof parsed.months !==
            "object"
        ) {
          throw new Error(
            "Invalid backup structure"
          );
        }

        const imported =
          normalizeStore(parsed);

        askConfirmation({
          title: "Restore backup?",

          message:
            "Current saved data will be replaced by the imported backup.",

          confirmText:
            "Restore",

          onConfirm: () => {
            state = imported;

            if (
              !state.selectedMonth
            ) {
              state.selectedMonth =
                getCurrentMonthKey();
            }

            dom.monthPicker.value =
              state.selectedMonth;

            updateDateInputLimits();

            saveStore();
            renderAll();

            showToast(
              "Backup restored successfully."
            );
          }
        });
      } catch (error) {
        console.error(error);

        showToast(
          "Invalid or corrupted backup file.",
          "error"
        );
      }
    }
  );


  /* =========================================================
     RESET CURRENT MONTH
  ========================================================= */

  dom.resetCurrentMonthBtn.addEventListener(
    "click",
    () => {
      askConfirmation({
        title:
          "Reset current month?",

        message:
          `All data for ${getMonthName(
            state.selectedMonth
          )} will be permanently deleted.`,

        confirmText:
          "Reset Month",

        onConfirm: () => {
          state.months[
            state.selectedMonth
          ] = createEmptyMonth();

          saveStore();
          renderAll();

          showToast(
            "Current month reset."
          );
        }
      });
    }
  );


  /* =========================================================
     RESET ALL
  ========================================================= */

  dom.resetAllDataBtn.addEventListener(
    "click",
    () => {
      askConfirmation({
        title:
          "Delete all finance data?",

        message:
          "Every saved month, expense, debt and income entry will be permanently deleted.",

        confirmText:
          "Delete Everything",

        onConfirm: () => {
          const selected =
            getCurrentMonthKey();

          state =
            createDefaultStore();

          state.selectedMonth =
            selected;

          state.months[selected] =
            createEmptyMonth();

          saveStore();

          dom.monthPicker.value =
            selected;

          updateDateInputLimits();

          renderAll();

          showToast(
            "All data deleted."
          );
        }
      });
    }
  );


  /* =========================================================
     SIMPLE PDF GENERATOR
     No external dependency
  ========================================================= */

  function pdfSafeText(
    value
  ) {
    return String(value ?? "")
      .replace(/[^\x20-\x7E]/g, "?")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }


  function pdfMoney(value) {
    const number =
      Number(value) || 0;

    return (
      "BDT " +
      number.toLocaleString(
        "en-US",
        {
          maximumFractionDigits: 2
        }
      )
    );
  }


  function wrapPdfText(
    text,
    maxLength = 82
  ) {
    const words =
      String(text).split(/\s+/);

    const lines = [];

    let current = "";

    words.forEach(word => {
      const next =
        current
          ? `${current} ${word}`
          : word;

      if (
        next.length >
          maxLength &&
        current
      ) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    });

    if (current) {
      lines.push(current);
    }

    return lines.length
      ? lines
      : [""];
  }


  function buildPdfReportLines() {
    const data =
      getCurrentMonthData();

    const dailyTotal =
      sumAmounts(
        data.dailyExpenses
      );

    const mainTotal =
      sumAmounts(
        data.mainCosts
      );

    const expenseTotal =
      dailyTotal + mainTotal;

    const incomeTotal =
      sumAmounts(
        data.incomes
      );

    const netCashflow =
      incomeTotal - expenseTotal;

    const dailyPct =
      expenseTotal > 0
        ? Math.round(
            (dailyTotal / expenseTotal) *
              100
          )
        : 0;

    const mainPct =
      expenseTotal > 0
        ? 100 - dailyPct
        : 0;

    const receivable =
      sumAmounts(
        data.debts.filter(
          item =>
            item.type ===
              "receivable" &&
            item.status !==
              "settled"
        )
      );

    const payable =
      sumAmounts(
        data.debts.filter(
          item =>
            item.type ===
              "payable" &&
            item.status !==
              "settled"
        )
      );

    const lines = [];

    const heading = text =>
      lines.push({
        text,
        size: 11,
        bold: true,
        sectionBar: true,
        gap: 20
      });

    const normal = (text, opts = {}) =>
      wrapPdfText(
        text,
        opts.maxLength || 84
      ).forEach(line =>
        lines.push({
          text: line,
          size: opts.size || 9,
          bold: Boolean(opts.bold),
          x: opts.x || 48,
          gap: opts.gap || 13
        })
      );

    const rule = () =>
      lines.push({
        rule: true,
        text: "",
        gap: 10
      });

    const spacer = (gap = 8) =>
      lines.push({
        text: "",
        size: 8,
        gap
      });

    const bounds =
      getMonthBounds(
        state.selectedMonth
      );

    lines.push({
      banner: true,
      text: "PERSONAL FINANCE REPORT",
      subtext: `${getMonthName(
        state.selectedMonth
      )} (${bounds.min} to ${bounds.max})  |  Generated: ${new Date().toLocaleString(
        "en-GB"
      )}`,
      gap: 48
    });

    spacer(6);

    heading("MONTHLY EXECUTIVE SUMMARY");

    normal(
      `Total Expense: ${pdfMoney(
        expenseTotal
      )}   |   Daily Cost: ${pdfMoney(
        dailyTotal
      )} (${dailyPct}%)   |   Main Cost: ${pdfMoney(
        mainTotal
      )} (${mainPct}%)`,
      { bold: true }
    );

    normal(
      `Average Expense / Day: ${pdfMoney(
        calculateAveragePerDay(
          expenseTotal
        )
      )}   |   Total Income: ${pdfMoney(
        incomeTotal
      )}   |   Net Cashflow: ${pdfMoney(
        netCashflow
      )}`
    );

    normal(
      `Pending Receivable: ${pdfMoney(
        receivable
      )}   |   Pending Payable: ${pdfMoney(
        payable
      )}`
    );

    const dailyDateTotals =
      getDailyTotalsByDate(
        data.dailyExpenses
      );
    const topDailyDay = getTopEntry(
      dailyDateTotals
    );
    const topDailyCat = getTopEntry(
      getDailyCategoryTotals(
        data.dailyExpenses
      )
    );

    normal(
      `Highest Daily Spend: ${
        topDailyDay
          ? `${topDailyDay[0]} (${pdfMoney(
              topDailyDay[1]
            )})`
          : "None"
      }   |   Top Daily Category: ${
        topDailyCat
          ? `${topDailyCat[0]} (${pdfMoney(
              topDailyCat[1]
            )})`
          : "None"
      }   |   Daily Txns: ${
        data.dailyExpenses.length
      }`
    );

    spacer(10);

    heading(
      "MAIN COST BREAKDOWN (FIXED & MAJOR)"
    );

    const mainTotals =
      getMainCostCategoryTotals(
        data.mainCosts
      );
    const mainEntries = Object.entries(
      mainTotals
    ).sort((a, b) => b[1] - a[1]);

    if (!mainEntries.length) {
      normal("No main costs recorded.");
    } else {
      mainEntries.forEach(
        ([category, amount]) => {
          const pct =
            mainTotal > 0
              ? Math.round(
                  (amount / mainTotal) *
                    100
                )
              : 0;
          normal(
            `- ${category}: ${pdfMoney(
              amount
            )} (${pct}% of Main Cost)`
          );
        }
      );

      rule();
      normal("Main Cost Entries:", {
        bold: true
      });

      sortByNewest(
        data.mainCosts
      ).forEach((item, index) => {
        normal(
          `${index + 1}. ${
            item.date
          } | ${item.category} | ${pdfMoney(
            item.amount
          )}${
            item.note
              ? ` | ${item.note}`
              : ""
          }`
        );
      });
    }

    spacer(10);

    heading(
      "DAILY COST BREAKDOWN (VARIABLE)"
    );

    const categoryTotals =
      getDailyCategoryTotals(
        data.dailyExpenses
      );

    const categoryEntries =
      Object.entries(
        categoryTotals
      ).sort((a, b) => b[1] - a[1]);

    if (!categoryEntries.length) {
      normal(
        "No daily expenses recorded."
      );
    } else {
      categoryEntries.forEach(
        ([category, amount]) => {
          const pct =
            dailyTotal > 0
              ? Math.round(
                  (amount /
                    dailyTotal) *
                    100
                )
              : 0;
          normal(
            `- ${category}: ${pdfMoney(
              amount
            )} (${pct}% of Daily Cost)`
          );
        }
      );

      rule();
      normal("Daily Expense Entries:", {
        bold: true
      });

      sortByNewest(
        data.dailyExpenses
      ).forEach((item, index) => {
        normal(
          `${index + 1}. ${
            item.date
          } | ${item.category} | ${pdfMoney(
            item.amount
          )}${
            item.note
              ? ` | ${item.note}`
              : ""
          }`
        );
      });
    }

    spacer(10);

    heading("DEBT / LOAN RECORDS");

    if (!data.debts.length) {
      normal("No debt records.");
    } else {
      sortByNewest(data.debts).forEach(
        (item, index) => {
          normal(
            `${index + 1}. ${
              item.date
            } | ${
              item.type ===
              "receivable"
                ? "Receive From"
                : "Pay To"
            }: ${
              item.person
            } | ${pdfMoney(
              item.amount
            )} | ${
              item.status === "settled"
                ? "Settled"
                : "Pending"
            }${
              item.note
                ? ` | ${item.note}`
                : ""
            }`
          );
        }
      );
    }

    spacer(10);

    heading("INCOME RECORDS");

    if (!data.incomes.length) {
      normal("No income recorded.");
    } else {
      sortByNewest(
        data.incomes
      ).forEach((item, index) => {
        normal(
          `${index + 1}. ${
            item.date
          } | ${item.source} | ${pdfMoney(
            item.amount
          )}${
            item.note
              ? ` | ${item.note}`
              : ""
          }`
        );
      });
    }

    return lines;
  }


  function paginatePdfLines(
    lines
  ) {
    const pages = [];

    let page = [];
    let currentY = 790;

    lines.forEach(line => {
      const requiredSpace =
        line.gap || 13;

      if (
        currentY -
          requiredSpace <
        55
      ) {
        pages.push(page);
        page = [];
        currentY = 790;
      }

      page.push({
        ...line,
        y: currentY
      });

      currentY -=
        requiredSpace;
    });

    if (page.length) {
      pages.push(page);
    }

    return pages;
  }


  function createPdfBlob() {
    const lines =
      buildPdfReportLines();

    const pages =
      paginatePdfLines(lines);

    const objects = [null];

    const addObject =
      content => {
        objects.push(content);
        return objects.length - 1;
      };

    const catalogId =
      addObject("");

    const pagesId =
      addObject("");

    const regularFontId =
      addObject(
        `<<
          /Type /Font
          /Subtype /Type1
          /BaseFont /Helvetica
        >>`
      );

    const boldFontId =
      addObject(
        `<<
          /Type /Font
          /Subtype /Type1
          /BaseFont /Helvetica-Bold
        >>`
      );

    const pageIds = [];
    const totalPages = pages.length;

    pages.forEach((page, pageIndex) => {
      let stream = "";

      page.forEach(line => {
        if (line.banner) {
          stream +=
            `0.071 0.078 0.090 rg\n` +
            `42 ${line.y - 26} 511 46 re f\n` +
            `BT\n/F2 15 Tf\n1 1 1 rg\n` +
            `1 0 0 1 54 ${line.y + 4} Tm\n` +
            `(${pdfSafeText(
              line.text
            )}) Tj\nET\n` +
            `BT\n/F1 9 Tf\n0.561 0.914 0.588 rg\n` +
            `1 0 0 1 54 ${line.y - 14} Tm\n` +
            `(${pdfSafeText(
              line.subtext || ""
            )}) Tj\nET\n` +
            `0 0 0 rg\n`;
          return;
        }

        if (line.sectionBar) {
          stream +=
            `0.863 0.910 0.918 rg\n` +
            `42 ${line.y - 5} 511 17 re f\n` +
            `1.0 0.388 0.357 rg\n` +
            `42 ${line.y - 5} 4 17 re f\n` +
            `BT\n/F2 10 Tf\n0.071 0.078 0.090 rg\n` +
            `1 0 0 1 50 ${line.y} Tm\n` +
            `(${pdfSafeText(
              line.text
            )}) Tj\nET\n` +
            `0 0 0 rg\n`;
          return;
        }

        if (line.rule) {
          stream +=
            `0.659 0.757 0.773 RG\n` +
            `0.8 w\n` +
            `48 ${line.y + 3} m 547 ${
              line.y + 3
            } l S\n`;
          return;
        }

        if (!line.text) return;

        const fontName =
          line.bold ? "F2" : "F1";
        const xPos = line.x || 48;

        stream +=
          `BT\n` +
          `/${fontName} ${
            line.size || 9
          } Tf\n` +
          `0.043 0.082 0.067 rg\n` +
          `1 0 0 1 ${xPos} ${line.y} Tm\n` +
          `(${pdfSafeText(
            line.text
          )}) Tj\n` +
          `ET\n`;
      });

      stream +=
        `BT\n/F1 8 Tf\n0.35 0.45 0.40 rg\n` +
        `1 0 0 1 48 28 Tm\n` +
        `(${pdfSafeText(
          `Personal Finance Manager - ${getMonthName(
            state.selectedMonth
          )}`
        )}) Tj\nET\n` +
        `BT\n/F1 8 Tf\n0.35 0.45 0.40 rg\n` +
        `1 0 0 1 495 28 Tm\n` +
        `(Page ${
          pageIndex + 1
        } of ${totalPages}) Tj\nET\n`;

      const contentId =
        addObject(
          `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
        );

      const pageId =
        addObject(
          `<<
            /Type /Page
            /Parent ${pagesId} 0 R
            /MediaBox [0 0 595 842]
            /Resources <<
              /Font <<
                /F1 ${regularFontId} 0 R
                /F2 ${boldFontId} 0 R
              >>
            >>
            /Contents ${contentId} 0 R
          >>`
        );

      pageIds.push(pageId);
    });

    objects[catalogId] =
      `<<
        /Type /Catalog
        /Pages ${pagesId} 0 R
      >>`;

    objects[pagesId] =
      `<<
        /Type /Pages
        /Count ${pageIds.length}
        /Kids [
          ${pageIds
            .map(
              id =>
                `${id} 0 R`
            )
            .join(" ")}
        ]
      >>`;

    let pdf =
      "%PDF-1.4\n";

    const offsets =
      [0];

    for (
      let i = 1;
      i < objects.length;
      i++
    ) {
      offsets[i] =
        pdf.length;

      pdf +=
        `${i} 0 obj\n` +
        `${objects[i]}\n` +
        `endobj\n`;
    }

    const xrefOffset =
      pdf.length;

    pdf +=
      `xref\n` +
      `0 ${objects.length}\n` +
      `0000000000 65535 f \n`;

    for (
      let i = 1;
      i < objects.length;
      i++
    ) {
      pdf +=
        `${String(
          offsets[i]
        ).padStart(
          10,
          "0"
        )} 00000 n \n`;
    }

    pdf +=
      `trailer\n` +
      `<<
        /Size ${objects.length}
        /Root ${catalogId} 0 R
      >>\n` +
      `startxref\n` +
      `${xrefOffset}\n` +
      `%%EOF`;

    return new Blob(
      [pdf],
      {
        type: "application/pdf"
      }
    );
  }


  function buildPrintReportHtml() {
    const data = getCurrentMonthData();
    const bounds = getMonthBounds(state.selectedMonth);
    const dailyTotal = sumAmounts(data.dailyExpenses);
    const mainTotal = sumAmounts(data.mainCosts);
    const expenseTotal = dailyTotal + mainTotal;
    const incomeTotal = sumAmounts(data.incomes);
    const netCashflow = incomeTotal - expenseTotal;

    const receivable = sumAmounts(
      data.debts.filter(
        item => item.type === "receivable" && item.status !== "settled"
      )
    );
    const payable = sumAmounts(
      data.debts.filter(
        item => item.type === "payable" && item.status !== "settled"
      )
    );

    const renderRows = (items, colsFn, emptyText) => {
      if (!items.length) {
        return `<p style="font-size:11px;color:#64748b;margin:4px 0 10px;">${escapeHTML(emptyText)}</p>`;
      }
      return `
        <table class="print-table">
          <thead>${colsFn.head}</thead>
          <tbody>${items.map(colsFn.row).join("")}</tbody>
        </table>
      `;
    };

    const mainRows = renderRows(
      sortByNewest(data.mainCosts),
      {
        head: "<tr><th>Date</th><th>Cost Type</th><th>Amount</th><th>Note</th></tr>",
        row: item => `
          <tr>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.category)}</td>
            <td>${escapeHTML(formatMoney(item.amount))}</td>
            <td>${escapeHTML(item.note || "—")}</td>
          </tr>`
      },
      "No main costs recorded for this month."
    );

    const dailyRows = renderRows(
      sortByNewest(data.dailyExpenses),
      {
        head: "<tr><th>Date</th><th>Category</th><th>Amount</th><th>Note</th></tr>",
        row: item => `
          <tr>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.category)}</td>
            <td>${escapeHTML(formatMoney(item.amount))}</td>
            <td>${escapeHTML(item.note || "—")}</td>
          </tr>`
      },
      "No daily expenses recorded for this month."
    );

    const debtRows = renderRows(
      sortByNewest(data.debts),
      {
        head: "<tr><th>Date</th><th>Type</th><th>Person</th><th>Amount</th><th>Status</th></tr>",
        row: item => `
          <tr>
            <td>${escapeHTML(item.date)}</td>
            <td>${item.type === "receivable" ? "Receive From" : "Pay To"}</td>
            <td>${escapeHTML(item.person)}</td>
            <td>${escapeHTML(formatMoney(item.amount))}</td>
            <td>${item.status === "settled" ? "Settled" : "Pending"}</td>
          </tr>`
      },
      "No debt/loan entries for this month."
    );

    const incomeRows = renderRows(
      sortByNewest(data.incomes),
      {
        head: "<tr><th>Date</th><th>Source</th><th>Amount</th><th>Note</th></tr>",
        row: item => `
          <tr>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.source)}</td>
            <td>${escapeHTML(formatMoney(item.amount))}</td>
            <td>${escapeHTML(item.note || "—")}</td>
          </tr>`
      },
      "No income entries for this month."
    );

    return `
      <div class="print-banner">
        <h1>Personal Finance Report — ${escapeHTML(getMonthName(state.selectedMonth))}</h1>
        <p>Period: ${escapeHTML(bounds.min)} to ${escapeHTML(bounds.max)} · Generated ${escapeHTML(new Date().toLocaleString("en-GB"))}</p>
      </div>
      <div class="print-kpi-grid">
        <div class="print-kpi-box"><span>Total Expense</span><strong>${escapeHTML(formatMoney(expenseTotal))}</strong></div>
        <div class="print-kpi-box"><span>Daily Cost</span><strong>${escapeHTML(formatMoney(dailyTotal))}</strong></div>
        <div class="print-kpi-box"><span>Main Cost</span><strong>${escapeHTML(formatMoney(mainTotal))}</strong></div>
        <div class="print-kpi-box"><span>Total Income</span><strong>${escapeHTML(formatMoney(incomeTotal))}</strong></div>
        <div class="print-kpi-box"><span>Net Cashflow</span><strong>${escapeHTML((netCashflow < 0 ? "-" : "") + formatMoney(Math.abs(netCashflow)))}</strong></div>
        <div class="print-kpi-box"><span>Receivable / Payable</span><strong>${escapeHTML(formatMoney(receivable))} / ${escapeHTML(formatMoney(payable))}</strong></div>
      </div>
      <h2 class="print-section-title">Main Cost Entries (${data.mainCosts.length})</h2>
      ${mainRows}
      <h2 class="print-section-title">Daily Expense Entries (${data.dailyExpenses.length})</h2>
      ${dailyRows}
      <h2 class="print-section-title">Debt / Loan Records (${data.debts.length})</h2>
      ${debtRows}
      <h2 class="print-section-title">Income Records (${data.incomes.length})</h2>
      ${incomeRows}
    `;
  }


  function printMonthlyReport() {
    if (!dom.printReportSheet) {
      window.print();
      return;
    }
    dom.printReportSheet.innerHTML = buildPrintReportHtml();
    document.body.classList.add("printing-report");

    const cleanup = () => {
      document.body.classList.remove("printing-report");
    };

    window.addEventListener("afterprint", cleanup, { once: true });
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1200);
    }, 60);
  }


  async function downloadMonthlyPdf() {
    const filename = `finance-report-${state.selectedMonth}.pdf`;
    try {
      const blob = createPdfBlob();
      const isNativeCapacitor = Boolean(
        window.Capacitor &&
          typeof window.Capacitor.isNativePlatform === "function" &&
          window.Capacitor.isNativePlatform()
      );
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      if (
        (isNativeCapacitor || isIOS) &&
        typeof File === "function" &&
        navigator.share &&
        navigator.canShare
      ) {
        const pdfFile = new File([blob], filename, { type: "application/pdf" });
        if (navigator.canShare({ files: [pdfFile] })) {
          try {
            await navigator.share({
              files: [pdfFile],
              title: `Finance Report - ${getMonthName(state.selectedMonth)}`
            });
            showToast("Monthly PDF ready to save or share.");
            return;
          } catch (shareErr) {
            if (shareErr && shareErr.name === "AbortError") {
              return;
            }
          }
        }
      }

      if (isNativeCapacitor) {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result || "");
          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
        };
        reader.readAsDataURL(blob);
        showToast("Exporting monthly PDF...");
        return;
      }

      downloadBlob(blob, filename);
      showToast("Monthly PDF downloaded.");
    } catch (error) {
      console.error("PDF error:", error);
      showToast("Could not generate PDF. Opening print view...", "error");
      printMonthlyReport();
    }
  }


  dom.downloadPdfBtn.addEventListener(
    "click",
    downloadMonthlyPdf
  );


  if (dom.printPdfBtn) {
    dom.printPdfBtn.addEventListener(
      "click",
      printMonthlyReport
    );
  }


  dom.dashboardPdfBtn.addEventListener(
    "click",
    downloadMonthlyPdf
  );


  if (dom.topbarPdfBtn) {
    dom.topbarPdfBtn.addEventListener(
      "click",
      downloadMonthlyPdf
    );
  }


  /* =========================================================
     THEME TOGGLE (LIGHT / DARK)
  ========================================================= */

  function applyTheme(theme) {
    const resolved =
      theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute(
      "data-theme",
      resolved
    );
    const metaTheme = document.querySelector(
      'meta[name="theme-color"]'
    );
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        resolved === "dark"
          ? "#2c3136"
          : "#A8C1C5"
      );
    }
  }


  function initTheme() {
    const saved =
      localStorage.getItem(THEME_KEY);
    if (saved) {
      applyTheme(saved);
      return;
    }
    applyTheme("light");
  }


  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.addEventListener(
      "click",
      () => {
        const current =
          document.documentElement.getAttribute(
            "data-theme"
          ) === "dark"
            ? "dark"
            : "light";
        const next =
          current === "dark"
            ? "light"
            : "dark";
        localStorage.setItem(
          THEME_KEY,
          next
        );
        applyTheme(next);
      }
    );
  }


  /* =========================================================
     RENDER ALL
  ========================================================= */

  function renderAll() {
    const monthData =
      getCurrentMonthData();

    if (
      !dom.monthPicker.value
    ) {
      dom.monthPicker.value =
        state.selectedMonth;
    }

    renderSummary();
    renderDashboardInsights();
    renderDashboardRecent();

    updateCategoryFilter();

    renderDailyExpenseList();
    renderMainCosts();
    renderDebts();
    renderIncomes();

    renderDailyBarChart(
      dom.dashboardDailyChart
    );

    renderAnalytics();

    saveStore();
  }


  /* =========================================================
     WINDOW RESIZE
     Rebuild chart without page zooming
  ========================================================= */

  let resizeTimer = null;

  window.addEventListener(
    "resize",
    () => {
      clearTimeout(
        resizeTimer
      );

      resizeTimer =
        setTimeout(() => {
          renderDailyBarChart(
            dom.dashboardDailyChart
          );

          renderDailyBarChart(
            dom.analyticsDailyChart
          );
        }, 180);
    }
  );


  /* =========================================================
     INITIALIZE
  ========================================================= */

  function init() {
    initTheme();

    state =
      normalizeStore(state);

    state.months[
      state.selectedMonth
    ] =
      state.months[
        state.selectedMonth
      ] ||
      createEmptyMonth();

    dom.monthPicker.value =
      state.selectedMonth;

    updateDateInputLimits();
    refreshOptionSelects();

    resetDailyExpenseForm();
    resetMainCostForm();
    resetDebtForm();
    resetIncomeForm();

    navigateTo("dashboard");

    renderAll();

    saveStore();
  }


  init();

})();