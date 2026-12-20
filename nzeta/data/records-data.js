/* =============================================================================
   NZeTA / Visa Verification  —  DATA FILE  (yahi file me data daalo)

   - Niche NZETA_RECORDS ki list me records add / edit karo.
   - Ek record = ek { ... } block. Naya add karne ke liye upar jaisa ek aur
     block comma ( , ) ke saath daal do.
   - File save karo, phir page refresh karo. Bas.
   - Ye data DONO jagah dikhega:
        * Check Status (NZeTA)         -> passport number se match (status + conditions)
        * Visa Verification            -> family name + passport number se match
   - Dates "yyyy-mm-dd" format me (jaise 1990-04-15).
   - "nationality" field dono me chali jaati hai (citizenship + passport nationality).
     Country naam exactly site ke dropdown jaisa ho (jaise "India").
   - "conditions" field Check Status me bhi dikhti hai aur Visa Verification
     result page pe bhi (agar record family name se match ho).
   - "occupation", "visaCategory" aur baaki visa fields apni marzi se bhar sakte ho.
   - "id" likhne ki zaroorat NAHI — auto ban jaati hai (file_<PASSPORT>).
     (Chaho to khud bhi de sakte ho, jaise "r67a07f2420de4ca4".)
   ============================================================================= */

/* Status ke hisaab se ready-made conditions text (chahoge to badal sakte ho) */
var C_APPROVED   = "The NZeTA authorises you to travel to and enter New Zealand for the purpose of employment, subject to the conditions and validity of your visa. You must comply with all visa conditions while in New Zealand.";
var C_REFUSED    = "The NZeTA Work Visa application has been declined by the New Zealand immigration authorities due to insufficient or incomplete supporting documentation. The applicant was unable to provide adequate documentation and evidence to satisfy the visa requirements.";
var C_DECLINED   = "The application was declined as the employer's current recruitment requirement had been fulfilled and no further positions were available at the time of assessment.";
var C_PROCESSING = "Your NZeTA Work Visa application is currently under processing. A final decision on your application is pending. You are not authorised to enter or work in New Zealand until the visa has been approved and issued.";

window.NZETA_RECORDS = [

  /* ===========================================================================
     TEMPLATE — niche wale block ko copy karo, uske comment marks hatao,
     apni value bharo. "id" mat likho — auto ban jaati hai.
     Jo field na chahiye use "" (khaali) chhod do.
     ---------------------------------------------------------------------------
  {
    familyName:         "",     // Visa Verification me zaroori
    firstNames:         "",
    dateOfBirth:        "",     // yyyy-mm-dd  (jaise 1992-06-10)
    gender:             "",     // Male / Female
    nationality:        "India",
    inzClientNumber:    "",
    passportNumber:     "",     // ZAROORI — isi se match hota hai
    passportExpiryDate: "",     // yyyy-mm-dd

    etaReferenceNumber: "",
    etaStatus:          "Approved",   // Approved / In Processing / Refused / Declined
    etaExpiryDate:      "",
    conditions:         C_APPROVED,   // ya apna text "...."

    visaType:           "WORK",
    visaCategory:       "",     // apni marzi se, jaise "Accredited Employer Work Visa (AEWV)"
    visaStartDate:      "",
    firstEntryBefore:   "",
    numberOfEntries:    "Multiple",
    visaExpiryDate:     "",

    approvedEmployer:   "",
    occupation:         "",     // apni marzi se, jaise "Forklift Operator (ANZSCO 721311)"
    workLocation:       "",

    enquiryDate:        "",
    validAsAt:          ""
  },
     =========================================================================== */

  /* ---- Full demo record (Visa Verification + Check Status dono) ---- */
  {
    familyName:         "SINGH",
    firstNames:         "MANDEEP",
    dateOfBirth:        "1990-04-15",
    gender:             "Male",
    nationality:        "India",
    inzClientNumber:    "12345678",
    passportNumber:     "C9204843",
    passportExpiryDate: "2033-01-24",

    etaReferenceNumber: "Demo1232",
    etaStatus:          "Approved",
    etaExpiryDate:      "2029-12-20",
    conditions:         C_APPROVED,

    visaType:           "WORK",
    visaCategory:       "Accredited Employer Work Visa (AEWV)",
    visaStartDate:      "2026-12-20",
    firstEntryBefore:   "2027-12-20",
    numberOfEntries:    "Multiple",
    visaExpiryDate:     "2029-12-20",

    approvedEmployer:   "Kiwi Crown Logistics Limited",
    occupation:         "Warehouse Supervisor (ANZSCO 599612)",
    workLocation:       "Auckland, New Zealand",

    enquiryDate:        "2026-12-16",
    validAsAt:          "2026-12-16"
  },

  /* ---- NZeTA Check Status records (passport + status + conditions) ---- */
  { passportNumber: "B8055508", nationality: "India", etaReferenceNumber: "E10857749", etaStatus: "Approved",      etaExpiryDate: "2029-12-02", passportExpiryDate: "2033-01-24", dateOfBirth: "25-01-1988", conditions: C_APPROVED },
  { passportNumber: "S8789679", nationality: "India", etaReferenceNumber: "E10857804", etaStatus: "Approved",      etaExpiryDate: "2029-12-02", passportExpiryDate: "2029-06-19", conditions: C_APPROVED },
  { passportNumber: "R3948175", nationality: "India", etaReferenceNumber: "E10857821", etaStatus: "Refused",       etaExpiryDate: "",           passportExpiryDate: "2031-02-14", conditions: C_REFUSED },
  { passportNumber: "BD200090", nationality: "India", etaReferenceNumber: "E10857846", etaStatus: "Approved",      etaExpiryDate: "2029-11-01", passportExpiryDate: "2036-08-12", conditions: C_APPROVED },
  { passportNumber: "A4671938", nationality: "India", etaReferenceNumber: "E10857873", etaStatus: "Declined",      etaExpiryDate: "",           passportExpiryDate: "2029-10-05", conditions: C_DECLINED },
  { passportNumber: "V1443801", nationality: "India", etaReferenceNumber: "E10857902", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2031-07-29", conditions: C_PROCESSING },
  { passportNumber: "AE790592", nationality: "India", etaReferenceNumber: "E10857918", etaStatus: "Approved",      etaExpiryDate: "2029-12-09", passportExpiryDate: "2035-08-06", conditions: C_APPROVED },
  { passportNumber: "V5268194", nationality: "India", etaReferenceNumber: "E10857941", etaStatus: "Refused",       etaExpiryDate: "",           passportExpiryDate: "2029-12-11", conditions: C_REFUSED },
  { passportNumber: "T5853548", nationality: "India", etaReferenceNumber: "E10857967", etaStatus: "Approved",      etaExpiryDate: "2029-12-06", passportExpiryDate: "2029-06-10", conditions: C_APPROVED },
  { passportNumber: "D4729361", nationality: "India", etaReferenceNumber: "E10857985", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-04-24", conditions: C_PROCESSING },
  { passportNumber: "H8592147", nationality: "India", etaReferenceNumber: "E10858013", etaStatus: "Approved",      etaExpiryDate: "2027-12-09", passportExpiryDate: "2030-12-09", conditions: C_APPROVED },
  { passportNumber: "C6317582", nationality: "India", etaReferenceNumber: "E10858036", etaStatus: "Declined",      etaExpiryDate: "",           passportExpiryDate: "2029-07-04", conditions: C_DECLINED },
  { passportNumber: "B7946253", nationality: "India", etaReferenceNumber: "E10858059", etaStatus: "Approved",      etaExpiryDate: "2027-06-21", passportExpiryDate: "2031-06-21", conditions: C_APPROVED },
  { passportNumber: "W4839176", nationality: "India", etaReferenceNumber: "E10858082", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-10-05", conditions: C_PROCESSING },
  { passportNumber: "W1439298", nationality: "India", etaReferenceNumber: "E10858107", etaStatus: "Approved",      etaExpiryDate: "2029-11-12", passportExpiryDate: "2032-07-13", conditions: C_APPROVED },
  { passportNumber: "L9374625", nationality: "India", etaReferenceNumber: "E10858124", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2031-02-12", conditions: C_PROCESSING },
  { passportNumber: "F5182736", nationality: "India", etaReferenceNumber: "E10858148", etaStatus: "Approved",      etaExpiryDate: "2026-07-13", passportExpiryDate: "2030-07-13", conditions: C_APPROVED },
  { passportNumber: "Q7463158", nationality: "India", etaReferenceNumber: "E10858173", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2029-09-17", conditions: C_PROCESSING },
  { passportNumber: "BG576237", nationality: "India", etaReferenceNumber: "E10858196", etaStatus: "Approved",      etaExpiryDate: "2029-12-01", passportExpiryDate: "2036-11-26", conditions: C_APPROVED },
  { passportNumber: "Y6815247", nationality: "India", etaReferenceNumber: "E10858215", etaStatus: "Refused",       etaExpiryDate: "",           passportExpiryDate: "2030-03-08", conditions: C_REFUSED },
  { passportNumber: "U8573164", nationality: "India", etaReferenceNumber: "E10858239", etaStatus: "Approved",      etaExpiryDate: "2027-11-04", passportExpiryDate: "2031-11-04", conditions: C_APPROVED },
  { passportNumber: "Z4639285", nationality: "India", etaReferenceNumber: "E10858264", etaStatus: "Approved",      etaExpiryDate: "2028-07-19", passportExpiryDate: "2030-07-19", conditions: C_APPROVED },
  { passportNumber: "X7195832", nationality: "India", etaReferenceNumber: "E10858287", etaStatus: "Approved",      etaExpiryDate: "2028-06-22", passportExpiryDate: "2029-06-22", conditions: C_APPROVED },
  { passportNumber: "K8342617", nationality: "India", etaReferenceNumber: "E10858309", etaStatus: "Approved",      etaExpiryDate: "2028-05-15", passportExpiryDate: "2031-05-15", conditions: C_APPROVED },
  { passportNumber: "M5927438", nationality: "India", etaReferenceNumber: "E10858334", etaStatus: "Approved",      etaExpiryDate: "2026-02-03", passportExpiryDate: "2030-02-03", conditions: C_APPROVED },
  { passportNumber: "P7618354", nationality: "India", etaReferenceNumber: "E10858358", etaStatus: "Refused",       etaExpiryDate: "",           passportExpiryDate: "2029-08-18", conditions: C_REFUSED },
  { passportNumber: "Y3506467", nationality: "India", etaReferenceNumber: "E10858381", etaStatus: "Approved",      etaExpiryDate: "2029-11-07", passportExpiryDate: "2034-06-18", conditions: C_APPROVED },
  { passportNumber: "T9752416", nationality: "India", etaReferenceNumber: "E10858406", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-05-07", conditions: C_PROCESSING },
  { passportNumber: "W0870398", nationality: "India", etaReferenceNumber: "E10858429", etaStatus: "Approved",      etaExpiryDate: "2029-11-07", passportExpiryDate: "2032-06-30", conditions: C_APPROVED },
  { passportNumber: "N6473825", nationality: "India", etaReferenceNumber: "E10858453", etaStatus: "Approved",      etaExpiryDate: "2027-12-25", passportExpiryDate: "2030-12-25", conditions: C_APPROVED },
  { passportNumber: "S8246159", nationality: "India", etaReferenceNumber: "E10858478", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2031-01-10", conditions: C_PROCESSING },
  { passportNumber: "V3917528", nationality: "India", etaReferenceNumber: "E10858501", etaStatus: "Approved",      etaExpiryDate: "2027-09-23", passportExpiryDate: "2030-09-23", conditions: C_APPROVED },
  { passportNumber: "J7584261", nationality: "India", etaReferenceNumber: "E10858526", etaStatus: "Refused",       etaExpiryDate: "2026-04-14", passportExpiryDate: "2029-04-14", conditions: C_REFUSED },
  { passportNumber: "D9163847", nationality: "India", etaReferenceNumber: "E10858549", etaStatus: "Approved",      etaExpiryDate: "2028-07-26", passportExpiryDate: "2031-07-26", conditions: C_APPROVED },
  { passportNumber: "H5271936", nationality: "India", etaReferenceNumber: "E10858572", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-11-02", conditions: C_PROCESSING },
  { passportNumber: "X2978739", nationality: "India", etaReferenceNumber: "E10858598", etaStatus: "Approved",      etaExpiryDate: "2029-09-27", passportExpiryDate: "2034-01-29", conditions: C_APPROVED },
  { passportNumber: "B4398175", nationality: "India", etaReferenceNumber: "E10858621", etaStatus: "Approved",      etaExpiryDate: "2028-02-20", passportExpiryDate: "2031-02-20", conditions: C_APPROVED },
  { passportNumber: "W7614283", nationality: "India", etaReferenceNumber: "E10858647", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-08-08", conditions: C_PROCESSING },
  { passportNumber: "S5456953", nationality: "India", etaReferenceNumber: "E10858670", etaStatus: "Approved",      etaExpiryDate: "2029-10-12", passportExpiryDate: "2029-01-16", conditions: C_APPROVED },
  { passportNumber: "L8472519", nationality: "India", etaReferenceNumber: "E10858694", etaStatus: "Refused",       etaExpiryDate: "2028-03-30", passportExpiryDate: "2031-03-30", conditions: C_REFUSED },
  { passportNumber: "AW783833", nationality: "India", etaReferenceNumber: "E10858718", etaStatus: "Approved",      etaExpiryDate: "2029-10-12", passportExpiryDate: "2036-09-17", conditions: C_APPROVED },
  { passportNumber: "Q5817436", nationality: "India", etaReferenceNumber: "E10858743", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2029-10-17", conditions: C_PROCESSING },
  { passportNumber: "E7693251", nationality: "India", etaReferenceNumber: "E10858769", etaStatus: "Approved",      etaExpiryDate: "2028-02-28", passportExpiryDate: "2031-02-28", conditions: C_APPROVED },
  { passportNumber: "AE719927", nationality: "India", etaReferenceNumber: "E10858792", etaStatus: "Approved",      etaExpiryDate: "2029-10-23", passportExpiryDate: "2035-08-01", conditions: C_APPROVED },
  { passportNumber: "U9251847", nationality: "India", etaReferenceNumber: "E10858816", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2029-12-21", conditions: C_PROCESSING },
  { passportNumber: "Z6735192", nationality: "India", etaReferenceNumber: "E10858841", etaStatus: "Approved",      etaExpiryDate: "2028-04-13", passportExpiryDate: "2031-04-13", conditions: C_APPROVED },
  { passportNumber: "X5148263", nationality: "India", etaReferenceNumber: "E10858867", etaStatus: "Refused",       etaExpiryDate: "2026-06-25", passportExpiryDate: "2030-06-25", conditions: C_REFUSED },
  { passportNumber: "K7926351", nationality: "India", etaReferenceNumber: "E10858890", etaStatus: "Approved",      etaExpiryDate: "2028-01-07", passportExpiryDate: "2030-01-07", conditions: C_APPROVED },
  { passportNumber: "M4638179", nationality: "India", etaReferenceNumber: "E10858914", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2031-11-18", conditions: C_PROCESSING },
  { passportNumber: "P8562941", nationality: "India", etaReferenceNumber: "E10858938", etaStatus: "Approved",      etaExpiryDate: "2026-04-29", passportExpiryDate: "2030-04-29", conditions: C_APPROVED },
  { passportNumber: "R6375218", nationality: "India", etaReferenceNumber: "E10858961", etaStatus: "Approved",      etaExpiryDate: "2027-08-12", passportExpiryDate: "2029-08-12", conditions: C_APPROVED },
  { passportNumber: "T4819637", nationality: "India", etaReferenceNumber: "E10858987", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2031-05-24", conditions: C_PROCESSING },
  { passportNumber: "A7295841", nationality: "India", etaReferenceNumber: "E10859010", etaStatus: "Approved",      etaExpiryDate: "2026-10-15", passportExpiryDate: "2030-10-15", conditions: C_APPROVED },
  { passportNumber: "N5186372", nationality: "India", etaReferenceNumber: "E10859034", etaStatus: "Refused",       etaExpiryDate: "2027-03-03", passportExpiryDate: "2029-03-03", conditions: C_REFUSED },
  { passportNumber: "S9462815", nationality: "India", etaReferenceNumber: "E10859058", etaStatus: "Approved",      etaExpiryDate: "2028-06-27", passportExpiryDate: "2031-06-27", conditions: C_APPROVED },
  { passportNumber: "V7359164", nationality: "India", etaReferenceNumber: "E10859081", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-02-11", conditions: C_PROCESSING },
  { passportNumber: "J4827519", nationality: "India", etaReferenceNumber: "E10859106", etaStatus: "Approved",      etaExpiryDate: "2027-09-22", passportExpiryDate: "2029-09-22", conditions: C_APPROVED },
  { passportNumber: "D6583147", nationality: "India", etaReferenceNumber: "E10859129", etaStatus: "Declined",      etaExpiryDate: "",           passportExpiryDate: "2031-12-06", conditions: C_DECLINED },
  { passportNumber: "H7936251", nationality: "India", etaReferenceNumber: "E10859153", etaStatus: "Approved",      etaExpiryDate: "2026-05-19", passportExpiryDate: "2030-05-19", conditions: C_APPROVED },
  { passportNumber: "C5278463", nationality: "India", etaReferenceNumber: "E10859178", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2029-07-30", conditions: C_PROCESSING },
  { passportNumber: "B8614395", nationality: "India", etaReferenceNumber: "E10859201", etaStatus: "Approved",      etaExpiryDate: "2028-01-14", passportExpiryDate: "2031-01-14", conditions: C_APPROVED },
  { passportNumber: "V9502996", nationality: "India", etaReferenceNumber: "E10859226", etaStatus: "Approved",      etaExpiryDate: "2029-10-09", passportExpiryDate: "2032-08-03", conditions: C_APPROVED },
  { passportNumber: "G7185264", nationality: "India", etaReferenceNumber: "E10859249", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2029-04-08", conditions: C_PROCESSING },
  { passportNumber: "L5839147", nationality: "India", etaReferenceNumber: "E10859273", etaStatus: "Approved",      etaExpiryDate: "2028-06-17", passportExpiryDate: "2031-06-17", conditions: C_APPROVED },
  { passportNumber: "BA168810", nationality: "India", etaReferenceNumber: "E10859298", etaStatus: "Approved",      etaExpiryDate: "2029-09-21", passportExpiryDate: "2036-08-18", conditions: C_APPROVED },
  { passportNumber: "Q3658219", nationality: "India", etaReferenceNumber: "E10859321", etaStatus: "In Processing", etaExpiryDate: "",           passportExpiryDate: "2030-02-05", conditions: C_PROCESSING },
  { passportNumber: "E8174936", nationality: "India", etaReferenceNumber: "E10859347", etaStatus: "Approved",      etaExpiryDate: "2028-05-28", passportExpiryDate: "2031-05-28", conditions: C_APPROVED },
  { passportNumber: "Y6247581", nationality: "India", etaReferenceNumber: "E10859370", etaStatus: "Approved",      etaExpiryDate: "2027-08-16", passportExpiryDate: "2029-08-16", conditions: C_APPROVED },
  { passportNumber: "BA165298", nationality: "India", etaReferenceNumber: "E10857976", etaStatus: "Approved",      etaExpiryDate: "2029-10-08", passportExpiryDate: "2036-08-17", conditions: C_APPROVED }

];

/* ------------------------------------------------------------------------------
   Niche ka code mat chhedo. Ye upar wali list ko browser storage
   (localStorage: nzetaLocalRecords) me daal deta hai, jahan se dono pages
   padhte hain. Same passport number file me ho to file wala data chalta hai.
   ------------------------------------------------------------------------------ */
(function () {
  try {
    var KEY = "nzetaLocalRecords";
    var existing = [];
    try {
      var parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(parsed)) existing = parsed;
    } catch (e) {}

    var byPass = {};
    existing.forEach(function (r) {
      byPass[String(r && r.passportNumber || "").toUpperCase()] = r;
    });

    (window.NZETA_RECORDS || []).forEach(function (r) {
      if (!r || !r.passportNumber) return;
      var nat = r.nationality || r.citizenship || r.passportNationality || "";
      var rec = {};
      for (var k in r) { if (r.hasOwnProperty(k)) rec[k] = r[k]; }
      rec.citizenship = nat;
      rec.passportNationality = nat;
      rec.consentGiven = true;
      rec.updatedAt = new Date().toISOString();
      if (!rec.id) rec.id = "file_" + String(r.passportNumber).toUpperCase();
      byPass[String(r.passportNumber).toUpperCase()] = rec; // file wins
    });

    var out = [];
    for (var key in byPass) { if (byPass.hasOwnProperty(key)) out.push(byPass[key]); }
    localStorage.setItem(KEY, JSON.stringify(out));
  } catch (e) {}
})();
