(function () {
  (function initLogin() {
    var overlay = document.getElementById("login-overlay");
    var form = document.getElementById("login-form");
    var errorEl = document.getElementById("login-error");
    var userIn = document.getElementById("login-username");
    var passIn = document.getElementById("login-password");
    if (!overlay || !form) return;
    try {
      if (sessionStorage.getItem("nzetaLoggedIn") === "1") {
        overlay.hidden = true;
        return;
      }
    } catch (e) {}
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var u = (userIn.value || "").trim();
      var p = (passIn.value || "").trim();
      if (u === "CPCONSULENZA@GMAIL.COM" && p === "CPCONSULENZA1221") {
        try { sessionStorage.setItem("nzetaLoggedIn", "1"); } catch (e) {}
        overlay.hidden = true;
        if (errorEl) errorEl.hidden = true;
      } else {
        if (errorEl) errorEl.hidden = false;
      }
    });
  })();

  var passportRe = /^[A-Za-z0-9.-]+$/;
  var etaNumRe = /\d+/;
  var MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function monthToIso(monthName) {
    var i = MONTHS.indexOf(monthName);
    return i < 0 ? "" : pad2(i + 1);
  }

  function syncDmyHidden(prefix) {
    var day = document.getElementById(prefix + "_day");
    var month = document.getElementById(prefix + "_month");
    var year = document.getElementById(prefix + "_year");
    var hidden = document.getElementById(prefix);
    if (!day || !month || !year || !hidden) return;
    if (!day.value || !month.value || !year.value) {
      hidden.value = "";
      return;
    }
    hidden.value = year.value + "-" + monthToIso(month.value) + "-" + day.value;
  }

  function fillBioDmySelects() {
    var today = new Date();
    var y = today.getFullYear();
    [
      ["qPassportExpiryDate", y, y + 20],
      ["qDOB", y - 115, y],
    ].forEach(function (row) {
      var prefix = row[0];
      var daySel = document.getElementById(prefix + "_day");
      var monthSel = document.getElementById(prefix + "_month");
      var yearSel = document.getElementById(prefix + "_year");
      if (!daySel || daySel.options.length > 1) return;
      for (var d = 1; d <= 31; d++) {
        var od = document.createElement("option");
        od.value = pad2(d);
        od.textContent = pad2(d);
        daySel.appendChild(od);
      }
      MONTHS.forEach(function (m) {
        var om = document.createElement("option");
        om.value = m;
        om.textContent = m;
        monthSel.appendChild(om);
      });
      for (var yy = row[1]; yy <= row[2]; yy++) {
        var oy = document.createElement("option");
        oy.value = String(yy);
        oy.textContent = String(yy);
        yearSel.appendChild(oy);
      }
      [daySel, monthSel, yearSel].forEach(function (el) {
        el.addEventListener("change", function () {
          syncDmyHidden(prefix);
        });
      });
    });
  }

  function resetBioDmy() {
    ["qPassportExpiryDate", "qDOB"].forEach(function (prefix) {
      ["_day", "_month", "_year"].forEach(function (suf) {
        var el = document.getElementById(prefix + suf);
        if (el) el.value = "";
      });
      syncDmyHidden(prefix);
    });
  }

  var i18n = {
    en: {
      pageTitle: "Check your NZeTA status",
      intro: "Use this form to check the status of your NZeTA.",
      required: "Required field",
      qEtaHolder: "Do you have an NZeTA reference number?",
      qEtaHolderHelp: "You can find this in your acknowledgement email.",
      yes: "Yes",
      no: "No",
      qEtaNumber: "Enter your NZeTA reference number",
      qEtaNumberHelp: "Enter the reference from your acknowledgement email.",
      qPassportNumber: "Passport number",
      qPassportNumberYes: "Enter your passport number exactly as it appears on your passport",
      qPassportHelp: "Enter the passport number used for the NZeTA request.",
      qCitizenship: "Nationality as shown on the passport you will use to travel to New Zealand",
      qCitizenshipHelp: "Start typing to find your passport nationality.",
      qPassportExpiryDate: "Passport expiry date",
      qPassportExpiryHelp: "As shown in the passport (day / month / year).",
      qDOB: "Date of birth",
      qDOBHelp: "As shown in the passport.",
      btnSearch: "Search",
      btnCheckAnother: "CHECK ANOTHER NZeTA STATUS",
      resultHeader: "Your NZeTA status",
      errHolder: "Select Yes or No.",
      errEta: "Enter your NZeTA reference number.",
      errEtaInvalid: "Enter a valid NZeTA reference number containing digits.",
      errPass: "Enter your passport number.",
      errPassInvalid: "Passport number can include letters, numbers, hyphens and full stops only.",
      errCit: "Select citizenship / nationality of passport.",
      errExp: "Enter passport expiry date.",
      errDob: "Enter date of birth.",
      errDobFuture: "Date of birth cannot be in the future.",
      problemTitle: "There is a problem",
      problemBody: "Check the highlighted fields and try again.",
      notFoundTitle: "No matching NZeTA found",
      notFoundBody:
        "We could not find an NZeTA matching the details you entered. Check your reference number, passport details and citizenship, then try again.",
      refLabel: "NZeTA reference number",
      statusLabel: "NZeTA status",
      expiryLabel: "NZeTA expiry date",
      conditionsLabel: "NZeTA travel conditions",
      passLabel: "Passport number",
      passExpLabel: "Passport expiry",
    },
    "zh-CN": {
      pageTitle: "查询您的 NZeTA 状态",
      intro: "使用此表格查询您的 NZeTA 状态。",
      required: "必填项",
      qEtaHolder: "您是否有 NZeTA 参考编号？",
      qEtaHolderHelp: "如果您有确认邮件中的 NZeTA 参考编号，请选择“是”。如果没有参考编号而需要使用护照信息查询，请选择“否”。",
      yes: "是",
      no: "否",
      qEtaNumber: "请输入您的 NZeTA 参考编号",
      qEtaNumberHelp: "请输入确认邮件中的参考编号。",
      qPassportNumber: "护照号码",
      qPassportNumberYes: "请准确输入护照上显示的护照号码",
      qPassportHelp: "请输入申请 NZeTA 时使用的护照号码。",
      qCitizenship: "您将用于前往新西兰的护照上显示的国籍",
      qCitizenshipHelp: "开始输入以查找护照国籍。",
      qPassportExpiryDate: "护照有效期",
      qPassportExpiryHelp: "以护照上显示的日期为准（日 / 月 / 年）。",
      qDOB: "出生日期",
      qDOBHelp: "以护照上显示的日期为准。",
      btnSearch: "搜索",
      btnCheckAnother: "查询另一个",
      resultHeader: "您的 NZeTA 状态",
      errHolder: "请选择是或否。",
      errEta: "请输入您的 NZeTA 参考编号。",
      errEtaInvalid: "请输入包含数字的有效 NZeTA 参考编号。",
      errPass: "请输入护照号码。",
      errPassInvalid: "护照号码只能包含字母、数字、连字符和句点。",
      errCit: "请选择护照国籍 / 公民身份。",
      errExp: "请输入护照有效期。",
      errDob: "请输入出生日期。",
      errDobFuture: "出生日期不能是未来日期。",
      problemTitle: "出现问题",
      problemBody: "请检查标出的字段后重试。",
      notFoundTitle: "未找到匹配的 NZeTA",
      notFoundBody: "我们找不到与您输入的信息匹配的 NZeTA。请检查参考编号、护照信息和国籍后重试。",
      refLabel: "NZeTA 参考编号",
      statusLabel: "NZeTA 状态",
      expiryLabel: "NZeTA 有效期",
      conditionsLabel: "NZeTA 旅行条件",
      passLabel: "护照号码",
      passExpLabel: "护照有效期",
    },
  };

  var lang = "en";
  function t(key) {
    return (i18n[lang] && i18n[lang][key]) || i18n.en[key] || key;
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && t(key)) el.textContent = t(key);
    });
    document.documentElement.lang = lang === "zh-CN" ? "zh-CN" : "en";
    var en = document.getElementById("label-en");
    var zh = document.getElementById("label-zh");
    if (en) en.classList.toggle("active", lang === "en");
    if (zh) zh.classList.toggle("active", lang === "zh-CN");
    if (els.helpBtn && t("qEtaHolderHelp")) {
      els.helpBtn.setAttribute("title", t("qEtaHolderHelp"));
    }
    if (els.helpText && t("qEtaHolderHelp")) {
      els.helpText.textContent = t("qEtaHolderHelp");
    }
  }

  var els = {
    busy: document.getElementById("busy"),
    pageAlert: document.getElementById("page-alert"),
    searchCriteria: document.getElementById("search-criteria"),
    guidance: document.getElementById("checkstatus-guidance"),
    searchResult: document.getElementById("search-result"),
    resultList: document.getElementById("result-list"),
    etaSearch: document.getElementById("eta-search"),
    etaSearchWrap: document.getElementById("eta-search-wrap"),
    bioSearch: document.getElementById("biographic-search"),
    bioSearchWrap: document.getElementById("biographic-search-wrap"),
    searchFooter: document.getElementById("search-footer"),
    btnSearch: document.getElementById("btnSearch"),
    btnCheckAnother: document.getElementById("btn-recheck-status"),
    menuToggle: document.getElementById("menu-toggle"),
    menuClose: document.getElementById("menu-close"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    nationalityList: document.getElementById("nationality-list"),
    localeToggle: document.getElementById("mat-mdc-slide-toggle-1-button"),
    cookieBanner: document.getElementById("cookie-banner"),
    cookieAccept: document.getElementById("cookie-accept"),
    helpBtn: document.getElementById("help-qEtaHolder"),
    helpText: document.getElementById("cdk-describedby-message-ng-1-2"),
  };

  (window.NZETA_NATIONALITIES || []).forEach(function (n) {
    var opt = document.createElement("option");
    opt.value = n;
    if (els.nationalityList) els.nationalityList.appendChild(opt);
  });

  if (els.menuToggle && els.mobileDrawer) {
    function setDrawerOpen(open) {
      els.mobileDrawer.hidden = !open;
      els.mobileDrawer.style.visibility = open ? "visible" : "hidden";
      els.menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    els.menuToggle.addEventListener("click", function () {
      setDrawerOpen(els.mobileDrawer.hidden);
    });
    if (els.menuClose) {
      els.menuClose.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
  }

  if (els.localeToggle) {
    els.localeToggle.addEventListener("click", function () {
      lang = lang === "en" ? "zh-CN" : "en";
      var on = lang === "zh-CN";
      els.localeToggle.setAttribute("aria-checked", on ? "true" : "false");
      els.localeToggle.classList.toggle("mdc-switch--selected", on);
      els.localeToggle.classList.toggle("mdc-switch--unselected", !on);
      applyI18n();
    });
  }

  if (els.helpBtn && els.helpText) {
    els.helpBtn.addEventListener("click", function (e) {
      e.preventDefault();
    });
  }

  try {
    if (localStorage.getItem("nzetaCookieAccept") === "1" && els.cookieBanner) {
      els.cookieBanner.hidden = true;
    }
  } catch (e) {}

  if (els.cookieAccept) {
    els.cookieAccept.addEventListener("click", function () {
      if (els.cookieBanner) els.cookieBanner.hidden = true;
      try {
        localStorage.setItem("nzetaCookieAccept", "1");
      } catch (e) {}
    });
  }

  function showBusy(on) {
    if (els.busy) els.busy.hidden = !on;
  }

  function clearErrors() {
    document.querySelectorAll(".field-error, .errorMessage").forEach(function (e) {
      e.hidden = true;
      e.textContent = "";
    });
    document.querySelectorAll("input.is-invalid").forEach(function (i) {
      i.classList.remove("is-invalid");
    });
    document.querySelectorAll('.input-wrapper[showerror="true"]').forEach(function (w) {
      w.setAttribute("showerror", "false");
    });
    document.querySelectorAll('mat-select[showerror="true"]').forEach(function (s) {
      s.setAttribute("showerror", "false");
    });
    if (els.pageAlert) {
      els.pageAlert.hidden = true;
      els.pageAlert.innerHTML = "";
    }
  }

  function setError(id, msg) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    if (!err && id === "inz-txt-1") err = document.getElementById("qEtaNumber-error");
    if (!err && id === "inz-txt-2") err = document.getElementById("qPassportNumberYes-error");
    if (!input && id === "qPassportNumberNo") input = document.getElementById("inz-txt-3");
    if (input) {
      input.classList.add("is-invalid");
      var wrap = input.closest(".input-wrapper");
      if (wrap) wrap.setAttribute("showerror", "true");
      var sel = input.closest("mat-select") || document.getElementById("inz-select-autocomplete-3");
      if (id === "qCitizenshipYes" && sel) sel.setAttribute("showerror", "true");
    }
    if (id === "qCitizenshipNo") {
      var selNo = document.getElementById("inz-select-autocomplete-4");
      if (selNo) selNo.setAttribute("showerror", "true");
    }
    if (id === "qPassportExpiryDate" || id === "qDOB") {
      var dateWrap = document.querySelector('[data-date-field="' + id + '"]');
      if (dateWrap) dateWrap.setAttribute("showerror", "true");
    }
    if (err) {
      err.hidden = false;
      err.textContent = msg;
    }
  }

  function pageAlert(type, title, body) {
    if (!els.pageAlert) return;
    els.pageAlert.hidden = false;
    els.pageAlert.innerHTML =
      '<div class="alert alert--' +
      type +
      '"><h3>' +
      title +
      "</h3>" +
      (body ? "<p>" + body + "</p>" : "") +
      "</div>";
  }

  function holderValue() {
    var checked = document.querySelector('input[name="mat-radio-group-0"]:checked');
    return checked ? checked.value : undefined;
  }

  function syncForms() {
    var v = holderValue();
    var show = v !== undefined;
    els.searchFooter.hidden = !show;
    if (els.etaSearchWrap) {
      els.etaSearchWrap.hidden = v !== "true";
      els.etaSearchWrap.setAttribute("aria-hidden", v !== "true" ? "true" : "false");
    } else if (els.etaSearch) els.etaSearch.hidden = v !== "true";
    if (els.bioSearchWrap) {
      els.bioSearchWrap.hidden = v !== "false";
      els.bioSearchWrap.setAttribute("aria-hidden", v !== "false" ? "true" : "false");
    } else if (els.bioSearch) els.bioSearch.hidden = v !== "false";

    document.querySelectorAll('input[name="mat-radio-group-0"]').forEach(function (r) {
      var btn = r.closest("mat-radio-button");
      if (!btn) return;
      var on = r.checked;
      btn.classList.toggle("mat-mdc-radio-checked", on);
      r.tabIndex = on ? 0 : -1;
    });
    var group = document.getElementById("inz-radio-group-1");
    if (group) {
      group.classList.toggle("ng-invalid", v === undefined);
      group.classList.toggle("ng-valid", v !== undefined);
      group.classList.toggle("ng-dirty", v !== undefined);
      group.classList.toggle("ng-touched", v !== undefined);
      group.classList.toggle("ng-pristine", v === undefined);
      group.classList.toggle("ng-untouched", v === undefined);
    }
  }

  document.querySelectorAll('input[name="mat-radio-group-0"]').forEach(function (r) {
    r.addEventListener("change", function () {
      clearErrors();
      syncForms();
    });
  });
  document.querySelectorAll("mat-radio-button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var r = btn.querySelector('input[type="radio"]');
      if (r && !r.checked) {
        r.checked = true;
        r.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });

  function validate() {
    clearErrors();
    var ok = true;
    var holder = holderValue();
    if (holder === undefined) {
      setError("qEtaHolder", t("errHolder"));
      ok = false;
      pageAlert("sorry", t("problemTitle"), t("problemBody"));
      return false;
    }

    if (holder === "true") {
      var eta = document.getElementById("inz-txt-1").value.trim();
      var pass = document.getElementById("inz-txt-2").value.trim();
      var cit = document.getElementById("qCitizenshipYes").value.trim();
      if (!eta) {
        setError("inz-txt-1", t("errEta"));
        ok = false;
      } else if (!etaNumRe.test(eta)) {
        setError("inz-txt-1", t("errEtaInvalid"));
        ok = false;
      }
      if (!pass) {
        setError("inz-txt-2", t("errPass"));
        ok = false;
      } else if (!passportRe.test(pass)) {
        setError("inz-txt-2", t("errPassInvalid"));
        ok = false;
      }
      if (!cit) {
        setError("qCitizenshipYes", t("errCit"));
        ok = false;
      }
    } else {
      syncDmyHidden("qPassportExpiryDate");
      syncDmyHidden("qDOB");
      var pass2 = document.getElementById("inz-txt-3").value.trim();
      var cit2 = document.getElementById("qCitizenshipNo").value.trim();
      var exp = document.getElementById("qPassportExpiryDate").value;
      var dob = document.getElementById("qDOB").value;
      if (!pass2) {
        setError("qPassportNumberNo", t("errPass"));
        ok = false;
      } else if (!passportRe.test(pass2)) {
        setError("qPassportNumberNo", t("errPassInvalid"));
        ok = false;
      }
      if (!cit2) {
        setError("qCitizenshipNo", t("errCit"));
        ok = false;
      }
      if (!exp) {
        setError("qPassportExpiryDate", t("errExp"));
        ok = false;
      }
      if (!dob) {
        setError("qDOB", t("errDob"));
        ok = false;
      } else {
        var dobDate = new Date(dob);
        if (dobDate > new Date()) {
          setError("qDOB", t("errDobFuture"));
          ok = false;
        }
      }
    }

    if (!ok) pageAlert("sorry", t("problemTitle"), t("problemBody"));
    return ok;
  }

  function formatDateNZ(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-NZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Pacific/Auckland",
    });
  }

  var STORAGE_KEY = "nzetaLocalRecords";
  var ADMIN_PASS = "@331KyaBtau";
  var ADMIN_SESSION = "nzetaAdminUnlocked";
  var recordsCache = null;

  var DEFAULT_RECORDS = [
    {
      id: "r67a07f2420de4ca4",
      etaReferenceNumber: "E10857749",
      passportNumber: "AE790592",
      citizenship: "India",
      etaStatus: "Approved",
      etaExpiryDate: "2029-12-09",
      conditions:
        "The NZeTA authorises you to travel to and enter New Zealand for the purpose of employment, subject to the conditions and validity of your visa. You must comply with all visa conditions while in New Zealand.",
      passportExpiryDate: "2035-08-06",
      dateOfBirth: "10-03-1994",
      updatedAt: "",
    },
  ];

  function norm(s) {
    return String(s || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, " ");
  }

  function statusClassFor(status) {
    var s = String(status || "").toLowerCase();
    if (s.indexOf("issued") !== -1 || s.indexOf("approved") !== -1) return "status-issued";
    if (s.indexOf("pending") !== -1) return "status-pending";
    return "status-invalid";
  }

  function loadRecordsLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_RECORDS.slice();
      var list = JSON.parse(raw);
      if (!Array.isArray(list) || !list.length) return DEFAULT_RECORDS.slice();
      return list;
    } catch (e) {
      return DEFAULT_RECORDS.slice();
    }
  }

  function cacheLocal(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
    recordsCache = list;
  }

  function loadRecords() {
    if (Array.isArray(recordsCache) && recordsCache.length) return recordsCache;
    var list = loadRecordsLocal();
    recordsCache = list;
    return list;
  }

  function fetch
