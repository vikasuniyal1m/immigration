(function () {
  // Dummy record mirrors the default record in /nzeta/check-status.js (DEFAULT_RECORDS).
  // check-status.js is not modified; we only read the same data it seeds into localStorage.
  var DEFAULT_RECORDS = [
    {
      id: "r67a07f2420de4ca4",
      etaReferenceNumber: "Demo1232",
      passportNumber: "C9204843",
      citizenship: "India",
      etaStatus: "Approved",
      etaExpiryDate: "2029-12-20",
      conditions: "",
      passportExpiryDate: "2033-01-24",
      dateOfBirth: "15-04-1990",
      updatedAt: "",
      familyName: "SINGH",
      firstNames: "MANDEEP",
      passportNationality: "India",
      gender: "Male",
      consentGiven: true,
      inzClientNumber: "12345678",
      visaType: "WORK",
      visaCategory: "Accredited Employer Work Visa (AEWV)",
      visaStartDate: "2026-12-20",
      firstEntryBefore: "2027-12-20",
      numberOfEntries: "Multiple",
      visaExpiryDate: "2029-12-20",
      approvedEmployer: "Kiwi Crown Logistics Limited",
      occupation: "Warehouse Supervisor (ANZSCO 599612)",
      workLocation: "Auckland, New Zealand",
      enquiryDate: "2026-12-16",
      validAsAt: "2026-12-16"
    }
  ];

  function loadRecords() {
    var list = [];
    try {
      var raw = localStorage.getItem("nzetaLocalRecords");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed.slice();
      }
    } catch (e) {}
    // Always include the default dummy record(s) so the demo entry stays matchable,
    // even if localStorage already holds a record with the same id.
    return list.concat(DEFAULT_RECORDS);
  }

  function norm(s) {
    return String(s == null ? "" : s).trim().toUpperCase().replace(/\s+/g, " ");
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  }

  // For <select> fields, match on the visible option text (e.g. "India", "Male")
  // instead of the ASP.NET option value (e.g. "102", "m").
  function selText(id) {
    var el = document.getElementById(id);
    if (!el || el.selectedIndex < 0) return "";
    var opt = el.options[el.selectedIndex];
    return opt ? String(opt.text || "").trim() : "";
  }

  function pad2(n) {
    n = String(n);
    return n.length < 2 ? "0" + n : n;
  }

  // Normalise any supported date string to canonical yyyy-mm-dd so form input
  // and stored records can be compared regardless of separator or order.
  function toISO(s) {
    s = String(s == null ? "" : s).trim();
    if (!s) return "";
    var m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
    if (m) return m[1] + "-" + pad2(m[2]) + "-" + pad2(m[3]);
    m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/);
    if (m) return m[3] + "-" + pad2(m[2]) + "-" + pad2(m[1]);
    m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2})$/);
    if (m) {
      var yy = parseInt(m[3], 10);
      var yyyy = yy < 50 ? 2000 + yy : 1900 + yy;
      return yyyy + "-" + pad2(m[2]) + "-" + pad2(m[1]);
    }
    return s;
  }

  // Only return a record when every detail the user actually entered on the form
  // matches that record. No passport-only (or any other) fallback.
  function findMatch(form) {
    var records = loadRecords();
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (norm(r.familyName) !== norm(form.family)) continue;
      if (norm(r.passportNumber) !== norm(form.passport)) continue;
      if (form.nationality && norm(r.passportNationality) !== norm(form.nationality)) continue;
      if (form.gender && norm(r.gender) !== norm(form.gender)) continue;
      if (form.dob && toISO(r.dateOfBirth) !== toISO(form.dob)) continue;
      if (form.visaStart && toISO(r.visaStartDate) !== toISO(form.visaStart)) continue;
      return r;
    }
    return null;
  }

  // The AjaxControlToolkit calendar does not load in this static clone, so wire the
  // calendar icons to a native date picker that writes back dd/mm/yyyy.
  function setupDatePicker(iconId, targetInputId) {
    var icon = document.getElementById(iconId);
    var target = document.getElementById(targetInputId);
    if (!icon || !target) return;

    var picker = document.createElement("input");
    picker.type = "date";
    picker.setAttribute("aria-hidden", "true");
    picker.tabIndex = -1;
    picker.style.position = "absolute";
    picker.style.width = "1px";
    picker.style.height = "1px";
    picker.style.opacity = "0";
    picker.style.border = "0";
    picker.style.padding = "0";
    picker.style.pointerEvents = "none";
    (icon.parentNode || document.body).appendChild(picker);

    function openPicker(e) {
      if (e) e.preventDefault();
      var iso = toISO(target.value);
      picker.value = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : "";
      if (typeof picker.showPicker === "function") {
        try {
          picker.showPicker();
          return;
        } catch (err) {}
      }
      picker.focus();
      picker.click();
    }

    icon.addEventListener("click", openPicker);
    if (icon.parentNode && icon.parentNode.tagName === "A") {
      icon.parentNode.addEventListener("click", openPicker);
    }
    picker.addEventListener("change", function () {
      if (!picker.value) return;
      var p = picker.value.split("-"); // yyyy-mm-dd
      target.value = p[2] + "/" + p[1] + "/" + p[0]; // dd/mm/yyyy
    });
  }

  // The page registers beforeunload handlers (DisableButton) that can cancel our
  // client-side navigation; neutralise them before any of them run.
  window.addEventListener("beforeunload", function (ev) {
    ev.stopImmediatePropagation();
  }, true);

  setupDatePicker("innerContainer_mainContent_DatePickerControl1", "innerContainer_mainContent_DateOfBirthControl");
  setupDatePicker("innerContainer_mainContent_DatePickerControl2", "innerContainer_mainContent_VisaStartDateControl");

  var btn = document.getElementById("innerContainer_mainContent_CheckButton") ||
            document.getElementById("checkVisaBlueBtn");
  if (!btn) return;
  // Stop the ASP.NET postback / spinner handler; we handle the check locally.
  btn.removeAttribute("onclick");
  btn.onclick = null;
  btn.setAttribute("type", "button");

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    var form = {
      family: val("innerContainer_mainContent_FamilyNameControl"),
      passport: val("innerContainer_mainContent_PassportNumberControl"),
      nationality: selText("innerContainer_mainContent_NationalityControl"),
      gender: selText("innerContainer_mainContent_GenderControl"),
      dob: val("innerContainer_mainContent_DateOfBirthControl"),
      visaStart: val("innerContainer_mainContent_VisaStartDateControl")
    };

    if (!norm(form.family) || !norm(form.passport)) {
      alert("Please enter Family Name and Passport Number to check a visa.");
      return;
    }

    var match = findMatch(form);
    if (!match) {
      alert("No matching visa record was found for the details entered.");
      return;
    }

    try {
      sessionStorage.setItem("vvsResult", JSON.stringify(match));
    } catch (err) {}
    // The page sets onbeforeunload to disable the form; clear it before navigating,
    // and defer so the navigation runs outside this click gesture.
    window.onbeforeunload = null;
    setTimeout(function () {
      window.location.assign("result/?t=" + Date.now());
    }, 0);
  });
})();
