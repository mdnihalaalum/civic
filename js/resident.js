/* CityPlus - Resident Portal Controller (Mobile-First, EN/KN/HI + Dynamic AI Translation, Signup, ETA Countdown) */
(function () {
  "use strict";

  const LANG_KEY = "cityplus_lang_v1";
  const DYN_CACHE_KEY = "cityplus_dyn_tr_v1";
  const SEEN_ETA_KEY = "cityplus_seen_eta_v1";
  const FAB_POS_KEY = "cityplus_fab_pos_v1";
  const VIDEO_MAX_MS = 6000;
  const VIDEO_BITRATE = 250000;
  const MAX_VIDEO_BYTES = 360 * 1024;
  const MOBILE_PAGE_SIZE = 3;

  const TRANSLATIONS = {
    en: {
      brandSub: "Smart community alerts",
      authTabSignIn: "Sign In",
      authTabSignUp: "Create Account",
      loginTitle: "Resident Sign In",
      loginSub: "Sign in with your registered Gmail or 10-digit mobile number and password to view live alerts for your ward.",
      loginLabel: "Gmail or Mobile Number",
      loginPlaceholder: "Enter Gmail or 10-digit number",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      loginErrEmpty: "Enter your Gmail or 10-digit number, and your password.",
      loginErrInvalid: "Invalid ID or password. Please try again.",
      loginBtn: "Continue to Ward Board",
      forgotPasswordLink: "Reset Password?",
      resetTitle: "Reset Password",
      resetSub: "Enter your registered Gmail or 10-digit mobile number and set a new password directly.",
      resetNewPassLabel: "New Password",
      resetConfirmPassLabel: "Confirm New Password",
      resetBtn: "Update Password",
      backToSignInBtn: "← Back to Sign In",
      resetErrEmpty: "Enter your registered Gmail or 10-digit mobile number.",
      resetErrShort: "New password must be at least 6 characters.",
      resetErrNotFound: "No account found with that Gmail or 10-digit mobile number.",
      resetSuccess: "Password updated! Sign in with your new password.",
      signupTitle: "Create Resident Account",
      signupSub: "Register once with your 10-digit mobile number and official Ward Verification Code. Gmail is optional.",
      signupNameLabel: "Full Name",
      signupNamePh: "Enter your full name",
      signupEmailLabel: "Gmail (Optional)",
      signupEmailPh: "name@gmail.com (optional)",
      signupPhoneLabel: "10-Digit Mobile",
      signupPhonePh: "9876543210",
      signupWardLabel: "Select Your Ward",
      signupGpsBtn: "Verify Ward via GPS",
      signupGpsChecking: "Checking GPS...",
      signupGpsMatched: "GPS matched",
      signupGpsOtherWard: "Nearest ward by GPS:",
      signupGpsFailed: "GPS unavailable; Ward Code will verify your ward.",
      signupWardCodeLabel: "Official Ward Verification Code",
      signupWardCodePh: "e.g., CP-W1-MP",
      signupWardCodeHint: "Get your ward's code from the Ward Office / Admin Console to confirm ward residency.",
      signupAddrLabel: "Door No. / Street / Landmark (Optional)",
      signupAddrPh: "e.g., #14, 2nd Cross, near Water Tank",
      signupConfirmLabel: "Confirm",
      signupConfirmPh: "Repeat password",
      signupPassPh: "Min 6 chars",
      signupErrPassMismatch: "Passwords do not match.",
      signupBtn: "Create Verified Account",
      wardOpt_mandipete: "Ward 1 - Mandipete",
      wardOpt_sit_main_road: "Ward 2 - SIT Main Road & Extension",
      wardOpt_batawadi: "Ward 3 - Batawadi",
      wardOpt_kyathsandra: "Ward 4 - Kyathsandra / NH-48 Corridor",
      wardOpt_ss_puram: "Ward 5 - S.S. Puram",
      ward_mandipete: "Mandipete",
      ward_sit_main_road: "SIT Main Road & Extension",
      ward_batawadi: "Batawadi",
      ward_kyathsandra: "Kyathsandra / NH-48 Corridor",
      ward_ss_puram: "S.S. Puram",
      wardNum_1: "Ward 1",
      wardNum_2: "Ward 2",
      wardNum_3: "Ward 3",
      wardNum_4: "Ward 4",
      wardNum_5: "Ward 5",
      navHome: "Home",
      navReport: "Report",
      navComplaints: "My Complaints",
      navUpdates: "Updates & Schemes",
      navSms: "Notifications",
      navDesk: "Ask a Query",
      logout: "Logout",
      wardLabel: "WARD",
      networkKicker: "Karnataka Community Alert Network",
      heroTitle: "Every alert in your ward, the moment it matters.",
      heroSub: "Water, power, transport, road, sanitation, weather and emergency notices from verified local authorities.",
      coverageKicker: "Coverage - Filter by Category",
      alertBoardKicker: "Alert Board",
      latestAnnouncements: "Latest announcements",
      liveNow: "LIVE NOW",
      liveWord: "Live",
      totalWord: "Total",
      eta: "ETA",
      sev_CRITICAL: "CRITICAL",
      sev_HIGH: "HIGH",
      sev_MEDIUM: "MEDIUM",
      complaintsKicker: "Resident Complaints",
      fileComplaintTitle: "File a complaint",
      fileComplaintSub: "Report a local problem with a live geo-tagged camera photo and track its resolution.",
      reportStep1Tab: "1. Problem Details",
      reportStep2Tab: "2. Live Photo & Submit",
      nextLivePhotoBtn: "Next: Live Photo →",
      backStepBtn: "← Back",
      theProblem: "The Problem",
      complaintTitleLabel: "Complaint Title",
      ticketTitlePh: "e.g., Large pothole on main road",
      complaintCatLabel: "Complaint Category",
      catOpt_Road: "Road / Pothole",
      catOpt_Garbage: "Garbage / Sanitation",
      catOpt_Transport: "Bus / Transport",
      complaintDescLabel: "Complaint Description",
      ticketDescPh: "Describe the issue, since when it started, and nearby landmarks...",
      whereItIs: "Where It Is",
      exactLocLabel: "Exact Problem Location (Optional)",
      ticketLocPh: "e.g., 4th Cross, opposite the temple",
      livePhotoLabel: "Live Photo Evidence - Required (Gallery Disabled)",
      cameraHint: "Capture a live photo on-site. Local file and gallery uploads are disabled for verification.",
      takeLivePhoto: "Take Live Photo",
      captureGpsBtn: "Capture with Live GPS",
      retakePhoto: "Retake Photo",
      videoLabel: "Live Video (optional, 6 seconds)",
      videoHint: "Add a short 480p clip for context. It is recorded live; gallery uploads are not allowed.",
      recordVideoBtn: "Record 6-sec Video",
      recordingLabel: "Recording...",
      videoReady: "Live video ready",
      removeVideo: "Remove video",
      videoTooLarge: "Video is too large. Please record again.",
      videoUnsupported: "Live video is not supported on this browser. You can still submit with the live photo.",
      videoDenied: "Camera permission denied. Please allow camera access.",
      submitComplaintBtn: "Submit Complaint",
      myComplaintsTitle: "My complaints",
      myComplaintsSub: "Track status, live resolution countdown, and compare Before & After photos when resolved.",
      trackTabBtn: "Track by ID",
      trackLabel: "Track a complaint by ID",
      trackPh: "e.g., CP-482910-AB12",
      findBtn: "Find",
      trackNotFound: "No complaint found with ID",
      statusWord: "Status",
      submittedComplaintsTitle: "Submitted Complaints",
      wardTodayTabBtn: "Ward Today",
      wardTodayCardTitle: "Today's Complaints in Your Ward",
      todayWord: "Today",
      noWardTodayComplaints: "No complaints filed in your ward yet today.",
      sameDayExistsTitle: "Already Reported Today in Your Ward",
      sameDayExistsSub: "A complaint in this category has already been logged today. Instead of creating a duplicate ticket, raise your hand below to confirm you are also facing this issue.",
      raiseHandBtn: "Raise Hand — I'm Facing This Issue",
      handRaisedBtn: "Hand Raised — Facing Same Issue",
      youReportedToday: "You already reported this issue today",
      viewMyComplaintsBtn: "View My Complaints",
      facingThisCount: "residents facing this",
      oneResidentFacing: "1 resident reported",
      othersAlsoFacing: "others also facing this",
      handRaisedToast: "Hand raised! Added you to the affected residents count.",
      handLoweredToast: "Removed your raised hand.",
      reportedByWord: "Reported by",
      etaPopupTitle: "Resolution Time Update",
      etaPopupViewBtn: "View My Complaints",
      etaTargetWindow: "Target Resolution Window",
      etaPromisedWindow: "Promised Period",
      etaLeftWord: "left",
      etaOverdueBy: "Overdue by",
      dayWord: "day",
      daysWord: "days",
      hourWord: "hr",
      hoursWord: "hrs",
      minWord: "min",
      minsWord: "mins",
      schemesKicker: "Ward Updates and Schemes",
      schemesTitle: "Schemes & developments",
      schemesSub: "Official civic schemes, new road works, and ward announcements.",
      wardSchemesCardTitle: "Ward Schemes & Announcements",
      devUpdate: "Development / Update",
      validUntil: "Valid until",
      postedAt: "Posted",
      smsKicker: "SMS and Resolution Alerts",
      smsTitle: "Notifications",
      smsSub: "Automatic SMS confirmations sent to your ward when alerts or complaints are resolved.",
      smsInboxTitle: "SMS Inbox",
      smsToast: "New SMS alert received from Municipal Admin.",
      smsRead: "Read",
      smsNew: "New",
      mobHome: "Home",
      mobReport: "Report",
      mobTrack: "Track",
      mobUpdates: "Updates",
      mobSms: "SMS",
      mobDesk: "Query",
      beforeLabel: "Before (Reported)",
      afterLabel: "After (Resolved)",
      deleteBtn: "Delete",
      verified: "Verified",
      official: "Official",
      delivered: "Delivered",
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
      cat_General: "General",
      "cat_General Announcement": "General announcement",
      "st_Submitted": "Submitted",
      "st_Under Review": "Under review",
      "st_In Progress": "In progress",
      st_Resolved: "Resolved",
      deskKicker: "Ward Query Desk",
      deskTitle: "Ask a Query",
      deskSub: "Ask route, bus timing, or local service queries anytime. Official replies may take a minimum of 24 hours, or try Quick AI Answer for instant guidance.",
      deskTabAsk: "Ask & AI",
      deskTabHelplines: "Helplines",
      deskTabFaq: "Ward FAQ",
      helplinesTitle: "1-Tap Ward Helplines",
      helpline247: "24x7 Direct Call",
      helpBescom: "BESCOM Power",
      helpWater: "Water Supply",
      helpPolice: "Police / SOS",
      helpAmbulance: "Ambulance",
      helpFire: "Fire Service",
      askFormTitle: "Ask a Query",
      qaQuestionLabel: "Your Query",
      qaPh: "e.g., Which bus goes from Mandipete to KSRTC Bus Stand at 8 AM?",
      askAiBtn: "Get Quick AI Answer",
      aiAnswerLabel: "Quick AI Answer (verify with ward desk)",
      aiThinking: "Getting answer...",
      aiError: "AI answer is unavailable right now. Please submit your query to the ward desk.",
      aiEmpty: "Type your query first.",
      qaSubmitBtn: "Submit Query",
      qaSentSuccess: "Query submitted. Official answer may take a minimum of 24 hours.",
      qaPopupTitle: "Query Submitted",
      qaPopupMsg: "Your query has been submitted. Official answer may take a minimum of 24 hours, or use the Quick AI Answer option to get a related answer right away.",
      qaPopupAiBtn: "Use Quick AI Answer",
      qaPopupClose: "OK, Got It",
      queryTag: "Ward Query",
      myQuestionsTitle: "My Queries",
      askedAt: "Asked",
      answeredWord: "Answered",
      pendingWord: "Pending",
      adminReply: "Admin Reply",
      waitingReply: "Waiting for Ward Admin response...",
      publicFaqTitle: "Ward Public FAQ",
      sharedByAdmin: "Shared by Admin",
      wardFaqTag: "Ward FAQ",
      officialAnswer: "Official Answer",
      imAffected: "I'm Affected",
      affectedMarked: "Marked Affected",
      noMyQuestions: "You have not asked any questions yet.",
      noPublicFaq: "No public FAQs shared for this ward yet.",
      fabQuery: "Query",
      chatTitle: "Query Chat",
      chatSub: "Instant AI & Ward Desk help",
      chatPlaceholder: "Type your ward query...",
      chatSend: "Send",
      chatWelcome: "Hi! Ask any question about your ward for a quick AI answer, or forward it directly to your Ward Admin.",
      chatSendToAdmin: "Send to Ward Admin",
      chatSentToAdmin: "Sent to Ward Admin",
      chatAdminQueued: "Query submitted to Ward Admin. Official answer may take a minimum of 24 hours.",
      prevBtn: "← Prev",
      nextBtn: "Next →",
      pageOf: "Page"
    },
    kn: {
      brandSub: "ಸ್ಮಾರ್ಟ್ ಸಮುದಾಯ ಎಚ್ಚರಿಕೆಗಳು",
      authTabSignIn: "ಸೈನ್ ಇನ್",
      authTabSignUp: "ಖಾತೆ ರಚಿಸಿ",
      loginTitle: "ನಿವಾಸಿ ಲಾಗಿನ್",
      loginSub: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ನೇರ ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೋಡಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      loginLabel: "Gmail ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      loginPlaceholder: "Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
      passwordLabel: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      loginErrEmpty: "ನಿಮ್ಮ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
      loginErrInvalid: "ತಪ್ಪಾದ ID ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      loginBtn: "ವಾರ್ಡ್ ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      forgotPasswordLink: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ?",
      resetTitle: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
      resetSub: "ನಿಮ್ಮ ನೋಂದಾಯಿತ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ನೇರವಾಗಿ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ.",
      resetNewPassLabel: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್",
      resetConfirmPassLabel: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      resetBtn: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಿ",
      backToSignInBtn: "← ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      resetErrEmpty: "ನಿಮ್ಮ ನೋಂದಾಯಿತ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      resetErrShort: "ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.",
      resetErrNotFound: "ಆ Gmail ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಯಾವುದೇ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ.",
      resetSuccess: "ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      signupTitle: "ಹೊಸ ನಿವಾಸಿ ಖಾತೆ ರಚಿಸಿ",
      signupSub: "ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ಅಧಿಕೃತ ವಾರ್ಡ್ ಪರಿಶೀಲನಾ ಕೋಡ್‌ನೊಂದಿಗೆ ಒಮ್ಮೆ ನೋಂದಾಯಿಸಿ. Gmail ಐಚ್ಛಿಕ.",
      signupNameLabel: "ಪೂರ್ಣ ಹೆಸರು",
      signupNamePh: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      signupEmailLabel: "Gmail (ಐಚ್ಛಿಕ)",
      signupEmailPh: "name@gmail.com (ಐಚ್ಛಿಕ)",
      signupPhoneLabel: "10-ಅಂಕಿಯ ಮೊಬೈಲ್",
      signupPhonePh: "9876543210",
      signupWardLabel: "ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ",
      signupGpsBtn: "GPS ಮೂಲಕ ವಾರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      signupGpsChecking: "GPS ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      signupGpsMatched: "GPS ಹೊಂದಿಕೆಯಾಗಿದೆ",
      signupGpsOtherWard: "GPS ಪ್ರಕಾರ ಹತ್ತಿರದ ವಾರ್ಡ್:",
      signupGpsFailed: "GPS ಲಭ್ಯವಿಲ್ಲ; ವಾರ್ಡ್ ಕೋಡ್ ನಿಮ್ಮ ವಾರ್ಡ್ ದೃಢೀಕರಿಸುತ್ತದೆ.",
      signupWardCodeLabel: "ಅಧಿಕೃತ ವಾರ್ಡ್ ಪರಿಶೀಲನಾ ಕೋಡ್",
      signupWardCodePh: "ಉದಾ., CP-W1-MP",
      signupWardCodeHint: "ವಾರ್ಡ್ ನಿವಾಸಿ ದೃಢೀಕರಣಕ್ಕಾಗಿ ವಾರ್ಡ್ ಕಚೇರಿ / ಅಡ್ಮಿನ್‌ನಿಂದ ಕೋಡ್ ಪಡೆಯಿರಿ.",
      signupAddrLabel: "ಮನೆ ಸಂಖ್ಯೆ / ಬೀದಿ / ಗುರುತು (ಐಚ್ಛಿಕ)",
      signupAddrPh: "ಉದಾ., #14, 2ನೇ ಕ್ರಾಸ್, ವಾಟರ್ ಟ್ಯಾಂಕ್ ಹತ್ತಿರ",
      signupConfirmLabel: "ದೃಢೀಕರಿಸಿ",
      signupConfirmPh: "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ನಮೂದಿಸಿ",
      signupPassPh: "ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು",
      signupErrPassMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
      signupBtn: "ಪರಿಶೀಲಿಸಿದ ಖಾತೆ ರಚಿಸಿ",
      wardOpt_mandipete: "ವಾರ್ಡ್ 1 - ಮಂಡಿಪೇಟೆ",
      wardOpt_sit_main_road: "ವಾರ್ಡ್ 2 - ಎಸ್‌ಐಟಿ ಮುಖ್ಯ ರಸ್ತೆ ಮತ್ತು ಬಡಾವಣೆ",
      wardOpt_batawadi: "ವಾರ್ಡ್ 3 - ಬಟವಾಡಿ",
      wardOpt_kyathsandra: "ವಾರ್ಡ್ 4 - ಕ್ಯಾತ್ಸಂದ್ರ / NH-48 ಕಾರಿಡಾರ್",
      wardOpt_ss_puram: "ವಾರ್ಡ್ 5 - ಎಸ್.ಎಸ್. ಪುರಂ",
      ward_mandipete: "ಮಂಡಿಪೇಟೆ",
      ward_sit_main_road: "ಎಸ್‌ಐಟಿ ಮುಖ್ಯ ರಸ್ತೆ ಮತ್ತು ಬಡಾವಣೆ",
      ward_batawadi: "ಬಟವಾಡಿ",
      ward_kyathsandra: "ಕ್ಯಾತ್ಸಂದ್ರ / NH-48 ಕಾರಿಡಾರ್",
      ward_ss_puram: "ಎಸ್.ಎಸ್. ಪುರಂ",
      wardNum_1: "ವಾರ್ಡ್ 1",
      wardNum_2: "ವಾರ್ಡ್ 2",
      wardNum_3: "ವಾರ್ಡ್ 3",
      wardNum_4: "ವಾರ್ಡ್ 4",
      wardNum_5: "ವಾರ್ಡ್ 5",
      navHome: "ಮುಖಪುಟ",
      navReport: "ದೂರು ನೀಡಿ",
      navComplaints: "ನನ್ನ ದೂರುಗಳು",
      navUpdates: "ಯೋಜನೆಗಳು",
      navSms: "ಸೂಚನೆಗಳು",
      navDesk: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      logout: "ಲಾಗ್ ಔಟ್",
      wardLabel: "ವಾರ್ಡ್",
      networkKicker: "ಕರ್ನಾಟಕ ಸಮುದಾಯ ಎಚ್ಚರಿಕೆ ಜಾಲ",
      heroTitle: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ಪ್ರತಿ ಎಚ್ಚರಿಕೆ, ತಕ್ಷಣವೇ ನಿಮಗೆ.",
      heroSub: "ನೀರು, ವಿದ್ಯುತ್, ಸಾರಿಗೆ, ರಸ್ತೆ, ನೈರ್ಮಲ್ಯ, ಹವಾಮಾನ ಮತ್ತು ತುರ್ತು ಸೂಚನೆಗಳು ಅಧಿಕೃತ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಂದ.",
      coverageKicker: "ವರ್ಗದ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿ",
      alertBoardKicker: "ಎಚ್ಚರಿಕೆ ಫಲಕ",
      latestAnnouncements: "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು",
      liveNow: "ನೇರ ಎಚ್ಚರಿಕೆ",
      liveWord: "ನೇರ",
      totalWord: "ಒಟ್ಟು",
      eta: "ಅಂದಾಜು ಸಮಯ",
      sev_CRITICAL: "ತೀವ್ರ",
      sev_HIGH: "ಹೆಚ್ಚು",
      sev_MEDIUM: "ಮಧ್ಯಮ",
      complaintsKicker: "ನಿವಾಸಿ ದೂರುಗಳು",
      fileComplaintTitle: "ದೂರು ದಾಖಲಿಸಿ",
      fileComplaintSub: "ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಯನ್ನು ಲೈವ್ GPS ಫೋಟೋದೊಂದಿಗೆ ವರದಿ ಮಾಡಿ ಮತ್ತು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      reportStep1Tab: "1. ಸಮಸ್ಯೆಯ ವಿವರ",
      reportStep2Tab: "2. ಲೈವ್ ಫೋಟೋ ಮತ್ತು ಸಲ್ಲಿಕೆ",
      nextLivePhotoBtn: "ಮುಂದೆ: ಲೈವ್ ಫೋಟೋ →",
      backStepBtn: "← ಹಿಂದೆ",
      theProblem: "ಸಮಸ್ಯೆಯ ವಿವರ",
      complaintTitleLabel: "ದೂರಿನ ಶೀರ್ಷಿಕೆ",
      ticketTitlePh: "ಉದಾ., ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ದೊಡ್ಡ ಗುಂಡಿ",
      complaintCatLabel: "ದೂರಿನ ವರ್ಗ",
      catOpt_Road: "ರಸ್ತೆ / ಗುಂಡಿ",
      catOpt_Garbage: "ಕಸ / ನೈರ್ಮಲ್ಯ",
      catOpt_Transport: "ಬಸ್ / ಸಾರಿಗೆ",
      complaintDescLabel: "ದೂರಿನ ವಿವರಣೆ",
      ticketDescPh: "ಸಮಸ್ಯೆ, ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಮತ್ತು ಹತ್ತಿರದ ಗುರುತುಗಳನ್ನು ವಿವರಿಸಿ...",
      whereItIs: "ಸಮಸ್ಯೆಯ ಸ್ಥಳ",
      exactLocLabel: "ನಿಖರ ಸ್ಥಳ (ಐಚ್ಛಿಕ)",
      ticketLocPh: "ಉದಾ., 4ನೇ ಕ್ರಾಸ್, ದೇವಸ್ಥಾನದ ಎದುರು",
      livePhotoLabel: "ಲೈವ್ ಫೋಟೋ ಪುರಾವೆ - ಕಡ್ಡಾಯ (ಗ್ಯಾಲರಿ ನಿಷ್ಕ್ರಿಯ)",
      cameraHint: "ಸ್ಥಳದಲ್ಲೇ ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಗ್ಯಾಲರಿ ಅಪ್‌ಲೋಡ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.",
      takeLivePhoto: "ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      captureGpsBtn: "ಲೈವ್ GPS ನೊಂದಿಗೆ ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ",
      retakePhoto: "ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      videoLabel: "ಲೈವ್ ವೀಡಿಯೊ (ಐಚ್ಛಿಕ, 6 ಸೆಕೆಂಡ್)",
      videoHint: "ಸಂದರ್ಭಕ್ಕಾಗಿ 480p ನ ಸಣ್ಣ ವೀಡಿಯೊ ಸೇರಿಸಿ. ನೇರವಾಗಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ; ಗ್ಯಾಲರಿ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ.",
      recordVideoBtn: "6 ಸೆಕೆಂಡ್ ವೀಡಿಯೊ ದಾಖಲಿಸಿ",
      recordingLabel: "ದಾಖಲಾಗುತ್ತಿದೆ...",
      videoReady: "ಲೈವ್ ವೀಡಿಯೊ ಸಿದ್ಧವಾಗಿದೆ",
      removeVideo: "ವೀಡಿಯೊ ತೆಗೆದುಹಾಕಿ",
      videoTooLarge: "ವೀಡಿಯೊ ತುಂಬಾ ದೊಡ್ಡದು. ಮತ್ತೆ ದಾಖಲಿಸಿ.",
      videoUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲೈವ್ ವೀಡಿಯೊ ಬೆಂಬಲಿತವಿಲ್ಲ. ಲೈವ್ ಫೋಟೋ ಮೂಲಕ ದೂರು ಸಲ್ಲಿಸಬಹುದು.",
      videoDenied: "ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಕ್ಯಾಮೆರಾ ಪ್ರವೇಶಕ್ಕೆ ಅನುಮತಿ ನೀಡಿ.",
      submitComplaintBtn: "ದೂರು ಸಲ್ಲಿಸಿ",
      myComplaintsTitle: "ನನ್ನ ದೂರುಗಳು",
      myComplaintsSub: "ಸ್ಥಿತಿ, ಲೈವ್ ಪರಿಹಾರ ಕೌಂಟ್‌ಡೌನ್ ಮತ್ತು ಪರಿಹಾರವಾದಾಗ ಮೊದಲು ಮತ್ತು ನಂತರದ ಫೋಟೋಗಳನ್ನು ನೋಡಿ.",
      trackTabBtn: "ID ಮೂಲಕ ಹುಡುಕಿ",
      trackLabel: "ದೂರು ID ಮೂಲಕ ಹುಡುಕಿ",
      trackPh: "ಉದಾ., CP-482910-AB12",
      findBtn: "ಹುಡುಕಿ",
      trackNotFound: "ಈ ID ಯಿಂದ ಯಾವುದೇ ದೂರು ಸಿಗಲಿಲ್ಲ:",
      statusWord: "ಸ್ಥಿತಿ",
      submittedComplaintsTitle: "ಸಲ್ಲಿಸಿದ ದೂರುಗಳು",
      wardTodayTabBtn: "ಇಂದಿನ ವಾರ್ಡ್ ದೂರುಗಳು",
      wardTodayCardTitle: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ಇಂದಿನ ದೂರುಗಳು",
      todayWord: "ಇಂದು",
      noWardTodayComplaints: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ಇಂದು ಇನ್ನೂ ಯಾವುದೇ ದೂರು ದಾಖಲಾಗಿಲ್ಲ.",
      sameDayExistsTitle: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ಇಂದು ಈಗಾಗಲೇ ವರದಿಯಾಗಿದೆ",
      sameDayExistsSub: "ಈ ವರ್ಗದ ದೂರು ಇಂದು ಈಗಾಗಲೇ ದಾಖಲಾಗಿದೆ. ಮತ್ತೊಂದು ದೂರು ನೀಡುವ ಬದಲು, ನಿಮಗೂ ಇದೇ ಸಮಸ್ಯೆ ಇದೆ ಎಂದು ತಿಳಿಸಲು ಕೆಳಗೆ ಕೈ ಎತ್ತಿ.",
      raiseHandBtn: "ಕೈ ಎತ್ತಿ — ನನಗೂ ಇದೇ ಸಮಸ್ಯೆ ಇದೆ",
      handRaisedBtn: "ಕೈ ಎತ್ತಲಾಗಿದೆ — ಇದೇ ಸಮಸ್ಯೆ ಇದೆ",
      youReportedToday: "ನೀವು ಇಂದು ಈಗಾಗಲೇ ಈ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿದ್ದೀರಿ",
      viewMyComplaintsBtn: "ನನ್ನ ದೂರುಗಳನ್ನು ನೋಡಿ",
      facingThisCount: "ನಿವಾಸಿಗಳಿಗೆ ಈ ಸಮಸ್ಯೆ ಇದೆ",
      oneResidentFacing: "1 ನಿವಾಸಿ ವರದಿ ಮಾಡಿದ್ದಾರೆ",
      othersAlsoFacing: "ಇತರರಿಗೂ ಈ ಸಮಸ್ಯೆ ಇದೆ",
      handRaisedToast: "ನಿಮ್ಮ ಬೆಂಬಲ ದಾಖಲಾಗಿದೆ!",
      handLoweredToast: "ಕೈ ಎತ್ತಿರುವುದನ್ನು ಹಿಂಪಡೆಯಲಾಗಿದೆ.",
      reportedByWord: "ವರದಿ ಮಾಡಿದವರು",
      etaPopupTitle: "ಪರಿಹಾರ ಸಮಯದ ಮಾಹಿತಿ",
      etaPopupViewBtn: "ನನ್ನ ದೂರುಗಳನ್ನು ನೋಡಿ",
      etaTargetWindow: "ಪರಿಹಾರದ ಗುರಿ ಅವಧಿ",
      etaPromisedWindow: "ನಿಗದಿತ ಅವಧಿ",
      etaLeftWord: "ಬಾಕಿ ಇದೆ",
      etaOverdueBy: "ಅವಧಿ ಮೀರಿದೆ:",
      dayWord: "ದಿನ",
      daysWord: "ದಿನಗಳು",
      hourWord: "ಗಂಟೆ",
      hoursWord: "ಗಂಟೆಗಳು",
      minWord: "ನಿಮಿಷ",
      minsWord: "ನಿಮಿಷಗಳು",
      schemesKicker: "ವಾರ್ಡ್ ನವೀಕರಣಗಳು ಮತ್ತು ಯೋಜನೆಗಳು",
      schemesTitle: "ಯೋಜನೆಗಳು ಮತ್ತು ಅಭಿವೃದ್ಧಿ",
      schemesSub: "ನಿಮ್ಮ ವಾರ್ಡ್‌ಗಾಗಿ ಅಧಿಕೃತ ಯೋಜನೆಗಳು, ಹೊಸ ರಸ್ತೆ ಕಾಮಗಾರಿಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳು.",
      wardSchemesCardTitle: "ವಾರ್ಡ್ ಯೋಜನೆಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳು",
      devUpdate: "ಅಭಿವೃದ್ಧಿ / ಪ್ರಕಟಣೆ",
      validUntil: "ಮಾನ್ಯತೆ ಅವಧಿ",
      postedAt: "ಪ್ರಕಟಿಸಿದ್ದು",
      smsKicker: "SMS ಮತ್ತು ಪರಿಹಾರ ಸೂಚನೆಗಳು",
      smsTitle: "ಸೂಚನೆಗಳು",
      smsSub: "ಎಚ್ಚರಿಕೆಗಳು ಅಥವಾ ದೂರುಗಳು ಪರಿಹಾರವಾದಾಗ ಸ್ವಯಂಚಾಲಿತ SMS ಸಂದೇಶಗಳು.",
      smsInboxTitle: "SMS ಇನ್‌ಬಾಕ್ಸ್",
      smsToast: "ನಗರ ಆಡಳಿತದಿಂದ ಹೊಸ SMS ಸೂಚನೆ ಬಂದಿದೆ.",
      smsRead: "ಓದಲಾಗಿದೆ",
      smsNew: "ಹೊಸದು",
      mobHome: "ಮುಖಪುಟ",
      mobReport: "ದೂರು",
      mobTrack: "ಸ್ಥಿತಿ",
      mobUpdates: "ಯೋಜನೆ",
      mobSms: "SMS",
      mobDesk: "ಪ್ರಶ್ನೆ",
      beforeLabel: "ಮೊದಲು (ವರದಿ ಮಾಡಿದ)",
      afterLabel: "ನಂತರ (ಪರಿಹಾರವಾದ)",
      deleteBtn: "ಅಳಿಸಿ",
      verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      official: "ಅಧಿಕೃತ",
      delivered: "ತಲುಪಿದೆ",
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
      cat_General: "ಸಾಮಾನ್ಯ",
      "cat_General Announcement": "ಸಾಮಾನ್ಯ ಪ್ರಕಟಣೆ",
      "st_Submitted": "ಸಲ್ಲಿಸಲಾಗಿದೆ",
      "st_Under Review": "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
      "st_In Progress": "ಕಾರ್ಯನಿರ್ವಹಣೆಯಲ್ಲಿದೆ",
      st_Resolved: "ಪರಿಹಾರವಾಗಿದೆ",
      deskKicker: "ವಾರ್ಡ್ ಪ್ರಶ್ನೆ ಕೇಂದ್ರ",
      deskTitle: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      deskSub: "ಬಸ್ ಮಾರ್ಗ, ಸಮಯ ಅಥವಾ ಸ್ಥಳೀಯ ಸೇವೆಗಳ ಬಗ್ಗೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಕೇಳಿ. ಅಧಿಕೃತ ಉತ್ತರಕ್ಕೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಬೇಕಾಗಬಹುದು, ಅಥವಾ ತ್ವರಿತ AI ಉತ್ತರ ಬಳಸಿ.",
      deskTabAsk: "ಪ್ರಶ್ನೆ ಮತ್ತು AI",
      deskTabHelplines: "ಸಹಾಯವಾಣಿಗಳು",
      deskTabFaq: "ವಾರ್ಡ್ FAQ",
      helplinesTitle: "1-ಟ್ಯಾಪ್ ಸಹಾಯವಾಣಿಗಳು",
      helpline247: "24x7 ನೇರ ಕರೆ",
      helpBescom: "ಬೆಸ್ಕಾಂ ವಿದ್ಯುತ್",
      helpWater: "ನೀರು ಸರಬರಾಜು",
      helpPolice: "ಪೊಲೀಸ್ / SOS",
      helpAmbulance: "ಆಂಬ್ಯುಲೆನ್ಸ್",
      helpFire: "ಅಗ್ನಿಶಾಮಕ ಸೇವೆ",
      askFormTitle: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      qaQuestionLabel: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
      qaPh: "ಉದಾ., ಬೆಳಿಗ್ಗೆ 8 ಗಂಟೆಗೆ ಮಂಡಿಪೇಟೆಯಿಂದ KSRTC ಬಸ್ ನಿಲ್ದಾಣಕ್ಕೆ ಯಾವ ಬಸ್ ಹೋಗುತ್ತದೆ?",
      askAiBtn: "ತ್ವರಿತ AI ಉತ್ತರ ಪಡೆಯಿರಿ",
      aiAnswerLabel: "ತ್ವರಿತ AI ಉತ್ತರ (ವಾರ್ಡ್ ಡೆಸ್ಕ್ ಮೂಲಕ ದೃಢೀಕರಿಸಿ)",
      aiThinking: "ಉತ್ತರ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
      aiError: "ಸದ್ಯ AI ಉತ್ತರ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ವಾರ್ಡ್ ಡೆಸ್ಕ್‌ಗೆ ಸಲ್ಲಿಸಿ.",
      aiEmpty: "ಮೊದಲು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ.",
      qaSubmitBtn: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ",
      qaSentSuccess: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಉತ್ತರಕ್ಕೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಬೇಕಾಗಬಹುದು.",
      qaPopupTitle: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಲಾಗಿದೆ",
      qaPopupMsg: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಉತ್ತರ ಬರಲು ಕನಿಷ್ಠ 24 ಗಂಟೆ ಬೇಕಾಗಬಹುದು, ಅಥವಾ ಸಂಬಂಧಿತ ಉತ್ತರಕ್ಕಾಗಿ ತ್ವರಿತ AI ಉತ್ತರ ಆಯ್ಕೆಯನ್ನು ಬಳಸಿ.",
      qaPopupAiBtn: "ತ್ವರಿತ AI ಉತ್ತರ ಬಳಸಿ",
      qaPopupClose: "ಸರಿ",
      queryTag: "ವಾರ್ಡ್ ಪ್ರಶ್ನೆ",
      myQuestionsTitle: "ನನ್ನ ಪ್ರಶ್ನೆಗಳು",
      askedAt: "ಕೇಳಿದ್ದು",
      answeredWord: "ಉತ್ತರಿಸಲಾಗಿದೆ",
      pendingWord: "ಬಾಕಿ ಇದೆ",
      adminReply: "ವಾರ್ಡ್ ಉತ್ತರ",
      waitingReply: "ವಾರ್ಡ್ ಅಧಿಕಾರಿಯ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
      publicFaqTitle: "ವಾರ್ಡ್ ಸಾರ್ವಜನಿಕ FAQ",
      sharedByAdmin: "ಅಡ್ಮಿನ್ ಹಂಚಿಕೊಂಡಿದ್ದಾರೆ",
      wardFaqTag: "ವಾರ್ಡ್ FAQ",
      officialAnswer: "ಅಧಿಕೃತ ಉತ್ತರ",
      imAffected: "ನನಗೂ ಸಮಸ್ಯೆ ಇದೆ",
      affectedMarked: "ದಾಖಲಾಗಿದೆ",
      noMyQuestions: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿಲ್ಲ.",
      noPublicFaq: "ಈ ವಾರ್ಡ್‌ಗೆ ಇನ್ನೂ ಯಾವುದೇ FAQ ಹಂಚಲಾಗಿಲ್ಲ.",
      fabQuery: "ಪ್ರಶ್ನೆ",
      chatTitle: "ಪ್ರಶ್ನೆ ಚಾಟ್",
      chatSub: "ತ್ವರಿತ AI ಮತ್ತು ವಾರ್ಡ್ ಸಹಾಯ",
      chatPlaceholder: "ನಿಮ್ಮ ವಾರ್ಡ್ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...",
      chatSend: "ಕಳುಹಿಸಿ",
      chatWelcome: "ನಮಸ್ಕಾರ! ತ್ವರಿತ AI ಉತ್ತರಕ್ಕಾಗಿ ನಿಮ್ಮ ವಾರ್ಡ್ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ, ಅಥವಾ ನೇರವಾಗಿ ವಾರ್ಡ್ ಅಧಿಕಾರಿಗೆ ಕಳುಹಿಸಿ.",
      chatSendToAdmin: "ವಾರ್ಡ್ ಅಧಿಕಾರಿಗೆ ಕಳುಹಿಸಿ",
      chatSentToAdmin: "ವಾರ್ಡ್ ಅಧಿಕಾರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ",
      chatAdminQueued: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಉತ್ತರಕ್ಕೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಬೇಕಾಗಬಹುದು.",
      prevBtn: "← ಹಿಂದಿನ",
      nextBtn: "ಮುಂದಿನ →",
      pageOf: "ಪುಟ"
    },
    hi: {
      brandSub: "स्मार्ट कम्युनिटी अलर्ट",
      authTabSignIn: "साइन इन",
      authTabSignUp: "नया खाता बनाएं",
      loginTitle: "निवासी लॉगिन",
      loginSub: "अपने वार्ड के लाइव अलर्ट देखने के लिए पंजीकृत Gmail या 10-अंकीय मोबाइल नंबर और पासवर्ड से साइन इन करें।",
      loginLabel: "Gmail या मोबाइल नंबर",
      loginPlaceholder: "Gmail या 10-अंकीय नंबर दर्ज करें",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      loginErrEmpty: "अपना Gmail या 10-अंकीय नंबर और पासवर्ड दर्ज करें।",
      loginErrInvalid: "गलत ID या पासवर्ड। कृपया फिर से कोशिश करें।",
      loginBtn: "वार्ड बोर्ड पर जाएं",
      forgotPasswordLink: "पासवर्ड रीसेट करें?",
      resetTitle: "पासवर्ड रीसेट करें",
      resetSub: "अपना पंजीकृत Gmail या 10-अंकीय मोबाइल नंबर दर्ज करें और सीधे नया पासवर्ड सेट करें।",
      resetNewPassLabel: "नया पासवर्ड",
      resetConfirmPassLabel: "नया पासवर्ड पुष्टि करें",
      resetBtn: "पासवर्ड अपडेट करें",
      backToSignInBtn: "← साइन इन पर वापस जाएं",
      resetErrEmpty: "अपना पंजीकृत Gmail या 10-अंकीय मोबाइल नंबर दर्ज करें।",
      resetErrShort: "नया पासवर्ड कम से कम 6 अक्षर का होना चाहिए।",
      resetErrNotFound: "इस Gmail या 10-अंकीय मोबाइल नंबर से कोई खाता नहीं मिला।",
      resetSuccess: "पासवर्ड अपडेट हो गया! अपने नए पासवर्ड से साइन इन करें।",
      signupTitle: "नया निवासी खाता बनाएं",
      signupSub: "अपने 10-अंकीय मोबाइल नंबर और आधिकारिक वार्ड सत्यापन कोड के साथ एक बार पंजीकरण करें। Gmail वैकल्पिक है।",
      signupNameLabel: "पूरा नाम",
      signupNamePh: "अपना पूरा नाम दर्ज करें",
      signupEmailLabel: "Gmail (वैकल्पिक)",
      signupEmailPh: "name@gmail.com (वैकल्पिक)",
      signupPhoneLabel: "10-अंकीय मोबाइल",
      signupPhonePh: "9876543210",
      signupWardLabel: "अपना वार्ड चुनें",
      signupGpsBtn: "GPS से वार्ड सत्यापित करें",
      signupGpsChecking: "GPS जांचा जा रहा है...",
      signupGpsMatched: "GPS सत्यापित",
      signupGpsOtherWard: "GPS के अनुसार नज़दीकी वार्ड:",
      signupGpsFailed: "GPS उपलब्ध नहीं; वार्ड कोड आपके वार्ड की पुष्टि करेगा।",
      signupWardCodeLabel: "आधिकारिक वार्ड सत्यापन कोड",
      signupWardCodePh: "उदा., CP-W1-MP",
      signupWardCodeHint: "वार्ड निवासी पुष्टि के लिए अपने वार्ड कार्यालय / एडमिन से कोड प्राप्त करें।",
      signupAddrLabel: "मकान नंबर / गली / लैंडमार्क (वैकल्पिक)",
      signupAddrPh: "उदा., #14, दूसरा क्रॉस, पानी की टंकी के पास",
      signupConfirmLabel: "पुष्टि करें",
      signupConfirmPh: "पासवर्ड दोबारा लिखें",
      signupPassPh: "कम से कम 6 अक्षर",
      signupErrPassMismatch: "पासवर्ड मेल नहीं खा रहे हैं।",
      signupBtn: "सत्यापित खाता बनाएं",
      wardOpt_mandipete: "वार्ड 1 - मंडीपेटे",
      wardOpt_sit_main_road: "वार्ड 2 - एसआईटी मेन रोड और एक्सटेंशन",
      wardOpt_batawadi: "वार्ड 3 - बटावाड़ी",
      wardOpt_kyathsandra: "वार्ड 4 - क्याथसांद्रा / NH-48 कॉरिडोर",
      wardOpt_ss_puram: "वार्ड 5 - एस.एस. पुरम",
      ward_mandipete: "मंडीपेटे",
      ward_sit_main_road: "एसआईटी मेन रोड और एक्सटेंशन",
      ward_batawadi: "बटावाड़ी",
      ward_kyathsandra: "क्याथसांद्रा / NH-48 कॉरिडोर",
      ward_ss_puram: "एस.एस. पुरम",
      wardNum_1: "वार्ड 1",
      wardNum_2: "वार्ड 2",
      wardNum_3: "वार्ड 3",
      wardNum_4: "वार्ड 4",
      wardNum_5: "वार्ड 5",
      navHome: "होम",
      navReport: "शिकायत",
      navComplaints: "मेरी शिकायतें",
      navUpdates: "योजनाएं",
      navSms: "सूचनाएं",
      navDesk: "पूछताछ",
      logout: "लॉग आउट",
      wardLabel: "वार्ड",
      networkKicker: "कर्नाटक कम्युनिटी अलर्ट नेटवर्क",
      heroTitle: "आपके वार्ड का हर अलर्ट, सही समय पर।",
      heroSub: "पानी, बिजली, बस, सड़क, सफाई, मौसम और आपातकालीन सूचनाएं सीधे स्थानीय अधिकारियों से।",
      coverageKicker: "श्रेणी के अनुसार फ़िल्टर करें",
      alertBoardKicker: "अलर्ट बोर्ड",
      latestAnnouncements: "ताज़ा घोषणाएं",
      liveNow: "लाइव अलर्ट",
      liveWord: "लाइव",
      totalWord: "कुल",
      eta: "अनुमानित समय",
      sev_CRITICAL: "गंभीर",
      sev_HIGH: "उच्च",
      sev_MEDIUM: "मध्यम",
      complaintsKicker: "निवासी शिकायतें",
      fileComplaintTitle: "शिकायत दर्ज करें",
      fileComplaintSub: "लाइव GPS फोटो के साथ स्थानीय समस्या की रिपोर्ट करें और स्थिति ट्रैक करें।",
      reportStep1Tab: "1. समस्या का विवरण",
      reportStep2Tab: "2. लाइव फोटो और सबमिट",
      nextLivePhotoBtn: "आगे: लाइव फोटो →",
      backStepBtn: "← पीछे",
      theProblem: "समस्या का विवरण",
      complaintTitleLabel: "शिकायत का शीर्षक",
      ticketTitlePh: "उदा., मुख्य सड़क पर बड़ा गड्ढा",
      complaintCatLabel: "शिकायत की श्रेणी",
      catOpt_Road: "सड़क / गड्ढा",
      catOpt_Garbage: "कचरा / स्वच्छता",
      catOpt_Transport: "बस / परिवहन",
      complaintDescLabel: "शिकायत का विवरण",
      ticketDescPh: "समस्या, कब से शुरू हुई और नज़दीकी लैंडमार्क बताएं...",
      whereItIs: "स्थान",
      exactLocLabel: "सटीक स्थान (वैकल्पिक)",
      ticketLocPh: "उदा., चौथा क्रॉस, मंदिर के सामने",
      livePhotoLabel: "लाइव फोटो प्रमाण - अनिवार्य (गैलरी बंद)",
      cameraHint: "मौके पर लाइव फोटो लें। सत्यापन के लिए गैलरी अपलोड बंद है।",
      takeLivePhoto: "लाइव फोटो लें",
      captureGpsBtn: "लाइव GPS के साथ कैप्चर करें",
      retakePhoto: "फिर से फोटो लें",
      videoLabel: "लाइव वीडियो (वैकल्पिक, 6 सेकंड)",
      videoHint: "संदर्भ के लिए 480p का छोटा वीडियो जोड़ें। यह सीधे रिकॉर्ड होता है, गैलरी से अपलोड नहीं।",
      recordVideoBtn: "6 सेकंड का वीडियो रिकॉर्ड करें",
      recordingLabel: "रिकॉर्ड हो रहा है...",
      videoReady: "लाइव वीडियो तैयार है",
      removeVideo: "वीडियो हटाएं",
      videoTooLarge: "वीडियो बहुत बड़ा है। दोबारा रिकॉर्ड करें।",
      videoUnsupported: "इस ब्राउज़र में लाइव वीडियो समर्थित नहीं है। आप लाइव फोटो से शिकायत भेज सकते हैं।",
      videoDenied: "कैमरा अनुमति अस्वीकार। कैमरा एक्सेस की अनुमति दें।",
      submitComplaintBtn: "शिकायत सबमिट करें",
      myComplaintsTitle: "मेरी शिकायतें",
      myComplaintsSub: "स्थिति, लाइव समाधान काउंटडाउन और समाधान के बाद पहले और बाद की फोटो देखें।",
      trackTabBtn: "ID से खोजें",
      trackLabel: "ID से शिकायत ट्रैक करें",
      trackPh: "उदा., CP-482910-AB12",
      findBtn: "खोजें",
      trackNotFound: "इस ID से कोई शिकायत नहीं मिली:",
      statusWord: "स्थिति",
      submittedComplaintsTitle: "दर्ज शिकायतें",
      wardTodayTabBtn: "वार्ड आज",
      wardTodayCardTitle: "आपके वार्ड में आज की शिकायतें",
      todayWord: "आज",
      noWardTodayComplaints: "आपके वार्ड में आज अभी तक कोई शिकायत दर्ज नहीं हुई है।",
      sameDayExistsTitle: "आपके वार्ड में आज पहले से दर्ज है",
      sameDayExistsSub: "इस श्रेणी की शिकायत आज पहले ही दर्ज हो चुकी है। डुप्लीकेट शिकायत करने के बजाय, नीचे हाथ उठाकर बताएं कि आप भी इस समस्या का सामना कर रहे हैं।",
      raiseHandBtn: "हाथ उठाएं — मुझे भी यही समस्या है",
      handRaisedBtn: "हाथ उठाया गया — यही समस्या है",
      youReportedToday: "आपने आज पहले ही इस समस्या की शिकायत की है",
      viewMyComplaintsBtn: "मेरी शिकायतें देखें",
      facingThisCount: "निवासी इस समस्या से प्रभावित",
      oneResidentFacing: "1 निवासी ने रिपोर्ट किया",
      othersAlsoFacing: "अन्य लोग भी प्रभावित हैं",
      handRaisedToast: "हाथ उठाया गया! प्रभावित निवासियों में आपका नाम जुड़ गया है।",
      handLoweredToast: "हाथ हटाया गया।",
      reportedByWord: "शिकायतकर्ता",
      etaPopupTitle: "समाधान समय अपडेट",
      etaPopupViewBtn: "मेरी शिकायतें देखें",
      etaTargetWindow: "लक्ष्य समाधान अवधि",
      etaPromisedWindow: "निर्धारित अवधि",
      etaLeftWord: "बाकी",
      etaOverdueBy: "समय सीमा समाप्त:",
      dayWord: "दिन",
      daysWord: "दिन",
      hourWord: "घंटा",
      hoursWord: "घंटे",
      minWord: "मिनट",
      minsWord: "मिनट",
      schemesKicker: "वार्ड अपडेट और योजनाएं",
      schemesTitle: "योजनाएं और विकास कार्य",
      schemesSub: "आपके वार्ड के लिए आधिकारिक योजनाएं, नई सड़क और स्थानीय घोषणाएं।",
      wardSchemesCardTitle: "वार्ड योजनाएं और घोषणाएं",
      devUpdate: "विकास / अपडेट",
      validUntil: "तक मान्य",
      postedAt: "प्रकाशित",
      smsKicker: "SMS और समाधान अलर्ट",
      smsTitle: "सूचनाएं",
      smsSub: "अलर्ट या शिकायत हल होने पर स्वचालित SMS संदेश।",
      smsInboxTitle: "SMS इनबॉक्स",
      smsToast: "नगर प्रशासन से नई SMS सूचना मिली है।",
      smsRead: "पढ़ा गया",
      smsNew: "नया",
      mobHome: "होम",
      mobReport: "रिपोर्ट",
      mobTrack: "ट्रैक",
      mobUpdates: "अपडेट",
      mobSms: "SMS",
      mobDesk: "पूछताछ",
      beforeLabel: "पहले (शिकायत फोटो)",
      afterLabel: "बाद में (समाधान फोटो)",
      deleteBtn: "हटाएं",
      verified: "सत्यापित",
      official: "आधिकारिक",
      delivered: "प्राप्त",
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
      cat_General: "सामान्य",
      "cat_General Announcement": "सामान्य घोषणा",
      "st_Submitted": "दर्ज",
      "st_Under Review": "समीक्षा में",
      "st_In Progress": "प्रगति पर",
      st_Resolved: "हल हो गया",
      deskKicker: "वार्ड क्वेरी डेस्क",
      deskTitle: "प्रश्न पूछें",
      deskSub: "बस रूट, समय या स्थानीय सेवाओं के बारे में कभी भी पूछें। आधिकारिक उत्तर में कम से कम 24 घंटे लग सकते हैं, या तुरंत सहायता के लिए त्वरित AI उत्तर आज़माएं।",
      deskTabAsk: "पूछें और AI",
      deskTabHelplines: "हेल्पलाइन",
      deskTabFaq: "वार्ड FAQ",
      helplinesTitle: "1-टैप वार्ड हेल्पलाइन",
      helpline247: "24x7 सीधी कॉल",
      helpBescom: "बेस्कॉम बिजली",
      helpWater: "पानी की आपूर्ति",
      helpPolice: "पुलिस / SOS",
      helpAmbulance: "एम्बुलेंस",
      helpFire: "अग्निशमन सेवा",
      askFormTitle: "प्रश्न पूछें",
      qaQuestionLabel: "आपका प्रश्न",
      qaPh: "उदा., सुबह 8 बजे मंडीपेटे से KSRTC बस स्टैंड के लिए कौन सी बस जाती है?",
      askAiBtn: "त्वरित AI उत्तर पाएं",
      aiAnswerLabel: "त्वरित AI उत्तर (वार्ड डेस्क से पुष्टि करें)",
      aiThinking: "उत्तर लाया जा रहा है...",
      aiError: "अभी AI उत्तर उपलब्ध नहीं है। कृपया अपना प्रश्न वार्ड डेस्क को भेजें।",
      aiEmpty: "पहले अपना प्रश्न लिखें।",
      qaSubmitBtn: "प्रश्न सबमिट करें",
      qaSentSuccess: "प्रश्न सबमिट हो गया। आधिकारिक उत्तर में कम से कम 24 घंटे लग सकते हैं।",
      qaPopupTitle: "प्रश्न सबमिट हो गया",
      qaPopupMsg: "आपका प्रश्न सबमिट हो गया है। आधिकारिक उत्तर आने में कम से कम 24 घंटे लग सकते हैं, या संबंधित उत्तर पाने के लिए त्वरित AI उत्तर विकल्प का उपयोग करें।",
      qaPopupAiBtn: "त्वरित AI उत्तर उपयोग करें",
      qaPopupClose: "ठीक है",
      queryTag: "वार्ड प्रश्न",
      myQuestionsTitle: "मेरे प्रश्न",
      askedAt: "पूछा गया",
      answeredWord: "उत्तर दिया गया",
      pendingWord: "लंबित",
      adminReply: "वार्ड का उत्तर",
      waitingReply: "वार्ड एडमिन के उत्तर की प्रतीक्षा...",
      publicFaqTitle: "वार्ड पब्लिक FAQ",
      sharedByAdmin: "एडमिन द्वारा साझा",
      wardFaqTag: "वार्ड FAQ",
      officialAnswer: "आधिकारिक उत्तर",
      imAffected: "मैं भी प्रभावित हूँ",
      affectedMarked: "प्रभावित दर्ज",
      noMyQuestions: "आपने अभी तक कोई प्रश्न नहीं पूछा है।",
      noPublicFaq: "इस वार्ड के लिए अभी कोई पब्लिक FAQ नहीं है।",
      fabQuery: "पूछें",
      chatTitle: "क्वेरी चैट",
      chatSub: "त्वरित AI और वार्ड सहायता",
      chatPlaceholder: "अपना वार्ड प्रश्न लिखें...",
      chatSend: "भेजें",
      chatWelcome: "नमस्ते! तुरंत AI उत्तर के लिए अपने वार्ड के बारे में कोई भी प्रश्न पूछें, या सीधे वार्ड एडमिन को भेजें।",
      chatSendToAdmin: "वार्ड एडमिन को भेजें",
      chatSentToAdmin: "वार्ड एडमिन को भेजा गया",
      chatAdminQueued: "प्रश्न सबमिट हो गया। आधिकारिक उत्तर में कम से कम 24 घंटे लग सकते हैं।",
      prevBtn: "← पिछला",
      nextBtn: "अगला →",
      pageOf: "पृष्ठ"
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!TRANSLATIONS[currentLang]) currentLang = "en";

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function wardDisplayName(areaOrId) {
    const id = typeof areaOrId === "string" ? areaOrId : areaOrId && areaOrId.id;
    if (!id) return "";
    const key = "ward_" + id;
    const tr = t(key);
    if (tr !== key) return tr;
    return typeof areaOrId === "object" && areaOrId.name ? areaOrId.name : DB.getAreaName(id);
  }

  function wardFullDisplay(area) {
    if (!area) return "";
    const m = /^Ward\s*(\d+)/i.exec(String(area.ward || ""));
    const wNum = m ? t("wardNum_" + m[1]) : String(area.ward || "");
    return `${wNum} - ${wardDisplayName(area)}`;
  }

  function catLabel(cat) {
    const key = "cat_" + cat;
    const label = t(key);
    return label === key ? String(cat || "") : label;
  }

  function sevLabel(priority) {
    const key = "sev_" + priority;
    const label = t(key);
    return label === key ? priority : label;
  }

  function statusLabel(status) {
    const key = "st_" + status;
    const label = t(key);
    return label === key ? String(status || "") : label;
  }

  function fmtTime(iso) { return DB.formatTime(iso, currentLang); }

  function formatCountdownText(info) {
    if (!info) return "";
    const parts = [];
    if (info.days > 0) parts.push(`${info.days} ${info.days === 1 ? t("dayWord") : t("daysWord")}`);
    if (info.hours > 0) parts.push(`${info.hours} ${info.hours === 1 ? t("hourWord") : t("hoursWord")}`);
    if (info.days === 0 && info.minutes > 0) parts.push(`${info.minutes} ${info.minutes === 1 ? t("minWord") : t("minsWord")}`);
    const span = parts.join(" ") || `1 ${t("minWord")}`;
    return info.isOverdue ? `${t("etaOverdueBy")} ${span}` : `${span} ${t("etaLeftWord")}`;
  }

  // ---- Dynamic Content Translation Cache (/api/translate) ----
  let dynCache = { kn: {}, hi: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(DYN_CACHE_KEY) || "null");
    if (saved && typeof saved === "object") {
      dynCache.kn = saved.kn && typeof saved.kn === "object" ? saved.kn : {};
      dynCache.hi = saved.hi && typeof saved.hi === "object" ? saved.hi : {};
    }
  } catch (e) {}

  const pendingDynTexts = { kn: new Set(), hi: new Set() };
  let dynBatchTimer = null;

  function saveDynCache() {
    try {
      ["kn", "hi"].forEach((lang) => {
        const keys = Object.keys(dynCache[lang]);
        if (keys.length > 250) {
          keys.slice(0, keys.length - 250).forEach((k) => delete dynCache[lang][k]);
        }
      });
      localStorage.setItem(DYN_CACHE_KEY, JSON.stringify(dynCache));
    } catch (e) {}
  }

  function trDyn(text) {
    const raw = String(text || "").trim();
    if (!raw || currentLang === "en") return raw;
    const bucket = dynCache[currentLang];
    return (bucket && bucket[raw]) || raw;
  }

  function queueDynamicTexts(texts) {
    if (currentLang === "en" || !Array.isArray(texts)) return;
    const lang = currentLang;
    let added = false;
    texts.forEach((item) => {
      const s = String(item || "").trim();
      if (!s || s.length < 2) return;
      if (dynCache[lang] && dynCache[lang][s]) return;
      if (!pendingDynTexts[lang].has(s)) {
        pendingDynTexts[lang].add(s);
        added = true;
      }
    });
    if (added && !dynBatchTimer) {
      dynBatchTimer = setTimeout(flushDynamicTranslations, 250);
    }
  }

  async function flushDynamicTranslations() {
    dynBatchTimer = null;
    for (const lang of ["kn", "hi"]) {
      const batch = Array.from(pendingDynTexts[lang]).slice(0, 20);
      if (!batch.length) continue;
      batch.forEach((s) => pendingDynTexts[lang].delete(s));
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ targetLang: lang, texts: batch })
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && Array.isArray(data.translations)) {
          let changed = false;
          batch.forEach((orig, idx) => {
            const tr = typeof data.translations[idx] === "string" ? data.translations[idx].trim() : "";
            if (tr && tr !== orig) {
              dynCache[lang][orig] = tr;
              changed = true;
            }
          });
          if (changed) {
            saveDynCache();
            if (currentLang === lang && session) renderAll(true);
          }
        }
      } catch (e) {}
    }
  }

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

  const CATEGORIES = ["ALL", "Water Supply", "Electricity", "Transportation", "Road Closure", "Garbage Collection", "Weather", "Emergency"];

  const authScreen = document.getElementById("residentAuthScreen");
  const appEl = document.getElementById("residentApp");
  const loginForm = document.getElementById("residentLoginForm");
  const loginError = document.getElementById("residentLoginError");
  const identifierInput = document.getElementById("residentIdentifier");
  const passwordInput = document.getElementById("residentPassword");

  const signupForm = document.getElementById("residentSignupForm");
  const signupError = document.getElementById("residentSignupError");
  const signupGpsBtn = document.getElementById("signupGpsBtn");
  const signupGpsStatus = document.getElementById("signupGpsStatus");
  let signupGpsVerified = false;

  // Segmented Tabs Wiring
  function wireSegTabs(attrName, panelMap) {
    document.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute(attrName);
        document.querySelectorAll(`[${attrName}]`).forEach((b) => b.classList.toggle("active", b === btn));
        Object.keys(panelMap).forEach((key) => {
          const panel = document.getElementById(panelMap[key]);
          if (panel) panel.classList.toggle("active", key === val);
        });
      });
    });
  }

  wireSegTabs("data-auth-tab", { signin: "authSignInPanel", signup: "authSignUpPanel" });
  wireSegTabs("data-comp-tab", { list: "compListPanel", wardToday: "compWardTodayPanel", track: "compTrackPanel" });
  wireSegTabs("data-desk-tab", { ask: "deskAskPanel", helplines: "deskHelpPanel", mine: "deskMinePanel", faq: "deskFaqPanel" });

  function setReportStep(step) {
    document.querySelectorAll("[data-report-step]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-report-step") === String(step)));
    document.getElementById("reportStep1").classList.toggle("active", String(step) === "1");
    document.getElementById("reportStep2").classList.toggle("active", String(step) === "2");
  }
  document.querySelectorAll("[data-report-step]").forEach((b) => b.addEventListener("click", () => setReportStep(b.getAttribute("data-report-step"))));
  const ticketCategoryEl = document.getElementById("ticketCategory");
  const sameDayComplaintBox = document.getElementById("sameDayComplaintBox");
  const newComplaintStep1Fields = document.getElementById("newComplaintStep1Fields");
  const reportStepTabs = document.getElementById("reportStepTabs");

  function renderSameDayComplaintGate() {
    if (!session || !ticketCategoryEl || !sameDayComplaintBox || !newComplaintStep1Fields) return;
    const cat = ticketCategoryEl.value;
    const matches = DB.getSameDayCategoryTickets(session.areaId, cat);

    if (!matches.length) {
      sameDayComplaintBox.classList.add("hidden");
      sameDayComplaintBox.innerHTML = "";
      newComplaintStep1Fields.classList.remove("hidden");
      if (reportStepTabs) reportStepTabs.classList.remove("hidden");
      return;
    }

    stopCamera();
    setReportStep(1);
    if (reportStepTabs) reportStepTabs.classList.add("hidden");
    newComplaintStep1Fields.classList.add("hidden");
    sameDayComplaintBox.classList.remove("hidden");

    const cardsHtml = matches.map((tk) => {
      const cls = tk.status === "In Progress" || tk.status === "Under Review" ? "pill-high" : "pill-medium";
      const raisedList = Array.isArray(tk.affectedBy) ? tk.affectedBy : [];
      const totalCount = 1 + raisedList.length;
      const isMine = tk.residentId === session.id;
      const hasRaised = raisedList.includes(session.id);
      const countText = totalCount === 1 ? t("oneResidentFacing") : `${totalCount} ${t("facingThisCount")}`;

      const actionHtml = isMine
        ? `<button type="button" class="btn btn-outline btn-sm go-my-complaints-btn">${DB.escapeHTML(t("viewMyComplaintsBtn"))}</button>`
        : `<button type="button" class="btn btn-sm btn-raise-hand ${hasRaised ? "raised" : ""} toggle-ticket-hand-btn" data-id="${DB.escapeHTML(tk.id)}">${DB.escapeHTML(hasRaised ? "✋ " + t("handRaisedBtn") : "✋ " + t("raiseHandBtn"))}</button>`;

      return `
        <article class="feed-card">
          <div class="feed-card-top">
            <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(tk.trackingCode || tk.id)} · ${DB.escapeHTML(t("todayWord"))}</span>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <span class="pill pill-high">${DB.escapeHTML(countText)}</span>
              <span class="pill ${cls}">${DB.escapeHTML(statusLabel(tk.status))}</span>
            </div>
          </div>
          <div class="feed-title">${DB.escapeHTML(tk.title || tk.category)}</div>
          <p class="feed-desc">${DB.escapeHTML(tk.description)}</p>
          ${tk.exactLocation ? `<div style="font-size:12px; color:var(--muted);">${ICONS.PIN} ${DB.escapeHTML(tk.exactLocation)}</div>` : ""}
          ${tk.photoDataUrl ? `<img src="${DB.sanitizeImageUrl(tk.photoDataUrl)}" alt="Reported evidence" class="ticket-photo" />` : ""}
          <div class="feed-footer">
            <span>${DB.escapeHTML(t("reportedByWord"))}: <strong>${DB.escapeHTML(tk.residentName || "Resident")}</strong> · ${DB.escapeHTML(fmtTime(tk.createdAt))}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    }).join("");

    sameDayComplaintBox.innerHTML = `
      <div class="same-day-banner">
        <div class="same-day-banner-title">✋ ${DB.escapeHTML(t("sameDayExistsTitle"))} (${DB.escapeHTML(catLabel(cat))})</div>
        <div class="same-day-banner-sub">${DB.escapeHTML(t("sameDayExistsSub"))}</div>
      </div>
      <div class="cards-grid">${cardsHtml}</div>
    `;
  }

  if (ticketCategoryEl) {
    ticketCategoryEl.addEventListener("change", () => {
      ticketMsg.classList.remove("show");
      renderSameDayComplaintGate();
    });
  }

  document.getElementById("reportNextStepBtn").addEventListener("click", () => {
    if (session && ticketCategoryEl && DB.getSameDayCategoryTickets(session.areaId, ticketCategoryEl.value).length > 0) {
      renderSameDayComplaintGate();
      return;
    }
    const titleEl = document.getElementById("ticketTitle");
    const descEl = document.getElementById("ticketDescription");
    if (!titleEl.value.trim()) { titleEl.focus(); return; }
    if (!descEl.value.trim()) { descEl.focus(); return; }
    setReportStep(2);
  });
  document.getElementById("reportPrevStepBtn").addEventListener("click", () => setReportStep(1));

  // GPS Verification on Signup
  if (signupGpsBtn) {
    signupGpsBtn.addEventListener("click", () => {
      signupGpsStatus.textContent = t("signupGpsChecking");
      if (!navigator.geolocation) {
        signupGpsStatus.textContent = t("signupGpsFailed");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const nearest = DB.detectNearestWard(pos.coords.latitude, pos.coords.longitude);
          if (nearest && nearest.area) {
            const wardSelect = document.getElementById("signupWard");
            if (wardSelect && nearest.distanceKm <= 6) {
              wardSelect.value = nearest.area.id;
              signupGpsVerified = true;
              signupGpsStatus.textContent = `${t("signupGpsMatched")}: ${wardDisplayName(nearest.area)} (${nearest.distanceKm} km)`;
            } else {
              signupGpsStatus.textContent = `${t("signupGpsOtherWard")} ${wardDisplayName(nearest.area)}`;
            }
          }
        },
        () => { signupGpsStatus.textContent = t("signupGpsFailed"); },
        { enableHighAccuracy: true, timeout: 7000 }
      );
    });
  }

  let session = DB.getSession();
  if (session && (session.role !== "resident" || !DB.getArea(session.areaId))) {
    DB.clearSession();
    session = null;
  }

  let selectedCategory = "ALL";
  let mediaStream = null;
  let capturedPhotoData = null;
  let capturedCoords = null;
  let capturedVideoData = null;
  let activeRecording = null;
  let lastSmsCount = 0;
  let lastRenderedDb = null;
  let lastCountdownTick = 0;

  // Mobile card deck page state
  const deckPages = { alerts: 0, tickets: 0, wardToday: 0, schemes: 0, sms: 0, myQ: 0, faq: 0 };

  const wardNameLabel = document.getElementById("wardNameLabel");
  const cameraPreview = document.getElementById("cameraPreview");
  const photoCanvas = document.getElementById("photoCanvas");
  const capturedPhotoImg = document.getElementById("capturedPhotoImg");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const capturePhotoBtn = document.getElementById("capturePhotoBtn");
  const retakePhotoBtn = document.getElementById("retakePhotoBtn");
  const capturedGpsInfo = document.getElementById("capturedGpsInfo");
  const ticketMsg = document.getElementById("ticketMsg");
  const recordVideoBtn = document.getElementById("recordVideoBtn");
  const removeVideoBtn = document.getElementById("removeVideoBtn");
  const videoPreviewEl = document.getElementById("videoPreviewEl");
  const videoStatus = document.getElementById("videoStatus");
  const askAiBtn = document.getElementById("askAiBtn");
  const aiAnswerBox = document.getElementById("aiAnswerBox");

  function showTicketError(message) {
    ticketMsg.className = "msg-box msg-error show";
    ticketMsg.textContent = message;
  }
  function setVideoStatus(text) { videoStatus.textContent = text || ""; }

  // ---- Live 6-second video ----
  function pickVideoMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    return ["video/webm;codecs=vp8", "video/webm", "video/mp4"].find((m) => MediaRecorder.isTypeSupported(m)) || "";
  }
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  function normalizeVideoDataUrl(dataUrl) {
    const m = /^data:(video\/(?:webm|mp4))[^,]*;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ""));
    return m ? `data:${m[1]};base64,${m[2]}` : "";
  }
  function resetVideo() {
    capturedVideoData = null;
    videoPreviewEl.removeAttribute("src");
    videoPreviewEl.load();
    videoPreviewEl.classList.add("hidden");
    removeVideoBtn.classList.add("hidden");
    setVideoStatus("");
  }
  function stopLiveRecording(discard) {
    const rec = activeRecording;
    if (!rec) return;
    if (discard) rec.discard = true;
    clearTimeout(rec.timer);
    if (rec.recorder.state !== "inactive") rec.recorder.stop();
  }
  function failVideo(message) { setVideoStatus(""); showTicketError(message); }

  async function finishLiveRecording(rec, mimeType) {
    if (activeRecording === rec) activeRecording = null;
    rec.stream.getTracks().forEach((tr) => tr.stop());
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
    recordVideoBtn.disabled = false;
    if (rec.discard) { setVideoStatus(""); return; }

    const blob = new Blob(rec.chunks, { type: rec.recorder.mimeType || mimeType || "video/webm" });
    if (!blob.size) return failVideo(t("videoUnsupported"));
    if (blob.size > MAX_VIDEO_BYTES) return failVideo(t("videoTooLarge"));
    const dataUrl = normalizeVideoDataUrl(await blobToDataUrl(blob));
    if (!dataUrl) return failVideo(t("videoUnsupported"));

    capturedVideoData = dataUrl;
    videoPreviewEl.src = dataUrl;
    videoPreviewEl.classList.remove("hidden");
    removeVideoBtn.classList.remove("hidden");
    setVideoStatus(t("videoReady"));
  }

  async function recordLiveVideo() {
    ticketMsg.classList.remove("show");
    if (!window.MediaRecorder || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return failVideo(t("videoUnsupported"));
    if (activeRecording) return;
    stopCamera();
    resetVideo();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 854, max: 854 }, height: { ideal: 480, max: 480 }, frameRate: { ideal: 15, max: 15 } },
        audio: false
      });
    } catch (err) { return failVideo(t("videoDenied")); }
    const mimeType = pickVideoMime();
    const options = { videoBitsPerSecond: VIDEO_BITRATE };
    if (mimeType) options.mimeType = mimeType;
    let recorder;
    try { recorder = new MediaRecorder(stream, options); }
    catch (err) { stream.getTracks().forEach((tr) => tr.stop()); return failVideo(t("videoUnsupported")); }
    const rec = { recorder, stream, timer: null, discard: false, chunks: [] };
    activeRecording = rec;
    recorder.addEventListener("dataavailable", (e) => { if (e.data && e.data.size) rec.chunks.push(e.data); });
    recorder.addEventListener("stop", () => finishLiveRecording(rec, mimeType));
    recordVideoBtn.disabled = true;
    cameraPreview.srcObject = stream;
    cameraPreview.classList.remove("hidden");
    setVideoStatus(t("recordingLabel"));
    recorder.start(500);
    rec.timer = setTimeout(() => stopLiveRecording(false), VIDEO_MAX_MS);
  }

  // ---- Language Application ----
  function applyLanguage() {
    document.documentElement.lang = currentLang;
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
      updateHeader();
      renderCategories();
      renderAll(true);
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem(LANG_KEY, currentLang);
      applyLanguage();
    });
  });

  function stopCamera() {
    stopLiveRecording(true);
    if (mediaStream) { mediaStream.getTracks().forEach((tr) => tr.stop()); mediaStream = null; }
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
  }

  function catIcon(cat) { return ICONS[cat] || ICONS.DEFAULT; }

  function priorityPill(priority, status) {
    if (status === "resolved") return `<span class="pill pill-resolved">${ICONS.CHECK} ${DB.escapeHTML(t("resolved"))}</span>`;
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "pill-critical" : p === "MEDIUM" ? "pill-medium" : "pill-high";
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(sevLabel(p))}</span>`;
  }

  function showAuth() { authScreen.classList.remove("hidden"); appEl.classList.add("hidden"); applyLanguage(); }

  function showApp() {
    authScreen.classList.add("hidden");
    appEl.classList.remove("hidden");
    const params = new URLSearchParams(window.location.search);
    if (params.get("blocked") === "1") {
      DB.showToast("Access Denied: Residents cannot access the Admin Console.", "error");
      window.history.replaceState({}, "", "index.html");
    }
    applyLanguage();
    restoreFabPosition();
  }

  function updateHeader() {
    if (!session) return;
    const area = DB.getArea(session.areaId);
    const isWardAccount = String(session.id || "").startsWith("ward_");
    const headerSub = area
      ? (isWardAccount ? wardFullDisplay(area) : `${session.name} - ${wardDisplayName(area)}`)
      : `${session.name} - ${wardDisplayName(session.areaId)}`;
    document.getElementById("residentHeaderSub").textContent = headerSub;
    if (area && wardNameLabel) wardNameLabel.textContent = wardFullDisplay(area);
  }

  function renderCategories() {
    document.getElementById("categoryGrid").innerHTML = CATEGORIES.map((key) => `
      <button type="button" class="cat-chip ${selectedCategory === key ? "active" : ""}" data-cat="${DB.escapeHTML(key)}">
        ${catIcon(key)}<span>${DB.escapeHTML(t("cat_" + key))}</span>
      </button>
    `).join("");
  }

  // Mobile Deck Pager Helper (Preserves full card size without vertical scrolling)
  function renderPagedDeck(deckKey, itemsHtml, listEl, pagerEl, emptyHtml) {
    if (!listEl) return;
    if (!itemsHtml.length) {
      listEl.innerHTML = emptyHtml;
      if (pagerEl) pagerEl.classList.add("hidden");
      return;
    }
    const isMobile = window.innerWidth < 880;
    if (!isMobile || itemsHtml.length <= MOBILE_PAGE_SIZE) {
      listEl.innerHTML = itemsHtml.join("");
      if (pagerEl) pagerEl.classList.add("hidden");
      return;
    }
    const totalPages = Math.ceil(itemsHtml.length / MOBILE_PAGE_SIZE);
    if (deckPages[deckKey] >= totalPages) deckPages[deckKey] = totalPages - 1;
    if (deckPages[deckKey] < 0) deckPages[deckKey] = 0;
    const page = deckPages[deckKey];
    const slice = itemsHtml.slice(page * MOBILE_PAGE_SIZE, (page + 1) * MOBILE_PAGE_SIZE);
    listEl.innerHTML = slice.join("");

    if (pagerEl) {
      pagerEl.classList.remove("hidden");
      pagerEl.innerHTML = `
        <span class="deck-pager-info">${DB.escapeHTML(t("pageOf"))} ${page + 1} / ${totalPages} (${itemsHtml.length})</span>
        <div class="deck-pager-btns">
          <button type="button" class="btn btn-outline btn-sm deck-nav-btn" data-deck="${deckKey}" data-dir="-1" ${page === 0 ? "disabled" : ""}>${DB.escapeHTML(t("prevBtn"))}</button>
          <button type="button" class="btn btn-outline btn-sm deck-nav-btn" data-deck="${deckKey}" data-dir="1" ${page >= totalPages - 1 ? "disabled" : ""}>${DB.escapeHTML(t("nextBtn"))}</button>
        </div>
      `;
    }
  }

  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest(".deck-nav-btn");
    if (!navBtn) return;
    const key = navBtn.dataset.deck;
    const dir = Number(navBtn.dataset.dir) || 0;
    if (Object.prototype.hasOwnProperty.call(deckPages, key)) {
      deckPages[key] = Math.max(0, (deckPages[key] || 0) + dir);
      renderAll(true);
    }
  });

  // Resident Resolution ETA Popup Notification
  const residentEtaModal = document.getElementById("residentEtaModal");
  const resEtaModalSub = document.getElementById("resEtaModalSub");
  const resEtaModalBody = document.getElementById("resEtaModalBody");

  function closeResidentEtaModal() { if (residentEtaModal) residentEtaModal.classList.add("hidden"); }
  document.getElementById("resEtaCloseBtn").addEventListener("click", closeResidentEtaModal);
  document.getElementById("resEtaXBtn").addEventListener("click", closeResidentEtaModal);
  document.getElementById("resEtaViewBtn").addEventListener("click", () => {
    closeResidentEtaModal();
    switchView("complaintsView");
  });

  function checkResidentEtaUpdates(myTickets) {
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem(SEEN_ETA_KEY) || "{}") || {}; } catch (e) {}

    for (const tk of myTickets) {
      if (!tk.resolutionUpdatedAt || !tk.resolutionDeadlineAt || tk.status === "Resolved") continue;
      if (seen[tk.id] === tk.resolutionUpdatedAt) continue;

      seen[tk.id] = tk.resolutionUpdatedAt;
      try { localStorage.setItem(SEEN_ETA_KEY, JSON.stringify(seen)); } catch (e) {}

      const info = DB.getTicketDeadlineInfo(tk);
      if (!info) continue;
      resEtaModalSub.textContent = `${tk.trackingCode || tk.id} · ${tk.title || tk.category}`;
      resEtaModalBody.innerHTML = `
        <div class="eta-banner ${info.isNearDeadline ? "near-deadline" : ""}">
          <div class="eta-banner-top">
            <span class="eta-banner-label">${DB.escapeHTML(t("etaTargetWindow"))}</span>
            <span class="eta-banner-countdown">${DB.escapeHTML(formatCountdownText(info))}</span>
          </div>
          <div class="eta-banner-msg" style="margin-top:4px; color:var(--ink); font-weight:600;">${DB.escapeHTML(trDyn(tk.resolutionMessage))}</div>
          <div style="font-size:11.5px; color:var(--muted); margin-top:4px;">${DB.escapeHTML(t("etaPromisedWindow"))}: ${DB.escapeHTML(tk.resolutionPeriodLabel)} (${DB.escapeHTML(fmtTime(info.deadlineAt))})</div>
        </div>
      `;
      residentEtaModal.classList.remove("hidden");
      break;
    }
  }

  function renderAll(force) {
    if (!session) return;
    const ver = DB.getVersion();
    const now = Date.now();
    if (!force && ver === lastRenderedDb && now - lastCountdownTick < 15000) return;

    lastRenderedDb = ver;
    lastCountdownTick = now;

    const db = DB.loadDB();
    const areaName = wardDisplayName(session.areaId);

    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeAlerts = areaAlerts.filter((a) => a.status === "active");
    const filteredAlerts = selectedCategory === "ALL"
      ? areaAlerts
      : areaAlerts.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    const mine = db.tickets.filter((tk) => tk.residentId === session.id);
    const mySms = db.smsLogs.filter((m) => m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id) && !m.deletedByResident);
    const allQ = Array.isArray(db.questions) ? db.questions : [];
    const myQ = allQ.filter((q) => q.residentId === session.id);
    const wardFaq = allQ.filter((q) => q.areaId === session.areaId && q.isPublicFaq && q.answer);

    // Queue admin-typed dynamic texts for live Kannada/Hindi translation
    if (currentLang !== "en") {
      const toTranslate = [];
      areaAlerts.slice(0, 8).forEach((a) => { toTranslate.push(a.title, a.description); });
      areaSchemes.slice(0, 8).forEach((s) => { toTranslate.push(s.title, s.department, s.details); });
      mine.slice(0, 6).forEach((tk) => { if (tk.resolutionMessage) toTranslate.push(tk.resolutionMessage); });
      mySms.slice(0, 8).forEach((m) => { toTranslate.push(m.message); });
      myQ.slice(0, 6).forEach((q) => { if (q.answer) toTranslate.push(q.answer); });
      wardFaq.slice(0, 8).forEach((f) => { toTranslate.push(f.question, f.answer); });
      queueDynamicTexts(toTranslate);
    }

    checkResidentEtaUpdates(mine);

    document.getElementById("alertCountPill").textContent = `${activeAlerts.length} ${t("liveWord")} / ${areaAlerts.length} ${t("totalWord")}`;

    const featuredBox = document.getElementById("featuredAlertBox");
    if (activeAlerts.length > 0) {
      const top = activeAlerts[0];
      const etaText = top.eta ? ` | ${DB.escapeHTML(t("eta"))} ${DB.escapeHTML(top.eta)}` : "";
      featuredBox.innerHTML = `
        <div class="live-hero-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
            <div class="live-pill"><span class="live-dot"></span>${DB.escapeHTML(t("liveNow"))}</div>
            ${priorityPill(top.priority, top.status)}
          </div>
          <div class="feed-cat-label">${DB.escapeHTML(catLabel(top.category))}</div>
          <div style="font-size:16px; font-weight:800; margin:2px 0;">${DB.escapeHTML(trDyn(top.title))}</div>
          <p class="feed-desc">${DB.escapeHTML(trDyn(top.description))}</p>
          <div class="feed-footer">
            <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.escapeHTML(areaName)}${etaText}</span>
            <span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("verified"))}</span>
          </div>
        </div>
      `;
    } else {
      featuredBox.innerHTML = "";
    }

    const alertCards = filteredAlerts.map((a) => {
      const etaBit = a.eta ? ` | ${DB.escapeHTML(t("eta"))} ${DB.escapeHTML(a.eta)}` : "";
      const affectedList = Array.isArray(a.affectedBy) ? a.affectedBy : [];
      const isAffected = affectedList.includes(session.id);
      const affectedBtn = a.status === "active"
        ? `<button type="button" class="btn btn-sm btn-affected ${isAffected ? "active" : ""} toggle-affected-btn" data-id="${DB.escapeHTML(a.id)}">${DB.escapeHTML(isAffected ? t("affectedMarked") : t("imAffected"))} (${affectedList.length})</button>`
        : `<span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("verified"))}</span>`;
      return `
        <article class="feed-card">
          <div class="feed-card-top">
            <div class="cat-icon-box">${catIcon(a.category)}</div>
            ${priorityPill(a.priority, a.status)}
          </div>
          <div class="feed-cat-label">${DB.escapeHTML(catLabel(a.category))}</div>
          <div class="feed-title">${DB.escapeHTML(trDyn(a.title))}</div>
          <p class="feed-desc">${DB.escapeHTML(trDyn(a.description))}</p>
          <div class="feed-footer">
            <span>${DB.escapeHTML(areaName)}${etaBit} | ${DB.escapeHTML(fmtTime(a.createdAt))}</span>
            ${affectedBtn}
          </div>
        </article>
      `;
    });
    renderPagedDeck("alerts", alertCards, document.getElementById("alertsList"), document.getElementById("alertsPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noAlerts"))} ${DB.escapeHTML(areaName)}.</div>`);

    const schemeCards = areaSchemes.map((s) => {
      const isScheme = s.postType !== "announcement";
      const badgeText = isScheme && s.department ? trDyn(s.department) : t("devUpdate");
      const badgeClass = isScheme ? "pill-medium" : "pill-neutral";
      const leftFooter = isScheme && s.deadline
        ? `<span>${DB.escapeHTML(t("validUntil"))}: <strong>${DB.escapeHTML(s.deadline)}</strong></span>`
        : `<span>${DB.escapeHTML(t("postedAt"))}: ${DB.escapeHTML(fmtTime(s.createdAt))}</span>`;
      return `
        <article class="feed-card">
          <div class="feed-card-top">
            <div class="cat-icon-box">${ICONS.DEFAULT}</div>
            <span class="pill ${badgeClass}">${DB.escapeHTML(badgeText)}</span>
          </div>
          <div class="feed-title">${DB.escapeHTML(trDyn(s.title))}</div>
          <p class="feed-desc">${DB.escapeHTML(trDyn(s.details))}</p>
          <div class="feed-footer">${leftFooter}<span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("official"))}</span></div>
        </article>
      `;
    });
    renderPagedDeck("schemes", schemeCards, document.getElementById("schemesList"), document.getElementById("schemesPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noSchemes"))}</div>`);

    renderSameDayComplaintGate();

    const wardTodayTickets = db.tickets.filter(
      (tk) => tk.areaId === session.areaId && DB.isSameLocalDate(tk.createdAt, new Date())
    );
    const wardTodayPill = document.getElementById("wardTodayCountPill");
    if (wardTodayPill) wardTodayPill.textContent = `${wardTodayTickets.length} ${t("todayWord")}`;

    const wardTodayCards = wardTodayTickets.map((tk) => {
      const cls = tk.status === "Resolved" ? "pill-resolved" : tk.status === "In Progress" ? "pill-high" : "pill-medium";
      const raisedList = Array.isArray(tk.affectedBy) ? tk.affectedBy : [];
      const totalCount = 1 + raisedList.length;
      const isMine = tk.residentId === session.id;
      const hasRaised = raisedList.includes(session.id);
      const countText = totalCount === 1 ? t("oneResidentFacing") : `${totalCount} ${t("facingThisCount")}`;
      const actionHtml = tk.status === "Resolved"
        ? `<span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("resolved"))}</span>`
        : isMine
        ? `<span class="pill pill-neutral">${DB.escapeHTML(t("youReportedToday"))}</span>`
        : `<button type="button" class="btn btn-sm btn-raise-hand ${hasRaised ? "raised" : ""} toggle-ticket-hand-btn" data-id="${DB.escapeHTML(tk.id)}">${DB.escapeHTML(hasRaised ? "✋ " + t("handRaisedBtn") : "✋ " + t("raiseHandBtn"))}</button>`;

      return `
        <article class="feed-card">
          <div class="feed-card-top">
            <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(tk.trackingCode || tk.id)} · ${DB.escapeHTML(catLabel(tk.category))}</span>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <span class="pill pill-high">${DB.escapeHTML(countText)}</span>
              <span class="pill ${cls}">${DB.escapeHTML(statusLabel(tk.status))}</span>
            </div>
          </div>
          <div class="feed-title">${DB.escapeHTML(tk.title || tk.category)}</div>
          <p class="feed-desc">${DB.escapeHTML(tk.description)}</p>
          ${tk.photoDataUrl ? `<img src="${DB.sanitizeImageUrl(tk.photoDataUrl)}" alt="Reported photo" class="ticket-photo" />` : ""}
          <div class="feed-footer">
            <span>${DB.escapeHTML(t("reportedByWord"))}: <strong>${DB.escapeHTML(tk.residentName || "Resident")}</strong> · ${DB.escapeHTML(fmtTime(tk.createdAt))}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    });
    renderPagedDeck("wardToday", wardTodayCards, document.getElementById("wardTodayTicketsList"), document.getElementById("wardTodayPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noWardTodayComplaints"))}</div>`);

    const ticketCards = mine.map((tk) => {
      const cls = tk.status === "Resolved" ? "pill-resolved" : tk.status === "In Progress" ? "pill-high" : "pill-medium";
      const hasAfter = Boolean(tk.resolvedPhotoDataUrl);
      const deadlineInfo = DB.getTicketDeadlineInfo(tk);
      const raisedCount = Array.isArray(tk.affectedBy) ? tk.affectedBy.length : 0;
      const etaBannerHtml = deadlineInfo
        ? `
          <div class="eta-banner ${deadlineInfo.isNearDeadline ? "near-deadline" : ""}">
            <div class="eta-banner-top">
              <span class="eta-banner-label">${DB.escapeHTML(t("etaTargetWindow"))}</span>
              <span class="eta-banner-countdown">${DB.escapeHTML(formatCountdownText(deadlineInfo))}</span>
            </div>
            <div class="eta-banner-msg">${DB.escapeHTML(trDyn(tk.resolutionMessage))}</div>
          </div>
        `
        : "";
      return `
        <article class="feed-card">
          <div class="feed-card-top">
            <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(tk.trackingCode || tk.id)}</span>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              ${raisedCount > 0 ? `<span class="pill pill-high">✋ +${raisedCount} ${DB.escapeHTML(t("othersAlsoFacing"))}</span>` : ""}
              <span class="pill ${cls}">${DB.escapeHTML(statusLabel(tk.status))}</span>
            </div>
          </div>
          <div class="feed-title">${DB.escapeHTML(tk.title || tk.category)}</div>
          <p class="feed-desc">${DB.escapeHTML(tk.description)}</p>
          ${etaBannerHtml}
          <div class="photo-compare ${hasAfter ? "has-after" : ""}">
            <div class="photo-block">
              <div class="photo-label"><span>${DB.escapeHTML(t("beforeLabel"))}</span></div>
              <img src="${DB.sanitizeImageUrl(tk.photoDataUrl)}" alt="Before reported photo" class="ticket-photo" />
            </div>
            ${hasAfter ? `<div class="photo-block resolved-proof"><div class="photo-label"><span>${DB.escapeHTML(t("afterLabel"))}</span></div><img src="${DB.sanitizeImageUrl(tk.resolvedPhotoDataUrl)}" alt="After resolved photo" class="ticket-photo" /></div>` : ""}
          </div>
          ${tk.videoDataUrl ? `<video class="ticket-video" controls playsinline preload="metadata" src="${DB.sanitizeVideoUrl(tk.videoDataUrl)}"></video>` : ""}
          <div class="feed-footer">
            <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.safeCoord(tk.lat)}, ${DB.safeCoord(tk.lng)} | ${DB.escapeHTML(fmtTime(tk.createdAt))}</span>
            <button type="button" class="btn btn-danger-outline btn-sm delete-my-ticket-btn" data-id="${DB.escapeHTML(tk.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
          </div>
        </article>
      `;
    });
    renderPagedDeck("tickets", ticketCards, document.getElementById("myTicketsList"), document.getElementById("ticketsPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noComplaints"))}</div>`);

    const unread = mySms.filter((m) => !m.read).length;
    ["deskSmsBadge", "mobSmsBadge"].forEach((id) => {
      const el = document.getElementById(id);
      if (unread > 0) { el.textContent = String(unread); el.classList.remove("hidden"); }
      else el.classList.add("hidden");
    });

    if (lastSmsCount > 0 && mySms.length > lastSmsCount) DB.showToast(t("smsToast"), "success");
    lastSmsCount = mySms.length;

    const smsCards = mySms.map((m) => `
      <article class="feed-card ${m.read ? "" : "unread-card"}">
        <div class="feed-card-top">
          <span style="font-size:12px; font-weight:700;">SMS - ${DB.escapeHTML(m.recipientPhone)}</span>
          <span class="pill ${m.read ? "pill-resolved" : "pill-high"}">${m.read ? DB.escapeHTML(t("smsRead")) : DB.escapeHTML(t("smsNew"))}</span>
        </div>
        <p class="feed-desc" style="color:var(--ink);">${DB.escapeHTML(trDyn(m.message))}</p>
        <div class="feed-footer">
          <span>${DB.escapeHTML(fmtTime(m.sentAt))}</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="verified-tag">${ICONS.CHECK} ${DB.escapeHTML(t("delivered"))}</span>
            <button type="button" class="btn btn-danger-outline btn-sm delete-my-sms-btn" data-id="${DB.escapeHTML(m.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
          </div>
        </div>
      </article>
    `);
    renderPagedDeck("sms", smsCards, document.getElementById("smsList"), document.getElementById("smsPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noSms"))}</div>`);

    const myQCards = myQ.map((q) => `
      <article class="feed-card">
        <div class="feed-card-top">
          <span style="font-size:11.5px; color:var(--muted); font-weight:600;">${DB.escapeHTML(t("queryTag"))}</span>
          <span class="pill ${q.status === "Answered" ? "pill-resolved" : "pill-high"}">${DB.escapeHTML(q.status === "Answered" ? t("answeredWord") : t("pendingWord"))}</span>
        </div>
        <div class="feed-title">${DB.escapeHTML(q.question)}</div>
        ${q.answer
          ? `<div class="qa-answer-box"><div class="qa-answer-label">${DB.escapeHTML(t("adminReply"))}</div>${DB.escapeHTML(trDyn(q.answer))}</div>`
          : `<p class="feed-desc">${DB.escapeHTML(t("waitingReply"))}</p>`}
        <div class="feed-footer">
          <span>${DB.escapeHTML(t("askedAt"))}: ${DB.escapeHTML(fmtTime(q.createdAt))}</span>
          <button type="button" class="btn btn-danger-outline btn-sm delete-my-qa-btn" data-id="${DB.escapeHTML(q.id)}">${ICONS.TRASH} ${DB.escapeHTML(t("deleteBtn"))}</button>
        </div>
      </article>
    `);
    renderPagedDeck("myQ", myQCards, document.getElementById("myQuestionsList"), document.getElementById("myQuestionsPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noMyQuestions"))}</div>`);

    const faqCards = wardFaq.map((q) => `
      <article class="feed-card">
        <div class="feed-card-top">
          <span class="pill pill-resolved">${DB.escapeHTML(t("wardFaqTag"))}</span>
          <span style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(fmtTime(q.answeredAt || q.createdAt))}</span>
        </div>
        <div class="feed-title">${DB.escapeHTML(trDyn(q.question))}</div>
        <div class="qa-answer-box">
          <div class="qa-answer-label">${DB.escapeHTML(t("officialAnswer"))}</div>
          ${DB.escapeHTML(trDyn(q.answer))}
        </div>
      </article>
    `);
    renderPagedDeck("faq", faqCards, document.getElementById("wardFaqList"), document.getElementById("wardFaqPager"),
      `<div class="empty-state">${DB.escapeHTML(t("noPublicFaq"))}</div>`);
  }

  const loginSuccess = document.getElementById("residentLoginSuccess");
  const resetForm = document.getElementById("residentResetForm");
  const openResetPassBtn = document.getElementById("openResetPassBtn");
  const backToSignInBtn = document.getElementById("backToSignInBtn");
  const resetIdentifierInput = document.getElementById("resetIdentifier");
  const resetNewPassInput = document.getElementById("resetNewPassword");
  const resetConfirmPassInput = document.getElementById("resetConfirmPassword");
  const authSignInHeading = document.getElementById("authSignInHeading");
  const authSignInSub = document.getElementById("authSignInSub");

  function setSignInMode(mode) {
    const isReset = mode === "reset";
    loginError.classList.remove("show");
    if (loginSuccess) loginSuccess.classList.remove("show");
    if (loginForm) loginForm.classList.toggle("hidden", isReset);
    if (resetForm) resetForm.classList.toggle("hidden", !isReset);
    if (authSignInHeading) {
      authSignInHeading.dataset.i18n = isReset ? "resetTitle" : "loginTitle";
      authSignInHeading.textContent = t(isReset ? "resetTitle" : "loginTitle");
    }
    if (authSignInSub) {
      authSignInSub.dataset.i18n = isReset ? "resetSub" : "loginSub";
      authSignInSub.textContent = t(isReset ? "resetSub" : "loginSub");
    }
  }

  if (openResetPassBtn) {
    openResetPassBtn.addEventListener("click", () => {
      if (resetIdentifierInput && identifierInput.value.trim()) {
        resetIdentifierInput.value = identifierInput.value.trim();
      }
      if (resetNewPassInput) resetNewPassInput.value = "";
      if (resetConfirmPassInput) resetConfirmPassInput.value = "";
      setSignInMode("reset");
      if (resetIdentifierInput && resetIdentifierInput.value.trim() && resetNewPassInput) {
        resetNewPassInput.focus();
      } else if (resetIdentifierInput) {
        resetIdentifierInput.focus();
      }
    });
  }

  if (backToSignInBtn) {
    backToSignInBtn.addEventListener("click", () => {
      setSignInMode("login");
    });
  }

  document.querySelectorAll('[data-auth-tab="signin"]').forEach((btn) => {
    btn.addEventListener("click", () => setSignInMode("login"));
  });

  if (resetForm) {
    resetForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      loginError.classList.remove("show");
      if (loginSuccess) loginSuccess.classList.remove("show");

      const idVal = resetIdentifierInput ? resetIdentifierInput.value.trim() : "";
      const newPass = resetNewPassInput ? resetNewPassInput.value : "";
      const confirmPass = resetConfirmPassInput ? resetConfirmPassInput.value : "";

      if (!idVal) {
        loginError.textContent = t("resetErrEmpty");
        loginError.classList.add("show");
        return;
      }
      if (newPass.length < 6) {
        loginError.textContent = t("resetErrShort");
        loginError.classList.add("show");
        return;
      }
      if (newPass !== confirmPass) {
        loginError.textContent = t("signupErrPassMismatch");
        loginError.classList.add("show");
        return;
      }

      const submitBtn = document.getElementById("resetPasswordSubmitBtn");
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await DB.resetResidentPassword(idVal, newPass);
        if (!res.ok) {
          loginError.textContent =
            res.code === "not_found" ? t("resetErrNotFound") :
            res.code === "password" ? t("resetErrShort") :
            res.code === "empty" ? t("resetErrEmpty") : res.error;
          loginError.classList.add("show");
          return;
        }
        resetForm.reset();
        setSignInMode("login");
        identifierInput.value = idVal;
        passwordInput.value = "";
        if (loginSuccess) {
          loginSuccess.textContent = t("resetSuccess");
          loginSuccess.classList.add("show");
        }
        DB.showToast(t("resetSuccess"), "success");
        passwordInput.focus();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.classList.remove("show");
    if (loginSuccess) loginSuccess.classList.remove("show");
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    try {
      await DB.syncResidentsFromCloud();
      const res = DB.loginResident(identifierInput.value, passwordInput.value);
      if (!res.ok) {
        loginError.textContent = res.code === "empty" ? t("loginErrEmpty") : t("loginErrInvalid");
        loginError.classList.add("show");
        return;
      }
      session = res.session;
      loginForm.reset();
      showApp();
      DB.syncFromCloud(true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      signupError.classList.remove("show");
      const pass = document.getElementById("signupPassword").value;
      const confirmPass = document.getElementById("signupConfirmPassword").value;
      if (pass !== confirmPass) {
        signupError.textContent = t("signupErrPassMismatch");
        signupError.classList.add("show");
        return;
      }

      const submitBtn = document.getElementById("signupSubmitBtn");
      submitBtn.disabled = true;
      try {
        const res = await DB.registerResident({
          name: document.getElementById("signupName").value,
          email: document.getElementById("signupEmail").value,
          phone: document.getElementById("signupPhone").value,
          password: pass,
          areaId: document.getElementById("signupWard").value,
          wardCode: document.getElementById("signupWardCode").value,
          address: document.getElementById("signupAddress").value,
          gpsVerified: signupGpsVerified
        });
        if (!res.ok) {
          signupError.textContent = res.error;
          signupError.classList.add("show");
          return;
        }
        session = res.session;
        signupForm.reset();
        signupGpsVerified = false;
        if (signupGpsStatus) signupGpsStatus.textContent = "";
        showApp();
        DB.showToast(`Welcome to CityPlus, ${session.name}!`, "success");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  function switchView(viewId) {
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
    document.querySelectorAll(".dnav-btn, .mnav-btn").forEach((b) => b.classList.remove("active"));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");
    document.querySelectorAll(`[data-view="${viewId}"]`).forEach((b) => b.classList.add("active"));

    if (viewId === "smsView" && session) {
      DB.markSmsAsRead(session.areaId, session.id);
      renderAll(true);
    }
    if (viewId === "reportView" && session) {
      DB.syncFromCloud(true);
      renderSameDayComplaintGate();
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
    deckPages.alerts = 0;
    renderCategories();
    renderAll(true);
  });

  document.getElementById("myTicketsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-my-ticket-btn");
    if (!btn || !session) return;
    if (!confirm("Delete this complaint permanently?")) return;
    try { DB.deleteTicketAsResident(btn.dataset.id); DB.showToast("Complaint deleted.", "info"); renderAll(true); }
    catch (err) { DB.showToast(err.message, "error"); }
  });

  document.getElementById("smsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-my-sms-btn");
    if (!btn || !session) return;
    try { DB.deleteSmsAsResident(btn.dataset.id); DB.showToast("SMS removed from your notifications.", "info"); renderAll(true); }
    catch (err) { DB.showToast(err.message, "error"); }
  });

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
      out.innerHTML = `<div class="msg-box msg-error show" style="margin:0;">${DB.escapeHTML(t("trackNotFound"))} ${DB.escapeHTML(code)}.</div>`;
    } else {
      const info = DB.getTicketDeadlineInfo(found);
      const etaExtra = info ? ` | ${DB.escapeHTML(t("etaTargetWindow"))}: <strong>${DB.escapeHTML(formatCountdownText(info))}</strong>` : "";
      out.innerHTML = `<div class="msg-box msg-success show" style="margin:0;"><strong>${DB.escapeHTML(found.trackingCode)}</strong> - ${DB.escapeHTML(found.title)} | ${DB.escapeHTML(t("statusWord"))}: <strong>${DB.escapeHTML(statusLabel(found.status))}</strong>${etaExtra}</div>`;
    }
  });

  startCameraBtn.addEventListener("click", async () => {
    ticketMsg.classList.remove("show");
    stopLiveRecording(true);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showTicketError("Live camera requires HTTPS (Vercel) or localhost.");
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      cameraPreview.srcObject = mediaStream;
      cameraPreview.classList.remove("hidden");
      capturedPhotoImg.classList.add("hidden");
      startCameraBtn.classList.add("hidden");
      capturePhotoBtn.classList.remove("hidden");
      retakePhotoBtn.classList.add("hidden");
    } catch (err) {
      showTicketError("Camera permission denied. Please allow camera access.");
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
      ctx.fillText(`CityPlus Live Proof | GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, 12, h - barH + 20);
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
          showTicketError("Live GPS location is required to submit a complaint photo.");
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = t("captureGpsBtn");
      showTicketError("Geolocation is not supported in this browser.");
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

  recordVideoBtn.addEventListener("click", () => recordLiveVideo());
  removeVideoBtn.addEventListener("click", () => resetVideo());

  document.getElementById("ticketForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ticketMsg.classList.remove("show");
    if (!capturedPhotoData || !capturedCoords) {
      showTicketError("Please capture a live camera photo with GPS first.");
      return;
    }
    try {
      const ticket = DB.submitTicket({
        title: document.getElementById("ticketTitle").value,
        category: document.getElementById("ticketCategory").value,
        description: document.getElementById("ticketDescription").value,
        exactLocation: document.getElementById("ticketLocation").value,
        photoDataUrl: capturedPhotoData,
        videoDataUrl: capturedVideoData || "",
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
      resetVideo();
      setReportStep(1);

      ticketMsg.className = "msg-box msg-success show";
      ticketMsg.textContent = `Complaint submitted. Tracking ID: ${ticket.trackingCode}`;
      DB.showToast(`Submitted. Tracking ID: ${ticket.trackingCode}`, "success");
      renderAll(true);
    } catch (err) {
      showTicketError(err.message);
    }
  });

  window.addEventListener("storage", (e) => { if (e.key === DB.DB_KEY || e.key === DB.USERS_KEY) renderAll(true); });
  window.addEventListener("db:updated", () => renderAll(true));
  setInterval(() => renderAll(false), 2500);
  window.addEventListener("resize", () => { if (session) renderAll(true); });

  document.getElementById("alertsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-affected-btn");
    if (!btn || !session) return;
    try {
      const res = DB.toggleAlertAffected(btn.dataset.id);
      DB.showToast(res.marked ? "Marked as affected on this alert." : "Removed affected mark.", "info");
      renderAll(true);
    } catch (err) { DB.showToast(err.message, "error"); }
  });

  document.addEventListener("click", (e) => {
    const handBtn = e.target.closest(".toggle-ticket-hand-btn");
    if (handBtn && session) {
      try {
        const res = DB.toggleTicketAffected(handBtn.dataset.id);
        DB.showToast(res.marked ? t("handRaisedToast") : t("handLoweredToast"), res.marked ? "success" : "info");
        renderAll(true);
      } catch (err) {
        DB.showToast(err.message, "error");
      }
      return;
    }
    if (e.target.closest(".go-my-complaints-btn")) {
      switchView("complaintsView");
    }
  });

  // Quick AI answer
  function showAiAnswer(answerText) {
    aiAnswerBox.textContent = "";
    const label = document.createElement("div");
    label.className = "qa-answer-label";
    label.textContent = t("aiAnswerLabel");
    const body = document.createElement("div");
    body.className = "ai-answer-text";
    body.textContent = answerText;
    aiAnswerBox.append(label, body);
    aiAnswerBox.classList.remove("hidden");
  }

  async function requestQuickAiAnswer(questionText) {
    const qaMsg = document.getElementById("qaMsg");
    const question = String(questionText || "").trim();
    qaMsg.classList.remove("show");
    if (!question) {
      qaMsg.className = "msg-box msg-error show";
      qaMsg.textContent = t("aiEmpty");
      return;
    }

    askAiBtn.disabled = true;
    askAiBtn.textContent = t("aiThinking");
    try {
      const db = DB.loadDB();
      const activeAlerts = session
        ? db.alerts.filter((a) => a.areaId === session.areaId && a.status === "active").slice(0, 6)
            .map((a) => ({ category: a.category, title: a.title, description: a.description, eta: a.eta || "" }))
        : [];
      const wardFaqs = session && Array.isArray(db.questions)
        ? db.questions.filter((q) => q.areaId === session.areaId && q.isPublicFaq && q.answer).slice(0, 4)
            .map((q) => ({ question: q.question, answer: q.answer }))
        : [];

      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          lang: currentLang,
          wardName: session ? DB.getAreaName(session.areaId) : "",
          activeAlerts,
          wardFaqs
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.answer) {
        const errMsg = (data && data.error) ? String(data.error) : "";
        throw new Error(errMsg || t("aiError"));
      }
      showAiAnswer(String(data.answer));
    } catch (err) {
      aiAnswerBox.classList.add("hidden");
      qaMsg.className = "msg-box msg-error show";
      qaMsg.textContent = (err && err.message && err.message !== "Failed to fetch") ? err.message : t("aiError");
    } finally {
      askAiBtn.disabled = false;
      askAiBtn.textContent = t("askAiBtn");
    }
  }

  askAiBtn.addEventListener("click", () => requestQuickAiAnswer(document.getElementById("qaQuestionInput").value));

  const qaSubmittedModal = document.getElementById("qaSubmittedModal");
  const qaPopupAiBtn = document.getElementById("qaPopupAiBtn");
  const qaPopupCloseBtn = document.getElementById("qaPopupCloseBtn");
  const qaPopupXBtn = document.getElementById("qaPopupXBtn");
  let lastSubmittedQuery = "";

  function openQaModal() { if (qaSubmittedModal) qaSubmittedModal.classList.remove("hidden"); }
  function closeQaModal() { if (qaSubmittedModal) qaSubmittedModal.classList.add("hidden"); }

  if (qaPopupCloseBtn) qaPopupCloseBtn.addEventListener("click", closeQaModal);
  if (qaPopupXBtn) qaPopupXBtn.addEventListener("click", closeQaModal);
  if (qaSubmittedModal) qaSubmittedModal.addEventListener("click", (e) => { if (e.target === qaSubmittedModal) closeQaModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && qaSubmittedModal && !qaSubmittedModal.classList.contains("hidden")) closeQaModal();
  });
  if (qaPopupAiBtn) {
    qaPopupAiBtn.addEventListener("click", () => {
      closeQaModal();
      const inputEl = document.getElementById("qaQuestionInput");
      if (inputEl && lastSubmittedQuery && !inputEl.value.trim()) inputEl.value = lastSubmittedQuery;
      requestQuickAiAnswer(lastSubmittedQuery || (inputEl ? inputEl.value : ""));
    });
  }

  const askForm = document.getElementById("askQuestionForm");
  if (askForm) {
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const qaMsg = document.getElementById("qaMsg");
      qaMsg.classList.remove("show");
      const queryText = document.getElementById("qaQuestionInput").value.trim();
      try {
        DB.submitQuestion({ question: queryText });
        lastSubmittedQuery = queryText;
        askForm.reset();
        qaMsg.className = "msg-box msg-success show";
        qaMsg.textContent = t("qaSentSuccess");
        DB.showToast(t("qaPopupTitle"), "success");
        renderAll(true);
        openQaModal();
      } catch (err) {
        qaMsg.className = "msg-box msg-error show";
        qaMsg.textContent = err.message;
      }
    });
  }

  const myQContainer = document.getElementById("myQuestionsList");
  if (myQContainer) {
    myQContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".delete-my-qa-btn");
      if (!btn || !session) return;
      try { DB.deleteQuestion(btn.dataset.id); DB.showToast("Question deleted.", "info"); renderAll(true); }
      catch (err) { DB.showToast(err.message, "error"); }
    });
  }

  // Draggable Floating Query Button + Direct Query Chat
  const floatingFab = document.getElementById("floatingQueryFab");
  const queryChatBackdrop = document.getElementById("queryChatBackdrop");
  const queryChatPanel = document.getElementById("queryChatPanel");
  const queryChatSub = document.getElementById("queryChatSub");
  const queryChatMessages = document.getElementById("queryChatMessages");
  const queryChatForm = document.getElementById("queryChatForm");
  const queryChatInput = document.getElementById("queryChatInput");
  const queryChatSendBtn = document.getElementById("queryChatSendBtn");
  const closeQueryChatBtn = document.getElementById("closeQueryChatBtn");
  let chatInitialized = false;

  function clampFabPosition(x, y) {
    if (!floatingFab) return { x: 16, y: 16 };
    const rect = floatingFab.getBoundingClientRect();
    const w = rect.width || 96;
    const h = rect.height || 46;
    const margin = 8;
    return {
      x: Math.min(Math.max(margin, x), Math.max(margin, window.innerWidth - w - margin)),
      y: Math.min(Math.max(margin, y), Math.max(margin, window.innerHeight - h - margin))
    };
  }

  function applyFabPosition(x, y) {
    if (!floatingFab) return { x: 16, y: 16 };
    const clamped = clampFabPosition(x, y);
    floatingFab.style.left = clamped.x + "px";
    floatingFab.style.top = clamped.y + "px";
    floatingFab.style.right = "auto";
    floatingFab.style.bottom = "auto";
    return clamped;
  }

  function restoreFabPosition() {
    if (!floatingFab) return;
    try {
      const saved = JSON.parse(localStorage.getItem(FAB_POS_KEY) || "null");
      if (saved && typeof saved.x === "number" && typeof saved.y === "number") applyFabPosition(saved.x, saved.y);
    } catch (e) {}
  }

  function appendChatBubble(role, text, extraClass, queryForAdmin) {
    if (!queryChatMessages) return null;
    const div = document.createElement("div");
    div.className = "chat-bubble " + role + (extraClass ? " " + extraClass : "");
    const body = document.createElement("div");
    body.textContent = text;
    div.appendChild(body);

    if (queryForAdmin) {
      const actions = document.createElement("div");
      actions.className = "chat-bubble-actions";
      const sendAdminBtn = document.createElement("button");
      sendAdminBtn.type = "button";
      sendAdminBtn.className = "btn btn-outline btn-sm";
      sendAdminBtn.textContent = t("chatSendToAdmin");
      sendAdminBtn.addEventListener("click", () => {
        try {
          DB.submitQuestion({ question: queryForAdmin });
          sendAdminBtn.disabled = true;
          sendAdminBtn.textContent = t("chatSentToAdmin");
          appendChatBubble("bot", t("chatAdminQueued"), "notice");
          DB.showToast(t("qaPopupTitle"), "success");
          renderAll(true);
        } catch (err) { appendChatBubble("bot", err.message, "error"); }
      });
      actions.appendChild(sendAdminBtn);
      div.appendChild(actions);
    }
    queryChatMessages.appendChild(div);
    queryChatMessages.scrollTop = queryChatMessages.scrollHeight;
    return div;
  }

  function openQueryChat() {
    if (!queryChatPanel || !session) return;
    const area = DB.getArea(session.areaId);
    if (queryChatSub) queryChatSub.textContent = area ? wardFullDisplay(area) : t("chatSub");
    if (!chatInitialized && queryChatMessages) {
      queryChatMessages.textContent = "";
      appendChatBubble("bot", t("chatWelcome"));
      chatInitialized = true;
    }
    if (queryChatBackdrop) queryChatBackdrop.classList.remove("hidden");
    queryChatPanel.classList.remove("hidden");
    if (queryChatInput) setTimeout(() => queryChatInput.focus(), 60);
  }

  function closeQueryChat() {
    if (queryChatBackdrop) queryChatBackdrop.classList.add("hidden");
    if (queryChatPanel) queryChatPanel.classList.add("hidden");
  }

  if (floatingFab) {
    let isPointerDown = false, didDrag = false, startX = 0, startY = 0, origLeft = 0, origTop = 0, activePointerId = null;
    floatingFab.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      isPointerDown = true; didDrag = false; activePointerId = e.pointerId;
      const rect = floatingFab.getBoundingClientRect();
      startX = e.clientX; startY = e.clientY; origLeft = rect.left; origTop = rect.top;
      if (floatingFab.setPointerCapture) { try { floatingFab.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    floatingFab.addEventListener("pointermove", (e) => {
      if (!isPointerDown || e.pointerId !== activePointerId) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!didDrag && Math.hypot(dx, dy) > 6) { didDrag = true; floatingFab.classList.add("dragging"); }
      if (didDrag) applyFabPosition(origLeft + dx, origTop + dy);
    });
    const finishDrag = (e) => {
      if (!isPointerDown || e.pointerId !== activePointerId) return;
      isPointerDown = false; activePointerId = null;
      floatingFab.classList.remove("dragging");
      if (didDrag) {
        const rect = floatingFab.getBoundingClientRect();
        const saved = applyFabPosition(rect.left, rect.top);
        try { localStorage.setItem(FAB_POS_KEY, JSON.stringify(saved)); } catch (err) {}
      } else {
        if (queryChatPanel && !queryChatPanel.classList.contains("hidden")) closeQueryChat();
        else openQueryChat();
      }
    };
    floatingFab.addEventListener("pointerup", finishDrag);
    floatingFab.addEventListener("pointercancel", finishDrag);
    window.addEventListener("resize", () => {
      if (floatingFab.style.left && floatingFab.style.top) applyFabPosition(parseFloat(floatingFab.style.left), parseFloat(floatingFab.style.top));
    });
  }

  if (closeQueryChatBtn) closeQueryChatBtn.addEventListener("click", closeQueryChat);
  if (queryChatBackdrop) queryChatBackdrop.addEventListener("click", closeQueryChat);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && queryChatPanel && !queryChatPanel.classList.contains("hidden")) closeQueryChat();
  });

  if (queryChatForm) {
    queryChatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!session) return;
      const question = queryChatInput.value.trim();
      if (!question) return;

      queryChatInput.value = "";
      appendChatBubble("user", question);
      const thinkingBubble = appendChatBubble("bot", t("aiThinking"));
      queryChatInput.disabled = true;
      queryChatSendBtn.disabled = true;

      try {
        const db = DB.loadDB();
        const activeAlerts = db.alerts.filter((a) => a.areaId === session.areaId && a.status === "active").slice(0, 6)
          .map((a) => ({ category: a.category, title: a.title, description: a.description, eta: a.eta || "" }));
        const wardFaqs = Array.isArray(db.questions)
          ? db.questions.filter((q) => q.areaId === session.areaId && q.isPublicFaq && q.answer).slice(0, 4)
              .map((q) => ({ question: q.question, answer: q.answer }))
          : [];

        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question, lang: currentLang, wardName: DB.getAreaName(session.areaId), activeAlerts, wardFaqs
          })
        });
        const data = await res.json().catch(() => ({}));
        if (thinkingBubble) thinkingBubble.remove();

        if (!res.ok || !data.answer) {
          const errMsg = (data && data.error) ? String(data.error) : t("aiError");
          appendChatBubble("bot", errMsg, "error", question);
        } else {
          appendChatBubble("bot", String(data.answer), "", question);
        }
      } catch (err) {
        if (thinkingBubble) thinkingBubble.remove();
        appendChatBubble("bot", t("aiError"), "error", question);
      } finally {
        queryChatInput.disabled = false;
        queryChatSendBtn.disabled = false;
        queryChatInput.focus();
      }
    });
  }

  const logoutBtnForChat = document.getElementById("residentLogoutBtn");
  if (logoutBtnForChat) {
    logoutBtnForChat.addEventListener("click", () => {
      closeQueryChat();
      chatInitialized = false;
      if (queryChatMessages) queryChatMessages.textContent = "";
    });
  }

  if (session) showApp();
  else showAuth();
})();
