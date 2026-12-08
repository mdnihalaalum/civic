/* Namma Alert - Resident Portal Controller (EN / KN / HI + Before/After Proof) */
(function () {
  "use strict";

  const LANG_KEY = "namma_alert_lang_v1";

  const TRANSLATIONS = {
    en: {
      brandSub: "Smart community alerts",
      loginTitle: "Resident Sign In",
      loginSub: "Sign in with your registered Gmail address or 10-digit mobile number to view live alerts for your ward.",
      loginLabel: "Gmail Address or Mobile Number",
      loginPlaceholder: "Enter Gmail or 10-digit phone",
      loginBtn: "Continue to Ward Board",
      navHome: "Home",
      navReport: "Report",
      navComplaints: "My Complaints",
      navUpdates: "Updates & Schemes",
      navSms: "Notifications",
      logout: "Logout",
      wardLabel: "WARD",
      detectGps: "Detect GPS",
      networkKicker: "Karnataka Community Alert Network",
      heroTitle: "Every alert in your ward, the moment it matters.",
      heroSub: "Water, power, transport, road, sanitation, weather and emergency notices from verified local authorities.",
      coverageKicker: "Coverage - Filter by Category",
      alertBoardKicker: "Alert Board",
      latestAnnouncements: "Latest announcements",
      complaintsKicker: "Resident Complaints",
      fileComplaintTitle: "File a complaint",
      fileComplaintSub: "Report a local problem with a live geo-tagged camera photo and track its resolution.",
      theProblem: "The Problem",
      complaintTitleLabel: "Complaint Title",
      complaintCatLabel: "Complaint Category",
      complaintDescLabel: "Complaint Description",
      whereItIs: "Where It Is",
      exactLocLabel: "Exact Problem Location (Optional)",
      livePhotoLabel: "Live Photo Evidence - Required (Gallery Disabled)",
      cameraHint: "Capture a live photo on-site. Local file and gallery uploads are disabled for verification.",
      takeLivePhoto: "Take Live Photo",
      captureGpsBtn: "Capture with Live GPS",
      retakePhoto: "Retake Photo",
      submitComplaintBtn: "Submit Complaint",
      myComplaintsTitle: "My complaints",
      myComplaintsSub: "Track status, compare Before & After photos when resolved, or delete your submitted complaints.",
      trackLabel: "Track a complaint by ID",
      findBtn: "Find",
      submittedComplaintsTitle: "Submitted Complaints",
      schemesKicker: "Ward Updates and Schemes",
      schemesTitle: "Schemes & developments",
      schemesSub: "Official civic schemes, new road works, and ward announcements.",
      wardSchemesCardTitle: "Ward Schemes & Announcements",
      smsKicker: "SMS and Resolution Alerts",
      smsTitle: "Notifications",
      smsSub: "Automatic SMS confirmations sent to your ward when alerts or complaints are resolved.",
      smsInboxTitle: "SMS Inbox",
      mobHome: "Home",
      mobReport: "Report",
      mobTrack: "Track",
      mobUpdates: "Updates",
      mobSms: "SMS",
      beforeLabel: "Before (Reported)",
      afterLabel: "After (Resolved)",
      deleteBtn: "Delete",
      verified: "Verified",
      official: "Official",
      delivered: "Delivered",
      liveNow: "LIVE NOW",
      resolved: "Resolved",
      noAlerts: "No alerts matching this filter in",
      noSchemes: "No area schemes or updates published yet.",
      noComplaints: "No complaints yet. Open Report to file a problem with a live photo.",
      noSms: "No SMS notifications yet.",
      cat_ALL: "All categories",
      "cat_Water Supply": "Water supply",
      cat_Electricity: "Electricity",
      cat_Transportation: "Transportation",
      "cat_Road Closure": "Road closure",
      "cat_Garbage Collection": "Garbage",
      cat_Weather: "Weather",
      cat_Emergency: "Emergency",
      navDesk: "Ask Desk",
      mobDesk: "Ask Desk",
      deskKicker: "24-Hour Advance Ward Helpdesk",
      deskTitle: "Ask the Ward Desk",
      deskSub: "Ask route, bus timing, or local service questions at least 24 hours before you need the information. For urgent issues, use Report.",
      helplinesTitle: "1-Tap Ward Helplines",
      askFormTitle: "Submit a Question (24-Hr Rule)",
      qaQuestionLabel: "Your Question",
      qaNeededLabel: "When do you need this info? (Must be at least 24 hours from now)",
      qaSubmitBtn: "Send Question to Ward Admin",
      myQuestionsTitle: "My Questions",
      publicFaqTitle: "Ward Public FAQ",
      imAffected: "I'm Affected",
      affectedMarked: "Marked Affected",
      noMyQuestions: "You have not asked any questions yet.",
      noPublicFaq: "No public FAQs shared for this ward yet."
    },
    kn: {
      brandSub: "ಸ್ಮಾರ್ಟ್ ಸಮುದಾಯ ಎಚ್ಚರಿಕೆಗಳು",
      loginTitle: "ನಿವಾಸಿ ಲಾಗಿನ್",
      loginSub: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ನೇರ ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೋಡಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      loginLabel: "Gmail ವಿಳಾಸ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      loginPlaceholder: "Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಫೋನ್ ನಮೂದಿಸಿ",
      loginBtn: "ವಾರ್ಡ್ ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      navHome: "ಮುಖಪುಟ",
      navReport: "ದೂರು ನೀಡಿ",
      navComplaints: "ನನ್ನ ದೂರುಗಳು",
      navUpdates: "ಯೋಜನೆಗಳು",
      navSms: "ಸೂಚನೆಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      wardLabel: "ವಾರ್ಡ್",
      detectGps: "GPS ಪತ್ತೆ",
      networkKicker: "ಕರ್ನಾಟಕ ಸಮುದಾಯ ಎಚ್ಚರಿಕೆ ಜಾಲ",
      heroTitle: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ಪ್ರತಿ ಎಚ್ಚರಿಕೆ, ತಕ್ಷಣವೇ ನಿಮಗೆ.",
      heroSub: "ನೀರು, ವಿದ್ಯುತ್, ಸಾರಿಗೆ, ರಸ್ತೆ, ನೈರ್ಮಲ್ಯ, ಹವಾಮಾನ ಮತ್ತು ತುರ್ತು ಸೂಚನೆಗಳು ಅಧಿಕೃತ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಂದ.",
      coverageKicker: "ವರ್ಗದ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿ",
      alertBoardKicker: "ಎಚ್ಚರಿಕೆ ಫಲಕ",
      latestAnnouncements: "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು",
      complaintsKicker: "ನಿವಾಸಿ ದೂರುಗಳು",
      fileComplaintTitle: "ದೂರು ದಾಖಲಿಸಿ",
      fileComplaintSub: "ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಯನ್ನು ಲೈವ್ GPS ಫೋಟೋದೊಂದಿಗೆ ವರದಿ ಮಾಡಿ ಮತ್ತು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      theProblem: "ಸಮಸ್ಯೆಯ ವಿವರ",
      complaintTitleLabel: "ದೂರಿನ ಶೀರ್ಷಿಕೆ",
      complaintCatLabel: "ದೂರಿನ ವರ್ಗ",
      complaintDescLabel: "ದೂರಿನ ವಿವರಣೆ",
      whereItIs: "ಸಮಸ್ಯೆಯ ಸ್ಥಳ",
      exactLocLabel: "ನಿಖರ ಸ್ಥಳ (ಐಚ್ಛಿಕ)",
      livePhotoLabel: "ಲೈವ್ ಫೋಟೋ ಪುರಾವೆ - ಕಡ್ಡಾಯ (ಗ್ಯಾಲರಿ ನಿಷ್ಕ್ರಿಯ)",
      cameraHint: "ಸ್ಥಳದಲ್ಲೇ ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಗ್ಯಾಲರಿ ಅಪ್‌ಲೋಡ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.",
      takeLivePhoto: "ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      captureGpsBtn: "ಲೈವ್ GPS ನೊಂದಿಗೆ ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ",
      retakePhoto: "ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      submitComplaintBtn: "ದೂರು ಸಲ್ಲಿಸಿ",
      myComplaintsTitle: "ನನ್ನ ದೂರುಗಳು",
      myComplaintsSub: "ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಪರಿಹಾರವಾದಾಗ ಮೊದಲು ಮತ್ತು ನಂತರದ ಫೋಟೋಗಳನ್ನು ನೋಡಿ.",
      trackLabel: "ದೂರು ID ಮೂಲಕ ಹುಡುಕಿ",
      findBtn: "ಹುಡುಕಿ",
      submittedComplaintsTitle: "ಸಲ್ಲಿಸಿದ ದೂರುಗಳು",
      schemesKicker: "ವಾರ್ಡ್ ನವೀಕರಣಗಳು ಮತ್ತು ಯೋಜನೆಗಳು",
      schemesTitle: "ಯೋಜನೆಗಳು ಮತ್ತು ಅಭಿವೃದ್ಧಿ",
      schemesSub: "ನಿಮ್ಮ ವಾರ್ಡ್‌ಗಾಗಿ ಅಧಿಕೃತ ಯೋಜನೆಗಳು, ಹೊಸ ರಸ್ತೆ ಕಾಮಗಾರಿಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳು.",
      wardSchemesCardTitle: "ವಾರ್ಡ್ ಯೋಜನೆಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳು",
      smsKicker: "SMS ಮತ್ತು ಪರಿಹಾರ ಸೂಚನೆಗಳು",
      smsTitle: "ಸೂಚನೆಗಳು",
      smsSub: "ಎಚ್ಚರಿಕೆಗಳು ಅಥವಾ ದೂರುಗಳು ಪರಿಹಾರವಾದಾಗ ಸ್ವಯಂಚಾಲಿತ SMS ಸಂದೇಶಗಳು.",
      smsInboxTitle: "SMS ಇನ್‌ಬಾಕ್ಸ್",
      mobHome: "ಮುಖಪುಟ",
      mobReport: "ದೂರು",
      mobTrack: "ಸ್ಥಿತಿ",
      mobUpdates: "ಯೋಜನೆ",
      mobSms: "SMS",
      beforeLabel: "ಮೊದಲು (ವರದಿ ಮಾಡಿದ)",
      afterLabel: "ನಂತರ (ಪರಿಹಾರವಾದ)",
      deleteBtn: "ಅಳಿಸಿ",
      verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      official: "ಅಧಿಕೃತ",
      delivered: "ತಲುಪಿದೆ",
      liveNow: "ನೇರ ಎಚ್ಚರಿಕೆ",
      resolved: "ಪರಿಹಾರವಾಗಿದೆ",
      noAlerts: "ಈ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ:",
      noSchemes: "ಇನ್ನೂ ಯಾವುದೇ ಯೋಜನೆಗಳು ಅಥವಾ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.",
      noComplaints: "ಇನ್ನೂ ಯಾವುದೇ ದೂರುಗಳಿಲ್ಲ. ದೂರು ನೀಡಲು ವರದಿ ತೆರೆಯಿರಿ.",
      noSms: "ಇನ್ನೂ ಯಾವುದೇ SMS ಸೂಚನೆಗಳಿಲ್ಲ.",
      cat_ALL: "ಎಲ್ಲಾ ವರ್ಗಗಳು",
      "cat_Water Supply": "ನೀರು ಸರಬರಾಜು",
      cat_Electricity: "ವಿದ್ಯುತ್",
      cat_Transportation: "ಸಾರಿಗೆ",
      "cat_Road Closure": "ರಸ್ತೆ ಬಂದ್",
      "cat_Garbage Collection": "ಕಸ ಸಂಗ್ರಹಣೆ",
      cat_Weather: "ಹವಾಮಾನ",
      cat_Emergency: "ತುರ್ತು",
      navDesk: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      mobDesk: "ಪ್ರಶ್ನೆ",
      deskKicker: "24-ಗಂಟೆ ಮುಂಚಿತ ವಾರ್ಡ್ ಸಹಾಯ ಕೇಂದ್ರ",
      deskTitle: "ವಾರ್ಡ್ ಡೆಸ್ಕ್‌ಗೆ ಕೇಳಿ",
      deskSub: "ಬಸ್ ಮಾರ್ಗ, ಸಮಯ ಅಥವಾ ಸ್ಥಳೀಯ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುಂಚಿತವಾಗಿ ಕೇಳಿ.",
      helplinesTitle: "1-ಟ್ಯಾಪ್ ಸಹಾಯವಾಣಿಗಳು",
      askFormTitle: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ (24-ಗಂಟೆ ನಿಯಮ)",
      qaQuestionLabel: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
      qaNeededLabel: "ಈ ಮಾಹಿತಿ ನಿಮಗೆ ಯಾವಾಗ ಬೇಕು? (ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುಂಚಿತ)",
      qaSubmitBtn: "ವಾರ್ಡ್ ಅಧಿಕಾರಿಗೆ ಕಳುಹಿಸಿ",
      myQuestionsTitle: "ನನ್ನ ಪ್ರಶ್ನೆಗಳು",
      publicFaqTitle: "ವಾರ್ಡ್ ಸಾರ್ವಜನಿಕ FAQ",
      imAffected: "ನನಗೂ ಸಮಸ್ಯೆ ಇದೆ",
      affectedMarked: "ದಾಖಲಾಗಿದೆ",
      noMyQuestions: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿಲ್ಲ.",
      noPublicFaq: "ಈ ವಾರ್ಡ್‌ಗೆ ಇನ್ನೂ ಯಾವುದೇ FAQ ಹಂಚಲಾಗಿಲ್ಲ."
    },
    hi: {
      brandSub: "स्मार्ट कम्युनिटी अलर्ट",
      loginTitle: "निवासी लॉगिन",
      loginSub: "अपने वार्ड के लाइव अलर्ट देखने के लिए पंजीकृत Gmail या 10-अंकीय मोबाइल नंबर से साइन इन करें।",
      loginLabel: "Gmail पता या मोबाइल नंबर",
      loginPlaceholder: "Gmail या 10-अंकीय फोन दर्ज करें",
      loginBtn: "वार्ड बोर्ड पर जाएं",
      navHome: "होम",
      navReport: "शिकायत",
      navComplaints: "मेरी शिकायतें",
      navUpdates: "योजनाएं",
      navSms: "सूचनाएं",
      logout: "लॉग आउट",
      wardLabel: "वार्ड",
      detectGps: "GPS खोजें",
      networkKicker: "कर्नाटक कम्युनिटी अलर्ट नेटवर्क",
      heroTitle: "आपके वार्ड का हर अलर्ट, सही समय पर।",
      heroSub: "पानी, बिजली, बस, सड़क, सफाई, मौसम और आपातकालीन सूचनाएं सीधे स्थानीय अधिकारियों से।",
      coverageKicker: "श्रेणी के अनुसार फ़िल्टर करें",
      alertBoardKicker: "अलर्ट बोर्ड",
      latestAnnouncements: "ताज़ा घोषणाएं",
      complaintsKicker: "निवासी शिकायतें",
      fileComplaintTitle: "शिकायत दर्ज करें",
      fileComplaintSub: "लाइव GPS फोटो के साथ स्थानीय समस्या की रिपोर्ट करें और स्थिति ट्रैक करें।",
      theProblem: "समस्या का विवरण",
      complaintTitleLabel: "शिकायत का शीर्षक",
      complaintCatLabel: "शिकायत की श्रेणी",
      complaintDescLabel: "शिकायत का विवरण",
      whereItIs: "स्थान",
      exactLocLabel: "सटीक स्थान (वैकल्पिक)",
      livePhotoLabel: "लाइव फोटो प्रमाण - अनिवार्य (गैलरी बंद)",
      cameraHint: "मौके पर लाइव फोटो लें। सत्यापन के लिए गैलरी अपलोड बंद है।",
      takeLivePhoto: "लाइव फोटो लें",
      captureGpsBtn: "लाइव GPS के साथ कैप्चर करें",
      retakePhoto: "फिर से फोटो लें",
      submitComplaintBtn: "शिकायत सबमिट करें",
      myComplaintsTitle: "मेरी शिकायतें",
      myComplaintsSub: "स्थिति ट्रैक करें, समाधान के बाद पहले और बाद की फोटो देखें, या शिकायत हटाएं।",
      trackLabel: "ID से शिकायत ट्रैक करें",
      findBtn: "खोजें",
      submittedComplaintsTitle: "दर्ज शिकायतें",
      schemesKicker: "वार्ड अपडेट और योजनाएं",
      schemesTitle: "योजनाएं और विकास कार्य",
      schemesSub: "आपके वार्ड के लिए आधिकारिक योजनाएं, नई सड़क और स्थानीय घोषणाएं।",
      wardSchemesCardTitle: "वार्ड योजनाएं और घोषणाएं",
      smsKicker: "SMS और समाधान अलर्ट",
      smsTitle: "सूचनाएं",
      smsSub: "अलर्ट या शिकायत हल होने पर स्वचालित SMS संदेश।",
      smsInboxTitle: "SMS इनबॉक्स",
      mobHome: "होम",
      mobReport: "रिपोर्ट",
      mobTrack: "ट्रैक",
      mobUpdates: "अपडेट",
      mobSms: "SMS",
      beforeLabel: "पहले (शिकायत फोटो)",
      afterLabel: "बाद में (समाधान फोटो)",
      deleteBtn: "हटाएं",
      verified: "सत्यापित",
      official: "आधिकारिक",
      delivered: "प्राप्त",
      liveNow: "लाइव अलर्ट",
      resolved: "हल हो गया",
      noAlerts: "इस श्रेणी में कोई अलर्ट नहीं:",
      noSchemes: "अभी कोई योजना या अपडेट प्रकाशित नहीं हुआ है।",
      noComplaints: "अभी कोई शिकायत नहीं। शिकायत दर्ज करने के लिए रिपोर्ट खोलें।",
      noSms: "अभी कोई SMS सूचना नहीं।",
      cat_ALL: "सभी श्रेणियां",
      "cat_Water Supply": "पानी की आपूर्ति",
      cat_Electricity: "बिजली",
      cat_Transportation: "परिवहन",
      "cat_Road Closure": "सड़क बंद",
      "cat_Garbage Collection": "कचरा संग्रहण",
      cat_Weather: "मौसम",
      cat_Emergency: "आपातकाल",
      navDesk: "पूछताछ",
      mobDesk: "पूछताछ",
      deskKicker: "24-घंटे पूर्व वार्ड हेल्पडेस्क",
      deskTitle: "वार्ड डेस्क से पूछें",
      deskSub: "बस रूट, समय या स्थानीय सेवाओं के बारे में कम से कम 24 घंटे पहले पूछें।",
      helplinesTitle: "1-टैप वार्ड हेल्पलाइन",
      askFormTitle: "प्रश्न पूछें (24-घंटे नियम)",
      qaQuestionLabel: "आपका प्रश्न",
      qaNeededLabel: "यह जानकारी आपको कब चाहिए? (कम से कम 24 घंटे बाद)",
      qaSubmitBtn: "वार्ड एडमिन को भेजें",
      myQuestionsTitle: "मेरे प्रश्न",
      publicFaqTitle: "वार्ड पब्लिक FAQ",
      imAffected: "मैं भी प्रभावित हूँ",
      affectedMarked: "प्रभावित दर्ज",
      noMyQuestions: "आपने अभी तक कोई प्रश्न नहीं पूछा है।",
      noPublicFaq: "इस वार्ड के लिए अभी कोई पब्लिक FAQ नहीं है।"
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!TRANSLATIONS[currentLang]) currentLang = "en";

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function applyLanguage() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
    if (session) {
      renderCategories();
      renderAll();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem(LANG_KEY, currentLang);
      applyLanguage();
    });
  });

  const ICONS = {
    ALL: '<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    "Water Supply": '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    Electricity: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    Transportation: '<svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    "Road Closure": '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    "Garbage Collection": '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    Weather: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    Emergency: '<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    DEFAULT: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    CHECK: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
    PIN: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    TRASH: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'
  };

  const CATEGORIES = [
    "ALL",
    "Water Supply",
    "Electricity",
    "Transportation",
    "Road Closure",
    "Garbage Collection",
    "Weather",
    "Emergency"
  ];

  const authScreen = document.getElementById("residentAuthScreen");
  const appEl = document.getElementById("residentApp");
  const loginForm = document.getElementById("residentLoginForm");
  const loginError = document.getElementById("residentLoginError");

  let session = DB.getSession();
  if (session && session.role !== "resident") {
    session = null;
  }

  let selectedCategory = "ALL";
  let mediaStream = null;
  let capturedPhotoData = null;
  let capturedCoords = null;
  let lastSmsCount = 0;

  const areaSelect = document.getElementById("areaSelect");
  const locationStatus = document.getElementById("locationStatus");
  const cameraPreview = document.getElementById("cameraPreview");
  const photoCanvas = document.getElementById("photoCanvas");
  const capturedPhotoImg = document.getElementById("capturedPhotoImg");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const capturePhotoBtn = document.getElementById("capturePhotoBtn");
  const retakePhotoBtn = document.getElementById("retakePhotoBtn");
  const capturedGpsInfo = document.getElementById("capturedGpsInfo");
  const ticketMsg = document.getElementById("ticketMsg");

  function stopCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((tr) => tr.stop());
      mediaStream = null;
    }
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
  }

  function catIcon(cat) {
    return ICONS[cat] || ICONS.DEFAULT;
  }

  function priorityPill(priority, status) {
    if (status === "resolved") {
      return `<span class="pill pill-resolved">${ICONS.CHECK} ${DB.escapeHTML(t("resolved"))}</span>`;
    }
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "pill-critical" : p === "MEDIUM" ? "pill-medium" : "pill-high";
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(p)}</span>`;
  }

  function showAuth() {
    authScreen.classList.remove("hidden");
    appEl.classList.add("hidden");
    applyLanguage();
  }

  function showApp() {
    authScreen.classList.add("hidden");
    appEl.classList.remove("hidden");

    const params = new URLSearchParams(window.location.search);
    if (params.get("blocked") === "1") {
      DB.showToast("Access Denied: Residents cannot access the Admin Console.", "error");
      window.history.replaceState({}, "", "index.html");
    }

    populateAreas();
    updateHeader();
    applyLanguage();
    requestLiveLocation(true);
  }

  function populateAreas() {
    const db = DB.loadDB();
    areaSelect.innerHTML = db.areas
      .map((a) => `<option value="${DB.escapeHTML(a.id)}">${DB.escapeHTML(a.name)}</option>`)
      .join("");
    areaSelect.value = session.areaId;
  }

  function updateHeader() {
    document.getElementById("residentHeaderSub").textContent = `${session.name} - ${DB.getAreaName(session.areaId)}`;
  }

  function renderCategories() {
    document.getElementById("categoryGrid").innerHTML = CATEGORIES.map(
      (key) => `
      <button type="button" class="cat-chip ${selectedCategory === key ? "active" : ""}" data-cat="${DB.escapeHTML(key)}">
        ${catIcon(key)}
        <span>${DB.escapeHTML(t("cat_" + key))}</span>
      </button>
    `
    ).join("");
  }

  function requestLiveLocation(silent) {
    if (!navigator.geolocation) {
      locationStatus.textContent = "Select your ward manually.";
      return;
    }
    locationStatus.textContent = "Checking live GPS...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = DB.findNearestArea(latitude, longitude);
        locationStatus.textContent = `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (${nearest.area.name})`;
        if (!silent) {
          session = DB.updateResidentArea(nearest.area.id);
          areaSelect.value = session.areaId;
          updateHeader();
          renderAll();
          DB.showToast(`Ward set to ${nearest.area.name} via GPS`, "success");
        }
      },
      () => {
        locationStatus.textContent = "GPS off - Choose your ward manually.";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function renderAll() {
    if (!session) return;
    const db = DB.loadDB();
    const areaName = DB.getAreaName(session.areaId);

    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeAlerts = areaAlerts.filter((a) => a.status === "active");
    const filteredAlerts =
      selectedCategory === "ALL"
        ? areaAlerts
        : areaAlerts.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

    document.getElementById("alertCountPill").textContent = `${activeAlerts.length} Live / ${areaAlerts.length} Total`;

    const featuredBox = document.getElementById("featuredAlertBox");
    if (activeAlerts.length > 0) {
      const top = activeAlerts[0];
      const etaText = top.eta ? ` | ETA ${DB.escapeHTML(top.eta)}` : "";
      featuredBox.innerHTML = `
        <div class="live-hero-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div class="live-pill"><span class="live-dot"></span>${DB.escapeHTML(t("liveNow"))}</div>
            ${priorityPill(top.priority, top.status)}
          </div>
          <div class="feed-cat-label">${DB.escapeHTML(top.category)}</div>
          <div style="font-size:18px; font-weight:800; margin:4px 0;">${DB.escapeHTML(top.title)}</div>
          <p class="feed-desc">${DB.escapeHTML(top.description)}</p>
          <div class="feed-footer">
            <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.escapeHTML(areaName)}${etaText}</span>
            <span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("verified"))}</span>
          </div>
        </div>
      `;
    } else {
      featuredBox.innerHTML = "";
    }

    document.getElementById("alertsList").innerHTML = filteredAlerts.length
      ? filteredAlerts
          .map((a) => {
            const etaBit = a.eta ? ` | ETA ${DB.escapeHTML(a.eta)}` : "";
            const affectedList = Array.isArray(a.affectedBy) ? a.affectedBy : [];
            const isAffected = affectedList.includes(session.id);
            const affectedBtn =
              a.status === "active"
                ? `<button type="button" class="btn btn-sm btn-affected ${isAffected ? "active" : ""} toggle-affected-btn" data-id="${DB.escapeHTML(a.id)}">${DB.escapeHTML(isAffected ? t("affectedMarked") : t("imAffected"))} (${affectedList.length})</button>`
                : `<span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("verified"))}</span>`;
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="cat-icon-box">${catIcon(a.category)}</div>
                ${priorityPill(a.priority, a.status)}
              </div>
              <div class="feed-cat-label">${DB.escapeHTML(a.category)}</div>
              <div class="feed-title">${DB.escapeHTML(a.title)}</div>
              <p class="feed-desc">${DB.escapeHTML(a.description)}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(areaName)}${etaBit} | ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
                ${affectedBtn}
              </div>
            </article>
          `;
          })
          .join("")
      : `<div class="empty-state">${DB.escapeHTML(t("noAlerts"))} ${DB.escapeHTML(areaName)}.</div>`;

    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    document.getElementById("schemesList").innerHTML = areaSchemes.length
      ? areaSchemes
          .map((s) => {
            const isScheme = s.postType !== "announcement";
            const badgeText = isScheme && s.department ? s.department : "Development / Update";
            const badgeClass = isScheme ? "pill-medium" : "pill-neutral";
            const leftFooter =
              isScheme && s.deadline
                ? `<span>Valid until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>`
                : `<span>Posted: ${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>`;
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="cat-icon-box">${ICONS.DEFAULT}</div>
                <span class="pill ${badgeClass}">${DB.escapeHTML(badgeText)}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(s.title)}</div>
              <p class="feed-desc">${DB.escapeHTML(s.details)}</p>
              <div class="feed-footer">
                ${leftFooter}
                <span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("official"))}</span>
              </div>
            </article>
          `;
          })
          .join("")
      : `<div class="empty-state">${DB.escapeHTML(t("noSchemes"))}</div>`;

    const mine = db.tickets.filter((tk) => tk.residentId === session.id);
    document.getElementById("myTicketsList").innerHTML = mine.length
      ? mine
          .map((tk) => {
            const cls = tk.status === "Resolved" ? "pill-resolved" : tk.status === "In Progress" ? "pill-high" : "pill-medium";
            const hasAfter = Boolean(tk.resolvedPhotoDataUrl);
            return `
              <article class="feed-card">
                <div class="feed-card-top">
                  <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(tk.trackingCode || tk.id)}</span>
                  <span class="pill ${cls}">${DB.escapeHTML(tk.status)}</span>
                </div>
                <div class="feed-title">${DB.escapeHTML(tk.title || tk.category)}</div>
                <p class="feed-desc">${DB.escapeHTML(tk.description)}</p>
                <div class="photo-compare ${hasAfter ? "has-after" : ""}">
                  <div class="photo-block">
                    <div class="photo-label"><span>${DB.escapeHTML(t("beforeLabel"))}</span></div>
                    <img src="${DB.sanitizeImageUrl(tk.photoDataUrl)}" alt="Before reported photo" class="ticket-photo" />
                  </div>
                  ${
                    hasAfter
                      ? `
                  <div class="photo-block resolved-proof">
                    <div class="photo-label"><span>${DB.escapeHTML(t("afterLabel"))}</span></div>
                    <img src="${DB.sanitizeImageUrl(tk.resolvedPhotoDataUrl)}" alt="After resolved photo" class="ticket-photo" />
                  </div>`
                      : ""
                  }
                </div>
                <div class="feed-footer">
                  <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.safeCoord(tk.lat)}, ${DB.safeCoord(tk.lng)} | ${DB.escapeHTML(DB.formatTime(tk.createdAt))}</span>
                  <button type="button" class="btn btn-danger-outline btn-sm delete-my-ticket-btn" data-id="${DB.escapeHTML(tk.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
                </div>
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state">${DB.escapeHTML(t("noComplaints"))}</div>`;

    const mySms = db.smsLogs.filter(
      (m) => m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id) && !m.deletedByResident
    );
    const unread = mySms.filter((m) => !m.read).length;

    ["deskSmsBadge", "mobSmsBadge"].forEach((id) => {
      const el = document.getElementById(id);
      if (unread > 0) {
        el.textContent = String(unread);
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    });

    if (lastSmsCount > 0 && mySms.length > lastSmsCount) {
      DB.showToast("New SMS alert received from Municipal Admin.", "success");
    }
    lastSmsCount = mySms.length;

    document.getElementById("smsList").innerHTML = mySms.length
      ? mySms
          .map(
            (m) => `
            <article class="feed-card ${m.read ? "" : "unread-card"}">
              <div class="feed-card-top">
                <span style="font-size:12px; font-weight:700;">SMS - ${DB.escapeHTML(m.recipientPhone)}</span>
                <span class="pill ${m.read ? "pill-resolved" : "pill-high"}">${m.read ? "Read" : "New"}</span>
              </div>
              <p class="feed-desc" style="color:var(--ink);">${DB.escapeHTML(m.message)}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("delivered"))}</span>
                  <button type="button" class="btn btn-danger-outline btn-sm delete-my-sms-btn" data-id="${DB.escapeHTML(m.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
                </div>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state">${DB.escapeHTML(t("noSms"))}</div>`;

    // My Questions (24-Hr Desk)
    const allQ = Array.isArray(db.questions) ? db.questions : [];
    const myQ = allQ.filter((q) => q.residentId === session.id);
    const myQEl = document.getElementById("myQuestionsList");
    if (myQEl) {
      myQEl.innerHTML = myQ.length
        ? myQ
            .map(
              (q) => `
            <article class="feed-card">
              <div class="feed-card-top">
                <span style="font-size:11.5px; color:var(--muted); font-weight:600;">Needed by: ${DB.escapeHTML(DB.formatTime(q.neededBy))}</span>
                <span class="pill ${q.status === "Answered" ? "pill-resolved" : "pill-high"}">${DB.escapeHTML(q.status)}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(q.question)}</div>
              ${
                q.answer
                  ? `<div class="qa-answer-box"><div class="qa-answer-label">Admin Reply</div>${DB.escapeHTML(q.answer)}</div>`
                  : `<p class="feed-desc">Waiting for Ward Admin response...</p>`
              }
              <div class="feed-footer">
                <span>Asked: ${DB.escapeHTML(DB.formatTime(q.createdAt))}</span>
                <button type="button" class="btn btn-danger-outline btn-sm delete-my-qa-btn" data-id="${DB.escapeHTML(q.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
              </div>
            </article>
          `
            )
            .join("")
        : `<div class="empty-state">${DB.escapeHTML(t("noMyQuestions"))}</div>`;
    }

    // Public Ward FAQ
    const wardFaq = allQ.filter((q) => q.areaId === session.areaId && q.isPublicFaq && q.answer);
    const faqEl = document.getElementById("wardFaqList");
    if (faqEl) {
      faqEl.innerHTML = wardFaq.length
        ? wardFaq
            .map(
              (q) => `
            <article class="feed-card">
              <div class="feed-card-top">
                <span class="pill pill-resolved">Ward FAQ</span>
                <span style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(DB.formatTime(q.answeredAt || q.createdAt))}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(q.question)}</div>
              <div class="qa-answer-box">
                <div class="qa-answer-label">Official Answer</div>
                ${DB.escapeHTML(q.answer)}
              </div>
            </article>
          `
            )
            .join("")
        : `<div class="empty-state">${DB.escapeHTML(t("noPublicFaq"))}</div>`;
    }
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = DB.loginResident(document.getElementById("residentIdentifier").value);
    if (!res.ok) {
      loginError.textContent = res.error;
      loginError.classList.add("show");
      return;
    }
    loginError.classList.remove("show");
    session = res.session;
    loginForm.reset();
    showApp();
  });

  function switchView(viewId) {
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
    document.querySelectorAll(".dnav-btn, .mnav-btn").forEach((b) => b.classList.remove("active"));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");
    document.querySelectorAll(`[data-view="${viewId}"]`).forEach((b) => b.classList.add("active"));

    if (viewId === "smsView" && session) {
      DB.markSmsAsRead(session.areaId, session.id);
      renderAll();
    }
    if (viewId !== "reportView") stopCamera();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".dnav-btn, .mnav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("categoryGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".cat-chip");
    if (!chip) return;
    selectedCategory = chip.dataset.cat;
    renderCategories();
    renderAll();
  });

  document.getElementById("myTicketsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-my-ticket-btn");
    if (!btn || !session) return;
    if (!confirm("Delete this complaint permanently?")) return;
    try {
      DB.deleteTicketAsResident(btn.dataset.id);
      DB.showToast("Complaint deleted.", "info");
      renderAll();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  document.getElementById("smsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-my-sms-btn");
    if (!btn || !session) return;
    try {
      DB.deleteSmsAsResident(btn.dataset.id);
      DB.showToast("SMS removed from your notifications.", "info");
      renderAll();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  areaSelect.addEventListener("change", () => {
    session = DB.updateResidentArea(areaSelect.value);
    updateHeader();
    renderAll();
    DB.showToast(`Switched ward to ${DB.getAreaName(session.areaId)}`, "info");
  });

  document.getElementById("detectLocationBtn").addEventListener("click", () => requestLiveLocation(false));

  document.getElementById("residentLogoutBtn").addEventListener("click", () => {
    stopCamera();
    DB.clearSession();
    session = null;
    showAuth();
  });

  document.getElementById("trackBtn").addEventListener("click", () => {
    const code = document.getElementById("trackInput").value.trim().toUpperCase();
    const out = document.getElementById("trackResult");
    if (!code) return;
    const db = DB.loadDB();
    const found = db.tickets.find((tk) => String(tk.trackingCode || "").toUpperCase() === code);
    if (!found) {
      out.innerHTML = `<div class="msg-box msg-error show" style="margin:0;">No complaint found with ID ${DB.escapeHTML(code)}.</div>`;
    } else {
      out.innerHTML = `<div class="msg-box msg-success show" style="margin:0;"><strong>${DB.escapeHTML(found.trackingCode)}</strong> - ${DB.escapeHTML(found.title)} | Status: <strong>${DB.escapeHTML(found.status)}</strong></div>`;
    }
  });

  startCameraBtn.addEventListener("click", async () => {
    ticketMsg.classList.remove("show");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Live camera requires HTTPS (Vercel) or localhost.";
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      cameraPreview.srcObject = mediaStream;
      cameraPreview.classList.remove("hidden");
      capturedPhotoImg.classList.add("hidden");
      startCameraBtn.classList.add("hidden");
      capturePhotoBtn.classList.remove("hidden");
      retakePhotoBtn.classList.add("hidden");
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Camera permission denied. Please allow camera access.";
    }
  });

  capturePhotoBtn.addEventListener("click", () => {
    if (!mediaStream) return;
    capturePhotoBtn.disabled = true;
    capturePhotoBtn.textContent = "Getting Live GPS...";

    const finish = (lat, lng) => {
      const w = cameraPreview.videoWidth || 640;
      const h = cameraPreview.videoHeight || 480;
      photoCanvas.width = w;
      photoCanvas.height = h;
      const ctx = photoCanvas.getContext("2d");
      ctx.drawImage(cameraPreview, 0, 0, w, h);

      const barH = Math.max(46, Math.floor(h * 0.12));
      ctx.fillStyle = "rgba(24, 24, 27, 0.82)";
      ctx.fillRect(0, h - barH, w, barH);
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${Math.max(13, Math.floor(w * 0.025))}px sans-serif`;
      ctx.fillText(`Namma Alert Live Proof | GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, 12, h - barH + 20);
      ctx.font = `${Math.max(12, Math.floor(w * 0.022))}px sans-serif`;
      ctx.fillText(`${new Date().toLocaleString("en-IN")} | ${DB.getAreaName(session.areaId)}`, 12, h - 10);

      capturedPhotoData = photoCanvas.toDataURL("image/jpeg", 0.78);
      capturedCoords = { lat, lng, capturedAt: new Date().toISOString() };
      capturedPhotoImg.src = capturedPhotoData;
      capturedPhotoImg.classList.remove("hidden");
      capturedGpsInfo.textContent = `Live Photo Verified - GPS ${lat.toFixed(5)}, ${lng.toFixed(5)}`;

      stopCamera();
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = t("captureGpsBtn");
      capturePhotoBtn.classList.add("hidden");
      retakePhotoBtn.classList.remove("hidden");
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => finish(pos.coords.latitude, pos.coords.longitude),
        () => {
          capturePhotoBtn.disabled = false;
          capturePhotoBtn.textContent = t("captureGpsBtn");
          ticketMsg.className = "msg-box msg-error show";
          ticketMsg.textContent = "Live GPS location is required to submit a complaint photo.";
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = t("captureGpsBtn");
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Geolocation is not supported in this browser.";
    }
  });

  retakePhotoBtn.addEventListener("click", () => {
    capturedPhotoData = null;
    capturedCoords = null;
    capturedPhotoImg.classList.add("hidden");
    capturedGpsInfo.textContent = "";
    retakePhotoBtn.classList.add("hidden");
    startCameraBtn.classList.remove("hidden");
  });

  document.getElementById("ticketForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ticketMsg.classList.remove("show");
    if (!capturedPhotoData || !capturedCoords) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Please capture a live camera photo with GPS first.";
      return;
    }

    try {
      const ticket = DB.submitTicket({
        title: document.getElementById("ticketTitle").value,
        category: document.getElementById("ticketCategory").value,
        description: document.getElementById("ticketDescription").value,
        exactLocation: document.getElementById("ticketLocation").value,
        photoDataUrl: capturedPhotoData,
        lat: capturedCoords.lat,
        lng: capturedCoords.lng,
        capturedAt: capturedCoords.capturedAt
      });

      e.target.reset();
      capturedPhotoData = null;
      capturedCoords = null;
      capturedPhotoImg.classList.add("hidden");
      capturedGpsInfo.textContent = "";
      retakePhotoBtn.classList.add("hidden");
      startCameraBtn.classList.remove("hidden");

      ticketMsg.className = "msg-box msg-success show";
      ticketMsg.textContent = `Complaint submitted. Tracking ID: ${ticket.trackingCode}`;
      DB.showToast(`Submitted. Tracking ID: ${ticket.trackingCode}`, "success");
      renderAll();
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = err.message;
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === DB.DB_KEY) renderAll();
  });
  window.addEventListener("db:updated", renderAll);
  setInterval(renderAll, 2500);

  // Set minimum 24-hour advance datetime on picker
  function refreshMinNeededBy() {
    const input = document.getElementById("qaNeededBy");
    if (!input) return;
    const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const pad = (n) => String(n).padStart(2, "0");
    const localIso = `${minDate.getFullYear()}-${pad(minDate.getMonth() + 1)}-${pad(minDate.getDate())}T${pad(minDate.getHours())}:${pad(minDate.getMinutes())}`;
    input.min = localIso;
    if (!input.value) input.value = localIso;
  }
  refreshMinNeededBy();

  // Toggle "I'm Affected" on live alerts
  document.getElementById("alertsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-affected-btn");
    if (!btn || !session) return;
    try {
      const res = DB.toggleAlertAffected(btn.dataset.id);
      DB.showToast(res.marked ? "Marked as affected on this alert." : "Removed affected mark.", "info");
      renderAll();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  // Submit 24-Hr Advance Question
  const askForm = document.getElementById("askQuestionForm");
  if (askForm) {
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const qaMsg = document.getElementById("qaMsg");
      qaMsg.classList.remove("show");
      try {
        DB.submitQuestion({
          question: document.getElementById("qaQuestionInput").value,
          neededBy: document.getElementById("qaNeededBy").value
        });
        askForm.reset();
        refreshMinNeededBy();
        qaMsg.className = "msg-box msg-success show";
        qaMsg.textContent = "Question sent to Ward Admin. You will be notified when answered.";
        DB.showToast("Question submitted to Ward Desk.", "success");
        renderAll();
      } catch (err) {
        qaMsg.className = "msg-box msg-error show";
        qaMsg.textContent = err.message;
      }
    });
  }

  // Delete Own Question
  const myQContainer = document.getElementById("myQuestionsList");
  if (myQContainer) {
    myQContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".delete-my-qa-btn");
      if (!btn || !session) return;
      try {
        DB.deleteQuestion(btn.dataset.id);
        DB.showToast("Question deleted.", "info");
        renderAll();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
    });
  }

  if (session) showApp();
  else showAuth();
})();
