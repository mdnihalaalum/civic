/* TumkurNow - Resident Portal Controller (EN / KN / HI Full Localization + Locked Ward + Compressed Video + AI Q&A) */
(function () {
  "use strict";

  const LANG_KEY = "tumkurnow_lang_v4";

  const TRANSLATIONS = {
    en: {
      brandSub: "Smart Tumakuru ward alerts",
      loginTitle: "Resident Sign In",
      loginSub: "Sign in with your registered 10-digit mobile number or Gmail address and your Ward Password.",
      loginLabel: "Mobile Number or Gmail Address",
      loginPlaceholder: "Enter 10-digit phone or Gmail",
      loginPassLabel: "Ward Password",
      loginPassPlaceholder: "Enter ward password (e.g., ward1)",
      loginBtn: "Continue to Ward Board",
      navHome: "Home",
      navReport: "Report",
      navComplaints: "My Complaints",
      navUpdates: "Updates & Schemes",
      navSms: "Notifications",
      logout: "Logout",
      wardLabel: "ASSIGNED WARD",
      wardLockedNote: "Locked to your registered number",
      networkKicker: "Tumakuru Live Civic Alert Network",
      heroTitle: "Every alert in your ward, the moment it matters.",
      heroSub: "Water, power, transport, road, sanitation, weather and emergency notices from verified local authorities.",
      coverageKicker: "Coverage - Filter by Category",
      alertBoardKicker: "Alert Board",
      latestAnnouncements: "Latest announcements",
      complaintsKicker: "Resident Complaints",
      fileComplaintTitle: "File a complaint",
      fileComplaintSub: "Report a local problem with a live geo-tagged camera photo (and optional 6s compressed video) and track its resolution.",
      theProblem: "The Problem",
      complaintTitleLabel: "Complaint Title",
      complaintTitlePlaceholder: "e.g., Large pothole on main road",
      complaintCatLabel: "Complaint Category",
      complaintDescLabel: "Complaint Description",
      complaintDescPlaceholder: "Describe the issue, since when it started, and nearby landmarks...",
      whereItIs: "Where It Is",
      exactLocLabel: "Exact Problem Location (Optional)",
      exactLocPlaceholder: "e.g., Near main market circle",
      livePhotoLabel: "Live Photo Evidence - Required (Gallery Disabled)",
      cameraHint: "Capture a live photo on-site. Local file and gallery uploads are disabled for verification.",
      takeLivePhoto: "Take Live Photo",
      captureGpsBtn: "Capture with Live GPS",
      retakePhoto: "Retake Photo",
      liveVideoLabel: "Compressed Live Video - Optional (Max 6s, 480p)",
      videoHint: "Record a short 6-second compressed video clip on-site to show active leaks, outages, or road blocks.",
      recordVideoBtn: "Record 6s Video",
      stopVideoBtn: "Stop Recording",
      clearVideoBtn: "Remove Video",
      videoLabel: "Live Video Proof",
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
      etaLabel: "ETA",
      liveCountWord: "Live",
      totalCountWord: "Total",
      validUntil: "Valid until",
      postedOn: "Posted",
      devUpdate: "Development / Update",
      readLabel: "Read",
      newLabel: "New",
      neededBy: "Needed by",
      askedOn: "Asked",
      adminReply: "Official Admin Reply",
      aiQuickReply: "AI Quick Assistant",
      waitingAdmin: "Waiting for Ward Admin response...",
      wardFaqBadge: "Ward FAQ",
      officialAnswer: "Official Answer",
      sharedByAdmin: "Shared by Admin",
      directCallBadge: "24x7 Direct Call",
      helpBescom: "BESCOM Power",
      helpWater: "Water Supply",
      helpPolice: "Police / SOS",
      helpAmbulance: "Ambulance",
      helpFire: "Fire Service",
      noAlerts: "No alerts matching this filter in",
      noSchemes: "No area schemes or updates published yet.",
      noComplaints: "No complaints yet. Open Report to file a problem with a live photo.",
      noSms: "No SMS notifications yet.",
      cat_ALL: "All categories",
      "cat_Water Supply": "Water Supply",
      cat_Electricity: "Electricity",
      cat_Transportation: "Transportation",
      "cat_Road Closure": "Road Closure",
      "cat_Garbage Collection": "Garbage Collection",
      cat_Weather: "Weather",
      cat_Emergency: "Emergency",
      "cat_General Announcement": "General Announcement",
      prio_CRITICAL: "CRITICAL",
      prio_HIGH: "HIGH",
      prio_MEDIUM: "MEDIUM",
      prio_LOW: "LOW",
      status_Submitted: "Submitted",
      "status_Under Review": "Under Review",
      "status_In Progress": "In Progress",
      status_Resolved: "Resolved",
      status_Pending: "Pending",
      status_Answered: "Answered",
      area_mandipete: "Mandipete",
      area_sit_extension: "SIT Extension",
      area_batawadi: "Batawadi",
      area_kyathsandra: "Kyathsandra",
      area_ss_puram: "S.S. Puram",
      wardNum_mandipete: "Ward 1",
      wardNum_sit_extension: "Ward 2",
      wardNum_batawadi: "Ward 3",
      wardNum_kyathsandra: "Ward 4",
      wardNum_ss_puram: "Ward 5",
      navDesk: "Ask Desk",
      mobDesk: "Ask Desk",
      deskKicker: "24-Hour Advance Ward Helpdesk",
      deskTitle: "Ask the Ward Desk",
      deskSub: "Ask route, bus timing, or local service questions at least 24 hours before you need the information. Get an instant AI helper answer plus official Ward Admin reply.",
      helplinesTitle: "1-Tap Ward Helplines",
      askFormTitle: "Submit a Question (24-Hr Rule + Instant AI Reply)",
      qaQuestionLabel: "Your Question",
      qaQuestionPlaceholder: "e.g., Which bus goes from Mandipete to Tumakuru KSRTC Bus Stand at 8 AM?",
      qaNeededLabel: "When do you need this info? (Must be at least 24 hours from now)",
      qaSubmitBtn: "Send Question & Get AI Answer",
      myQuestionsTitle: "My Questions",
      publicFaqTitle: "Ward Public FAQ",
      imAffected: "I'm Affected",
      affectedMarked: "Marked Affected",
      noMyQuestions: "You have not asked any questions yet.",
      noPublicFaq: "No public FAQs shared for this ward yet."
    },
    kn: {
      brandSub: "ಸ್ಮಾರ್ಟ್ ತುಮಕೂರು ವಾರ್ಡ್ ಎಚ್ಚರಿಕೆಗಳು",
      loginTitle: "ನಿವಾಸಿ ಲಾಗಿನ್",
      loginSub: "ನಿಮ್ಮ ನೋಂದಾಯಿತ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ Gmail ಮತ್ತು ನಿಮ್ಮ ವಾರ್ಡ್ ಪಾಸ್‌ವರ್ಡ್‌ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      loginLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ Gmail ವಿಳಾಸ",
      loginPlaceholder: "10-ಅಂಕಿಯ ಫೋನ್ ಅಥವಾ Gmail ನಮೂದಿಸಿ",
      loginPassLabel: "ವಾರ್ಡ್ ಪಾಸ್‌ವರ್ಡ್",
      loginPassPlaceholder: "ವಾರ್ಡ್ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ (ಉದಾ: ward1)",
      loginBtn: "ವಾರ್ಡ್ ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      navHome: "ಮುಖಪುಟ",
      navReport: "ದೂರು ನೀಡಿ",
      navComplaints: "ನನ್ನ ದೂರುಗಳು",
      navUpdates: "ಯೋಜನೆಗಳು",
      navSms: "ಸೂಚನೆಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      wardLabel: "ನಿಗದಿತ ವಾರ್ಡ್",
      wardLockedNote: "ನಿಮ್ಮ ನೋಂದಾಯಿತ ಸಂಖ್ಯೆಗೆ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ",
      networkKicker: "ತುಮಕೂರು ನೇರ ಸಮುದಾಯ ಎಚ್ಚರಿಕೆ ಜಾಲ",
      heroTitle: "ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ಪ್ರತಿ ಎಚ್ಚರಿಕೆ, ತಕ್ಷಣವೇ ನಿಮಗೆ.",
      heroSub: "ನೀರು, ವಿದ್ಯುತ್, ಸಾರಿಗೆ, ರಸ್ತೆ, ನೈರ್ಮಲ್ಯ, ಹವಾಮಾನ ಮತ್ತು ತುರ್ತು ಸೂಚನೆಗಳು ಅಧಿಕೃತ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಂದ.",
      coverageKicker: "ವರ್ಗದ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿ",
      alertBoardKicker: "ಎಚ್ಚರಿಕೆ ಫಲಕ",
      latestAnnouncements: "ಇತ್ತೀಚಿನ ಪ್ರಕಟಣೆಗಳು",
      complaintsKicker: "ನಿವಾಸಿ ದೂರುಗಳು",
      fileComplaintTitle: "ದೂರು ದಾಖಲಿಸಿ",
      fileComplaintSub: "ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಯನ್ನು ಲೈವ್ GPS ಫೋಟೋ (ಮತ್ತು ಐಚ್ಛಿಕ 6 ಸೆಕೆಂಡ್ ವೀಡಿಯೊ) ನೊಂದಿಗೆ ವರದಿ ಮಾಡಿ.",
      theProblem: "ಸಮಸ್ಯೆಯ ವಿವರ",
      complaintTitleLabel: "ದೂರಿನ ಶೀರ್ಷಿಕೆ",
      complaintTitlePlaceholder: "ಉದಾ., ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ದೊಡ್ಡ ಗುಂಡಿ",
      complaintCatLabel: "ದೂರಿನ ವರ್ಗ",
      complaintDescLabel: "ದೂರಿನ ವಿವರಣೆ",
      complaintDescPlaceholder: "ಸಮಸ್ಯೆ, ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಮತ್ತು ಹತ್ತಿರದ ಗುರುತುಗಳನ್ನು ವಿವರಿಸಿ...",
      whereItIs: "ಸಮಸ್ಯೆಯ ಸ್ಥಳ",
      exactLocLabel: "ನಿಖರ ಸ್ಥಳ (ಐಚ್ಛಿಕ)",
      exactLocPlaceholder: "ಉದಾ., ಮುಖ್ಯ ಮಾರುಕಟ್ಟೆ ವೃತ್ತದ ಹತ್ತಿರ",
      livePhotoLabel: "ಲೈವ್ ಫೋಟೋ ಪುರಾವೆ - ಕಡ್ಡಾಯ (ಗ್ಯಾಲರಿ ನಿಷ್ಕ್ರಿಯ)",
      cameraHint: "ಸ್ಥಳದಲ್ಲೇ ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಗ್ಯಾಲರಿ ಅಪ್‌ಲೋಡ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.",
      takeLivePhoto: "ಲೈವ್ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      captureGpsBtn: "ಲೈವ್ GPS ನೊಂದಿಗೆ ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ",
      retakePhoto: "ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ",
      liveVideoLabel: "ಸಂಕುಚಿತ ಲೈವ್ ವೀಡಿಯೊ - ಐಚ್ಛಿಕ (ಗರಿಷ್ಠ 6 ಸೆ., 480p)",
      videoHint: "ನೀರಿನ ಸೋರಿಕೆ ಅಥವಾ ರಸ್ತೆ ತಡೆಯನ್ನು ತೋರಿಸಲು 6 ಸೆಕೆಂಡ್ ಲೈವ್ ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಿ.",
      recordVideoBtn: "6 ಸೆ. ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
      stopVideoBtn: "ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ",
      clearVideoBtn: "ವೀಡಿಯೊ ತೆಗೆದುಹಾಕಿ",
      videoLabel: "ಲೈವ್ ವೀಡಿಯೊ ಪುರಾವೆ",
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
      etaLabel: "ಅಂದಾಜು ಸಮಯ",
      liveCountWord: "ನೇರ",
      totalCountWord: "ಒಟ್ಟು",
      validUntil: "ಕೊನೆಯ ದಿನಾಂಕ",
      postedOn: "ಪ್ರಕಟಿಸಲಾಗಿದೆ",
      devUpdate: "ಅಭಿವೃದ್ಧಿ / ಪ್ರಕಟಣೆ",
      readLabel: "ಓದಲಾಗಿದೆ",
      newLabel: "ಹೊಸದು",
      neededBy: "ಬೇಕಾದ ಸಮಯ",
      askedOn: "ಕೇಳಿದ ಸಮಯ",
      adminReply: "ಅಧಿಕೃತ ವಾರ್ಡ್ ಉತ್ತರ",
      aiQuickReply: "AI ತ್ವರಿತ ಸಹಾಯಕ",
      waitingAdmin: "ವಾರ್ಡ್ ಅಧಿಕಾರಿಯ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
      wardFaqBadge: "ವಾರ್ಡ್ FAQ",
      officialAnswer: "ಅಧಿಕೃತ ಉತ್ತರ",
      sharedByAdmin: "ಅಧಿಕಾರಿ ಹಂಚಿದ್ದಾರೆ",
      directCallBadge: "24x7 ನೇರ ಕರೆ",
      helpBescom: "ಬೆಸ್ಕಾಂ ವಿದ್ಯುತ್",
      helpWater: "ನೀರು ಸರಬರಾಜು",
      helpPolice: "ಪೊಲೀಸ್ / SOS",
      helpAmbulance: "ಆಂಬ್ಯುಲೆನ್ಸ್",
      helpFire: "ಅಗ್ನಿಶಾಮಕ ದಳ",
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
      "cat_General Announcement": "ಸಾಮಾನ್ಯ ಪ್ರಕಟಣೆ",
      prio_CRITICAL: "ಅತ್ಯಂತ ತುರ್ತು",
      prio_HIGH: "ಹೆಚ್ಚಿನ ಆದ್ಯತೆ",
      prio_MEDIUM: "ಮಧ್ಯಮ",
      prio_LOW: "ಕಡಿಮೆ",
      status_Submitted: "ಸಲ್ಲಿಸಲಾಗಿದೆ",
      "status_Under Review": "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
      "status_In Progress": "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
      status_Resolved: "ಪರಿಹಾರವಾಗಿದೆ",
      status_Pending: "ಬಾಕಿ ಇದೆ",
      status_Answered: "ಉತ್ತರಿಸಲಾಗಿದೆ",
      area_mandipete: "ಮಂಡಿಪೇಟೆ",
      area_sit_extension: "SIT ಎಕ್ಸ್‌ಟೆನ್ಶನ್",
      area_batawadi: "ಬಟವಾಡಿ",
      area_kyathsandra: "ಕ್ಯಾತ್ಸಂದ್ರ",
      area_ss_puram: "ಎಸ್.ಎಸ್. ಪುರಂ",
      wardNum_mandipete: "ವಾರ್ಡ್ 1",
      wardNum_sit_extension: "ವಾರ್ಡ್ 2",
      wardNum_batawadi: "ವಾರ್ಡ್ 3",
      wardNum_kyathsandra: "ವಾರ್ಡ್ 4",
      wardNum_ss_puram: "ವಾರ್ಡ್ 5",
      navDesk: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
      mobDesk: "ಪ್ರಶ್ನೆ",
      deskKicker: "24-ಗಂಟೆ ಮುಂಚಿತ ವಾರ್ಡ್ ಸಹಾಯ ಕೇಂದ್ರ",
      deskTitle: "ವಾರ್ಡ್ ಡೆಸ್ಕ್‌ಗೆ ಕೇಳಿ",
      deskSub: "ಬಸ್ ಮಾರ್ಗ, ಸಮಯ ಅಥವಾ ಸ್ಥಳೀಯ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುಂಚಿತವಾಗಿ ಕೇಳಿ. ತಕ್ಷಣ AI ಉತ್ತರ ಮತ್ತು ಅಧಿಕೃತ ವಾರ್ಡ್ ಉತ್ತರ ಪಡೆಯಿರಿ.",
      helplinesTitle: "1-ಟ್ಯಾಪ್ ಸಹಾಯವಾಣಿಗಳು",
      askFormTitle: "ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ (24-ಗಂಟೆ ನಿಯಮ + ತಕ್ಷಣದ AI ಉತ್ತರ)",
      qaQuestionLabel: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
      qaQuestionPlaceholder: "ಉದಾ., ಬೆಳಿಗ್ಗೆ 8 ಗಂಟೆಗೆ ಮಂಡಿಪೇಟೆಯಿಂದ ತುಮಕೂರು KSRTC ಬಸ್ ನಿಲ್ದಾಣಕ್ಕೆ ಯಾವ ಬಸ್ ಹೋಗುತ್ತದೆ?",
      qaNeededLabel: "ಈ ಮಾಹಿತಿ ನಿಮಗೆ ಯಾವಾಗ ಬೇಕು? (ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುಂಚಿತ)",
      qaSubmitBtn: "ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ & AI ಉತ್ತರ ಪಡೆಯಿರಿ",
      myQuestionsTitle: "ನನ್ನ ಪ್ರಶ್ನೆಗಳು",
      publicFaqTitle: "ವಾರ್ಡ್ ಸಾರ್ವಜನಿಕ FAQ",
      imAffected: "ನನಗೂ ಸಮಸ್ಯೆ ಇದೆ",
      affectedMarked: "ದಾಖಲಾಗಿದೆ",
      noMyQuestions: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿಲ್ಲ.",
      noPublicFaq: "ಈ ವಾರ್ಡ್‌ಗೆ ಇನ್ನೂ ಯಾವುದೇ FAQ ಹಂಚಲಾಗಿಲ್ಲ."
    },
    hi: {
      brandSub: "स्मार्ट तुमकुरु वार्ड अलर्ट",
      loginTitle: "निवासी लॉगिन",
      loginSub: "अपने पंजीकृत 10-अंकीय मोबाइल नंबर या Gmail और अपने वार्ड पासवर्ड से साइन इन करें।",
      loginLabel: "मोबाइल नंबर या Gmail पता",
      loginPlaceholder: "10-अंकीय फोन या Gmail दर्ज करें",
      loginPassLabel: "वार्ड पासवर्ड",
      loginPassPlaceholder: "वार्ड पासवर्ड दर्ज करें (उदा: ward1)",
      loginBtn: "वार्ड बोर्ड पर जाएं",
      navHome: "होम",
      navReport: "शिकायत",
      navComplaints: "मेरी शिकायतें",
      navUpdates: "योजनाएं",
      navSms: "सूचनाएं",
      logout: "लॉग आउट",
      wardLabel: "निर्धारित वार्ड",
      wardLockedNote: "आपके पंजीकृत नंबर से लॉक किया गया",
      networkKicker: "तुमकुरु लाइव कम्युनिटी अलर्ट नेटवर्क",
      heroTitle: "आपके वार्ड का हर अलर्ट, सही समय पर।",
      heroSub: "पानी, बिजली, बस, सड़क, सफाई, मौसम और आपातकालीन सूचनाएं सीधे स्थानीय अधिकारियों से।",
      coverageKicker: "श्रेणी के अनुसार फ़िल्टर करें",
      alertBoardKicker: "अलर्ट बोर्ड",
      latestAnnouncements: "ताज़ा घोषणाएं",
      complaintsKicker: "निवासी शिकायतें",
      fileComplaintTitle: "शिकायत दर्ज करें",
      fileComplaintSub: "लाइव GPS फोटो (और वैकल्पिक 6 सेकंड के संपीड़ित वीडियो) के साथ स्थानीय समस्या की रिपोर्ट करें।",
      theProblem: "समस्या का विवरण",
      complaintTitleLabel: "शिकायत का शीर्षक",
      complaintTitlePlaceholder: "उदा., मुख्य सड़क पर बड़ा गड्ढा",
      complaintCatLabel: "शिकायत की श्रेणी",
      complaintDescLabel: "शिकायत का विवरण",
      complaintDescPlaceholder: "समस्या, कब से शुरू हुई और नज़दीकी पहचान बताएं...",
      whereItIs: "स्थान",
      exactLocLabel: "सटीक स्थान (वैकल्पिक)",
      exactLocPlaceholder: "उदा., मुख्य बाज़ार सर्कल के पास",
      livePhotoLabel: "लाइव फोटो प्रमाण - अनिवार्य (गैलरी बंद)",
      cameraHint: "मौके पर लाइव फोटो लें। सत्यापन के लिए गैलरी अपलोड बंद है।",
      takeLivePhoto: "लाइव फोटो लें",
      captureGpsBtn: "लाइव GPS के साथ कैप्चर करें",
      retakePhoto: "फिर से फोटो लें",
      liveVideoLabel: "संपीड़ित लाइव वीडियो - वैकल्पिक (अधिकतम 6 सेकंड, 480p)",
      videoHint: "पानी के रिसाव या सड़क जाम को दिखाने के लिए मौके पर 6 सेकंड का लाइव वीडियो रिकॉर्ड करें।",
      recordVideoBtn: "6 सेकंड वीडियो रिकॉर्ड करें",
      stopVideoBtn: "रिकॉर्डिंग रोकें",
      clearVideoBtn: "वीडियो हटाएं",
      videoLabel: "लाइव वीडियो प्रमाण",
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
      etaLabel: "अनुमानित समय",
      liveCountWord: "लाइव",
      totalCountWord: "कुल",
      validUntil: "अंतिम तिथि",
      postedOn: "प्रकाशित",
      devUpdate: "विकास / अपडेट",
      readLabel: "पढ़ा गया",
      newLabel: "नया",
      neededBy: "आवश्यक समय",
      askedOn: "पूछा गया",
      adminReply: "आधिकारिक एडमिन उत्तर",
      aiQuickReply: "AI त्वरित सहायक",
      waitingAdmin: "वार्ड एडमिन के उत्तर की प्रतीक्षा है...",
      wardFaqBadge: "वार्ड FAQ",
      officialAnswer: "आधिकारिक उत्तर",
      sharedByAdmin: "एडमिन द्वारा साझा",
      directCallBadge: "24x7 सीधी कॉल",
      helpBescom: "बेस्कॉम बिजली",
      helpWater: "पानी की आपूर्ति",
      helpPolice: "पुलिस / SOS",
      helpAmbulance: "एम्बुलेंस",
      helpFire: "अग्निशमन सेवा",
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
      "cat_General Announcement": "सामान्य घोषणा",
      prio_CRITICAL: "अति आवश्यक",
      prio_HIGH: "उच्च",
      prio_MEDIUM: "मध्यम",
      prio_LOW: "सामान्य",
      status_Submitted: "दर्ज",
      "status_Under Review": "समीक्षाधीन",
      "status_In Progress": "प्रगति पर",
      status_Resolved: "हल हो गया",
      status_Pending: "लंबित",
      status_Answered: "उत्तर दिया गया",
      area_mandipete: "मंडीपेटे",
      area_sit_extension: "SIT एक्सटेंशन",
      area_batawadi: "बटावाड़ी",
      area_kyathsandra: "क्याथसांद्रा",
      area_ss_puram: "एस.एस. पुरम",
      wardNum_mandipete: "वार्ड 1",
      wardNum_sit_extension: "वार्ड 2",
      wardNum_batawadi: "वार्ड 3",
      wardNum_kyathsandra: "वार्ड 4",
      wardNum_ss_puram: "वार्ड 5",
      navDesk: "पूछताछ",
      mobDesk: "पूछताछ",
      deskKicker: "24-घंटे पूर्व वार्ड हेल्पडेस्क",
      deskTitle: "वार्ड डेस्क से पूछें",
      deskSub: "बस रूट, समय या स्थानीय सेवाओं के बारे में कम से कम 24 घंटे पहले पूछें। तुरंत AI उत्तर और आधिकारिक एडमिन उत्तर पाएं।",
      helplinesTitle: "1-टैप वार्ड हेल्पलाइन",
      askFormTitle: "प्रश्न पूछें (24-घंटे नियम + तुरंत AI उत्तर)",
      qaQuestionLabel: "आपका प्रश्न",
      qaQuestionPlaceholder: "उदा., सुबह 8 बजे मंडीपेटे से तुमकुरु KSRTC बस स्टैंड के लिए कौन सी बस जाती है?",
      qaNeededLabel: "यह जानकारी आपको कब चाहिए? (कम से कम 24 घंटे बाद)",
      qaSubmitBtn: "प्रश्न भेजें और AI उत्तर पाएं",
      myQuestionsTitle: "मेरे प्रश्न",
      publicFaqTitle: "वार्ड पब्लिक FAQ",
      imAffected: "मैं भी प्रभावित हूँ",
      affectedMarked: "प्रभावित दर्ज",
      noMyQuestions: "आपने अभी तक कोई प्रश्न नहीं पूछा है।",
      noPublicFaq: "इस वार्ड के लिए अभी कोई पब्लिक FAQ नहीं है।"
    }
  };

  // Instant built-in translations for seeded dynamic records (works offline too)
  const SEED_TEXT_I18N = {
    kn: {
      "Water supply interruption near Mandipete Grain Market": "ಮಂಡಿಪೇಟೆ ಧಾನ್ಯ ಮಾರುಕಟ್ಟೆ ಬಳಿ ನೀರು ಸರಬರಾಜು ವ್ಯತ್ಯಯ",
      "Main pipeline pressure check underway near 2nd Cross. Water supply will be restored by 1:30 PM.": "2ನೇ ಕ್ರಾಸ್ ಬಳಿ ಮುಖ್ಯ ಪೈಪ್‌ಲೈನ್ ಒತ್ತಡ ಪರಿಶೀಲನೆ ನಡೆಯುತ್ತಿದೆ. ಮಧ್ಯಾಹ್ನ 1:30 ಕ್ಕೆ ನೀರು ಸರಬರಾಜು ಪುನರಾರಂಭವಾಗಲಿದೆ.",
      "City bus route 4B diverted via 11th Main": "ನಗರ ಬಸ್ ಮಾರ್ಗ 4B ಅನ್ನು 11ನೇ ಮೇನ್ ಮೂಲಕ ತಿರುಗಿಸಲಾಗಿದೆ",
      "Due to drainage pipeline repair near SIT Main Gate, temporary stops are marked at the ward office.": "SIT ಮುಖ್ಯ ಗೇಟ್ ಬಳಿ ಚರಂಡಿ ಪೈಪ್‌ಲೈನ್ ದುರಸ್ತಿ ಕಾರಣ, ವಾರ್ಡ್ ಕಚೇರಿ ಬಳಿ ತಾತ್ಕಾಲಿಕ ನಿಲ್ದಾಣಗಳನ್ನು ಗುರುತಿಸಲಾಗಿದೆ.",
      "Scheduled power maintenance, 10 AM to 1 PM": "ನಿಗದಿತ ವಿದ್ಯುತ್ ನಿರ್ವಹಣೆ, ಬೆಳಿಗ್ಗೆ 10 ರಿಂದ ಮಧ್ಯಾಹ್ನ 1 ರವರೆಗೆ",
      "BESCOM transformer servicing on Batawadi Main Road. Please plan lifts and commercial equipment accordingly.": "ಬಟವಾಡಿ ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಬೆಸ್ಕಾಂ ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ನಿರ್ವಹಣೆ ನಡೆಯುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಸಹಕರಿಸಿ.",
      "Service road lane restricted near NH-48 junction": "NH-48 ಜಂಕ್ಷನ್ ಬಳಿ ಸರ್ವಿಸ್ ರಸ್ತೆ ಸಂಚಾರ ನಿರ್ಬಂಧ",
      "Heavy culvert repair work underway near Kyathsandra flyover approach. Use alternate market road.": "ಕ್ಯಾತ್ಸಂದ್ರ ಫ್ಲೈಓವರ್ ಬಳಿ ಕಲ್ವರ್ಟ್ ದುರಸ್ತಿ ಕಾರ್ಯ ನಡೆಯುತ್ತಿದೆ. ಪರ್ಯಾಯ ಮಾರುಕಟ್ಟೆ ರಸ್ತೆ ಬಳಸಿ.",
      "Evening sanitation drive along S.S. Puram Main Road": "ಎಸ್.ಎಸ್. ಪುರಂ ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಸಂಜೆ ಸ್ವಚ್ಛತಾ ಅಭಿಯಾನ",
      "Additional tipper vans scheduled at 5:30 PM for commercial shops and residential cross roads.": "ವಾಣಿಜ್ಯ ಅಂಗಡಿಗಳು ಮತ್ತು ನಿವಾಸಿ ಕ್ರಾಸ್ ರಸ್ತೆಗಳಿಗಾಗಿ ಸಂಜೆ 5:30 ಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪರ್ ವಾಹನಗಳು ಬರಲಿವೆ.",
      "Rooftop Solar Subsidy Drive 2026": "ರೂಫ್‌ಟಾಪ್ ಸೋಲಾರ್ ಸಬ್ಸಿಡಿ ಅಭಿಯಾನ 2026",
      "Energy & Civic Welfare": "ಇಂಧನ ಮತ್ತು ನಾಗರಿಕ ಕಲ್ಯಾಣ",
      "Residents and shop owners can apply for up to 40% subsidy on 1kW to 3kW rooftop solar panels at the ward office.": "ನಿವಾಸಿಗಳು ಮತ್ತು ಅಂಗಡಿ ಮಾಲೀಕರು ವಾರ್ಡ್ ಕಚೇರಿಯಲ್ಲಿ 1kW–3kW ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್‌ಗಳಿಗೆ 40% ವರೆಗೆ ಸಬ್ಸಿಡಿಗಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
      "LED Streetlight Upgrade Phase II": "LED ಬೀದಿದೀಪ ಮೇಲ್ದರ್ಜೆಗೇರಿಸುವಿಕೆ ಹಂತ II",
      "Smart LED lights are being installed across all cross roads in SIT Extension this week.": "ಈ ವಾರ SIT ಎಕ್ಸ್‌ಟೆನ್ಶನ್‌ನ ಎಲ್ಲಾ ಕ್ರಾಸ್ ರಸ್ತೆಗಳಲ್ಲಿ ಸ್ಮಾರ್ಟ್ LED ದೀಪಗಳನ್ನು ಅಳವಡಿಸಲಾಗುತ್ತಿದೆ.",
      "Batawadi Footpath & Drainage Modernization": "ಬಟವಾಡಿ ಪಾದಚಾರಿ ಮಾರ್ಗ ಮತ್ತು ಚರಂಡಿ ಆಧುನೀಕರಣ",
      "Stormwater drain desilting and new pedestrian paving started from Batawadi Circle to APMC road.": "ಬಟವಾಡಿ ವೃತ್ತದಿಂದ APMC ರಸ್ತೆಯವರೆಗೆ ಮಳೆನೀರು ಚರಂಡಿ ಹೂಳೆತ್ತುವಿಕೆ ಮತ್ತು ಹೊಸ ಪಾದಚಾರಿ ಮಾರ್ಗ ಕಾಮಗಾರಿ ಆರಂಭವಾಗಿದೆ.",
      "Which city bus goes from Mandipete to Tumakuru KSRTC Bus Stand after 7:30 AM?": "ಬೆಳಿಗ್ಗೆ 7:30 ರ ನಂತರ ಮಂಡಿಪೇಟೆಯಿಂದ ತುಮಕೂರು KSRTC ಬಸ್ ನಿಲ್ದಾಣಕ್ಕೆ ಯಾವ ನಗರ ಬಸ್ ಹೋಗುತ್ತದೆ?",
      "Bus Route 4A and 4B depart every 15 minutes from Mandipete Main Circle starting 6:45 AM.": "ಬಸ್ ಮಾರ್ಗ 4A ಮತ್ತು 4B ಬೆಳಿಗ್ಗೆ 6:45 ರಿಂದ ಪ್ರತಿ 15 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಮಂಡಿಪೇಟೆ ಮುಖ್ಯ ವೃತ್ತದಿಂದ ಹೊರಡುತ್ತವೆ.",
      "What time does the morning garbage collection tipper arrive on SIT Main Road?": "SIT ಮುಖ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಬೆಳಗಿನ ಕಸ ಸಂಗ್ರಹಣೆ ಟಿಪ್ಪರ್ ಎಷ್ಟು ಗಂಟೆಗೆ ಬರುತ್ತದೆ?",
      "Municipal tipper vans cover SIT Extension between 7:15 AM and 8:30 AM daily.": "ನಗರಸಭೆ ಟಿಪ್ಪರ್ ವಾಹನಗಳು ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:15 ರಿಂದ 8:30 ರ ನಡುವೆ SIT ಎಕ್ಸ್‌ಟೆನ್ಶನ್‌ಗೆ ಬರುತ್ತವೆ.",
      "[TumkurNow] Welcome to Mandipete (Ward 1) Board. You will receive SMS confirmations here when alerts or complaints are resolved.": "[TumkurNow] ಮಂಡಿಪೇಟೆ (ವಾರ್ಡ್ 1) ಫಲಕಕ್ಕೆ ಸ್ವಾಗತ. ಎಚ್ಚರಿಕೆಗಳು ಅಥವಾ ದೂರುಗಳು ಪರಿಹಾರವಾದಾಗ ಇಲ್ಲಿ SMS ದೃಢೀಕರಣ ಸಿಗುತ್ತದೆ."
    },
    hi: {
      "Water supply interruption near Mandipete Grain Market": "मंडीपेटे अनाज मंडी के पास पानी की आपूर्ति में बाधा",
      "Main pipeline pressure check underway near 2nd Cross. Water supply will be restored by 1:30 PM.": "2nd क्रॉस के पास मुख्य पाइपलाइन की जांच चल रही है। दोपहर 1:30 बजे तक पानी की आपूर्ति बहाल हो जाएगी।",
      "City bus route 4B diverted via 11th Main": "सिटी बस रूट 4B को 11th मेन से डायवर्ट किया गया",
      "Due to drainage pipeline repair near SIT Main Gate, temporary stops are marked at the ward office.": "SIT मेन गेट के पास ड्रेनेज पाइपलाइन मरम्मत के कारण वार्ड कार्यालय पर अस्थायी स्टॉप बनाए गए हैं।",
      "Scheduled power maintenance, 10 AM to 1 PM": "निर्धारित बिजली रखरखाव, सुबह 10 से दोपहर 1 बजे तक",
      "BESCOM transformer servicing on Batawadi Main Road. Please plan lifts and commercial equipment accordingly.": "बटावाड़ी मेन रोड पर BESCOM ट्रांसफार्मर सर्विसिंग चल रही है। कृपया सहयोग करें।",
      "Service road lane restricted near NH-48 junction": "NH-48 जंक्शन के पास सर्विस रोड लेन सीमित",
      "Heavy culvert repair work underway near Kyathsandra flyover approach. Use alternate market road.": "क्याथसांद्रा फ्लाईओवर के पास पुलिया मरम्मत कार्य जारी है। वैकल्पिक मार्केट रोड का उपयोग करें।",
      "Evening sanitation drive along S.S. Puram Main Road": "एस.एस. पुरम मेन रोड पर शाम का सफाई अभियान",
      "Additional tipper vans scheduled at 5:30 PM for commercial shops and residential cross roads.": "दुकानों और आवासीय सड़कों के लिए शाम 5:30 बजे अतिरिक्त टिपर वैन निर्धारित की गई हैं।",
      "Rooftop Solar Subsidy Drive 2026": "रूफटॉप सोलर सब्सिडी अभियान 2026",
      "Energy & Civic Welfare": "ऊर्जा एवं नागरिक कल्याण",
      "Residents and shop owners can apply for up to 40% subsidy on 1kW to 3kW rooftop solar panels at the ward office.": "निवासी और दुकानदार वार्ड कार्यालय में 1kW–3kW सोलर पैनल पर 40% तक सब्सिडी के लिए आवेदन कर सकते हैं।",
      "LED Streetlight Upgrade Phase II": "LED स्ट्रीटलाइट अपग्रेड चरण II",
      "Smart LED lights are being installed across all cross roads in SIT Extension this week.": "इस सप्ताह SIT एक्सटेंशन की सभी क्रॉस सड़कों पर स्मार्ट LED लाइटें लगाई जा रही हैं।",
      "Batawadi Footpath & Drainage Modernization": "बटावाड़ी फुटपाथ एवं ड्रेनेज आधुनिकीकरण",
      "Stormwater drain desilting and new pedestrian paving started from Batawadi Circle to APMC road.": "बटावाड़ी सर्कल से APMC रोड तक नाले की सफाई और नए फुटपाथ का काम शुरू हो गया है।",
      "Which city bus goes from Mandipete to Tumakuru KSRTC Bus Stand after 7:30 AM?": "सुबह 7:30 बजे के बाद मंडीपेटे से तुमकुरु KSRTC बस स्टैंड के लिए कौन सी सिटी बस जाती है?",
      "Bus Route 4A and 4B depart every 15 minutes from Mandipete Main Circle starting 6:45 AM.": "बस रूट 4A और 4B सुबह 6:45 बजे से हर 15 मिनट में मंडीपेटे मेन सर्कल से चलती हैं।",
      "What time does the morning garbage collection tipper arrive on SIT Main Road?": "SIT मेन रोड पर सुबह कचरा संग्रहण टिपर कितने बजे आता है?",
      "Municipal tipper vans cover SIT Extension between 7:15 AM and 8:30 AM daily.": "नगर निगम की टिपर वैन रोज़ सुबह 7:15 से 8:30 बजे के बीच SIT एक्सटेंशन में आती हैं।",
      "[TumkurNow] Welcome to Mandipete (Ward 1) Board. You will receive SMS confirmations here when alerts or complaints are resolved.": "[TumkurNow] मंडीपेटे (वार्ड 1) बोर्ड में आपका स्वागत है। अलर्ट या शिकायत हल होने पर यहाँ SMS मिलेगा।"
    }
  };

  // Runtime cache for dynamically translated admin posts (via /api/translate)
  const DYN_CACHE_KEY = "tumkurnow_dyn_i18n_v4";
  let dynCache = { kn: {}, hi: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(DYN_CACHE_KEY) || "null");
    if (saved && typeof saved === "object") dynCache = Object.assign({ kn: {}, hi: {} }, saved);
  } catch (e) {}

  let pendingTranslateTexts = new Set();
  let translateTimer = null;

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!TRANSLATIONS[currentLang]) currentLang = "en";

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function localizeAreaName(areaId) {
    return t("area_" + areaId) || DB.getAreaName(areaId);
  }

  function localizeWardNum(areaId) {
    return t("wardNum_" + areaId) || "";
  }

  function localizeCategory(cat) {
    return t("cat_" + cat) || cat;
  }

  function localizePriority(p) {
    const up = String(p || "HIGH").toUpperCase();
    return t("prio_" + up) || up;
  }

  function localizeStatus(status) {
    return t("status_" + status) || status;
  }

  function localizeDynamic(text) {
    const s = String(text || "").trim();
    if (!s || currentLang === "en") return s;
    if (SEED_TEXT_I18N[currentLang] && SEED_TEXT_I18N[currentLang][s]) {
      return SEED_TEXT_I18N[currentLang][s];
    }
    if (dynCache[currentLang] && dynCache[currentLang][s]) {
      return dynCache[currentLang][s];
    }
    // Queue for live background translation via /api/translate
    pendingTranslateTexts.add(s);
    scheduleDynamicTranslation();
    return s;
  }

  function scheduleDynamicTranslation() {
    if (translateTimer || currentLang === "en") return;
    translateTimer = setTimeout(async () => {
      translateTimer = null;
      const targetLang = currentLang;
      if (targetLang === "en" || !pendingTranslateTexts.size) return;
      const batch = Array.from(pendingTranslateTexts).slice(0, 25);
      batch.forEach((item) => pendingTranslateTexts.delete(item));
      try {
        const resp = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts: batch, targetLang })
        });
        if (!resp.ok) return;
        const payload = await resp.json();
        if (payload && Array.isArray(payload.translations)) {
          if (!dynCache[targetLang]) dynCache[targetLang] = {};
          batch.forEach((orig, idx) => {
            if (payload.translations[idx]) dynCache[targetLang][orig] = payload.translations[idx];
          });
          try {
            localStorage.setItem(DYN_CACHE_KEY, JSON.stringify(dynCache));
          } catch (e) {}
          if (currentLang === targetLang && session) renderAll();
        }
      } catch (e) {
        // Silent offline fallback
      }
    }, 180);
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
      updateHeader();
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
    TRASH: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    LOCK: '<svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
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

  // Compressed Video Recorder state (max 6s, 480p, ~250 kbps)
  let videoStream = null;
  let mediaRecorder = null;
  let videoChunks = [];
  let capturedVideoData = null;
  let videoTimer = null;
  let videoCountdown = 6;

  const lockedWardBadge = document.getElementById("lockedWardBadge");
  const cameraPreview = document.getElementById("cameraPreview");
  const photoCanvas = document.getElementById("photoCanvas");
  const capturedPhotoImg = document.getElementById("capturedPhotoImg");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const capturePhotoBtn = document.getElementById("capturePhotoBtn");
  const retakePhotoBtn = document.getElementById("retakePhotoBtn");
  const capturedGpsInfo = document.getElementById("capturedGpsInfo");
  const ticketMsg = document.getElementById("ticketMsg");

  const videoRecPreview = document.getElementById("videoRecPreview");
  const capturedVideoPlayer = document.getElementById("capturedVideoPlayer");
  const videoRecStatus = document.getElementById("videoRecStatus");
  const startVideoBtn = document.getElementById("startVideoBtn");
  const stopVideoBtn = document.getElementById("stopVideoBtn");
  const clearVideoBtn = document.getElementById("clearVideoBtn");
  const capturedVideoInfo = document.getElementById("capturedVideoInfo");

  function stopCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((tr) => tr.stop());
      mediaStream = null;
    }
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
  }

  function stopVideoRecorder(abort) {
    if (videoTimer) {
      clearInterval(videoTimer);
      videoTimer = null;
    }
    if (mediaRecorder && mediaRecorder.state === "recording") {
      try {
        if (abort) mediaRecorder.onstop = null;
        mediaRecorder.stop();
      } catch (e) {}
    }
    if (videoStream) {
      videoStream.getTracks().forEach((tr) => tr.stop());
      videoStream = null;
    }
    videoRecPreview.srcObject = null;
    videoRecPreview.classList.add("hidden");
    videoRecStatus.classList.add("hidden");
    stopVideoBtn.classList.add("hidden");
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
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(localizePriority(p))}</span>`;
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

    updateHeader();
    applyLanguage();
  }

  function updateHeader() {
    if (!session) return;
    const areaLoc = localizeAreaName(session.areaId);
    const wardLoc = localizeWardNum(session.areaId);
    document.getElementById("residentHeaderSub").textContent = `${session.name} - ${areaLoc} (${wardLoc})`;
    if (lockedWardBadge) {
      lockedWardBadge.innerHTML = `${ICONS.LOCK} ${DB.escapeHTML(areaLoc)} &bull; ${DB.escapeHTML(wardLoc)}`;
    }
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

  function renderAll() {
    if (!session) return;
    const db = DB.loadDB();
    const areaName = localizeAreaName(session.areaId);

    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeAlerts = areaAlerts.filter((a) => a.status === "active");
    const filteredAlerts =
      selectedCategory === "ALL"
        ? areaAlerts
        : areaAlerts.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

    document.getElementById("alertCountPill").textContent = `${activeAlerts.length} ${t("liveCountWord")} / ${areaAlerts.length} ${t("totalCountWord")}`;

    const featuredBox = document.getElementById("featuredAlertBox");
    if (activeAlerts.length > 0) {
      const top = activeAlerts[0];
      const etaText = top.eta ? ` | ${t("etaLabel")} ${DB.escapeHTML(top.eta)}` : "";
      featuredBox.innerHTML = `
        <div class="live-hero-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div class="live-pill"><span class="live-dot"></span>${DB.escapeHTML(t("liveNow"))}</div>
            ${priorityPill(top.priority, top.status)}
          </div>
          <div class="feed-cat-label">${DB.escapeHTML(localizeCategory(top.category))}</div>
          <div style="font-size:18px; font-weight:800; margin:4px 0;">${DB.escapeHTML(localizeDynamic(top.title))}</div>
          <p class="feed-desc">${DB.escapeHTML(localizeDynamic(top.description))}</p>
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
            const etaBit = a.eta ? ` | ${t("etaLabel")} ${DB.escapeHTML(a.eta)}` : "";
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
              <div class="feed-cat-label">${DB.escapeHTML(localizeCategory(a.category))}</div>
              <div class="feed-title">${DB.escapeHTML(localizeDynamic(a.title))}</div>
              <p class="feed-desc">${DB.escapeHTML(localizeDynamic(a.description))}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(areaName)}${etaBit} | ${DB.escapeHTML(DB.formatTime(a.createdAt, currentLang))}</span>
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
            const badgeText = isScheme && s.department ? localizeDynamic(s.department) : t("devUpdate");
            const badgeClass = isScheme ? "pill-medium" : "pill-neutral";
            const leftFooter =
              isScheme && s.deadline
                ? `<span>${DB.escapeHTML(t("validUntil"))}: <strong>${DB.escapeHTML(s.deadline)}</strong></span>`
                : `<span>${DB.escapeHTML(t("postedOn"))}: ${DB.escapeHTML(DB.formatTime(s.createdAt, currentLang))}</span>`;
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="cat-icon-box">${ICONS.DEFAULT}</div>
                <span class="pill ${badgeClass}">${DB.escapeHTML(badgeText)}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(localizeDynamic(s.title))}</div>
              <p class="feed-desc">${DB.escapeHTML(localizeDynamic(s.details))}</p>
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
            const cleanVideo = tk.videoDataUrl ? DB.sanitizeVideoUrl(tk.videoDataUrl) : "";
            return `
              <article class="feed-card">
                <div class="feed-card-top">
                  <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(tk.trackingCode || tk.id)}</span>
                  <span class="pill ${cls}">${DB.escapeHTML(localizeStatus(tk.status))}</span>
                </div>
                <div class="feed-title">${DB.escapeHTML(localizeDynamic(tk.title || tk.category))}</div>
                <p class="feed-desc">${DB.escapeHTML(localizeDynamic(tk.description))}</p>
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
                ${
                  cleanVideo
                    ? `<div class="video-block">
                        <div class="photo-label"><span>${DB.escapeHTML(t("videoLabel"))}</span></div>
                        <video src="${cleanVideo}" controls playsinline class="ticket-video"></video>
                      </div>`
                    : ""
                }
                <div class="feed-footer">
                  <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.safeCoord(tk.lat)}, ${DB.safeCoord(tk.lng)} | ${DB.escapeHTML(DB.formatTime(tk.createdAt, currentLang))}</span>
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
                <span class="pill ${m.read ? "pill-resolved" : "pill-high"}">${DB.escapeHTML(m.read ? t("readLabel") : t("newLabel"))}</span>
              </div>
              <p class="feed-desc" style="color:var(--ink);">${DB.escapeHTML(localizeDynamic(m.message))}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(DB.formatTime(m.sentAt, currentLang))}</span>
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

    // My Questions (24-Hr Desk + Instant AI Answer)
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
                <span style="font-size:11.5px; color:var(--muted); font-weight:600;">${DB.escapeHTML(t("neededBy"))}: ${DB.escapeHTML(DB.formatTime(q.neededBy, currentLang))}</span>
                <span class="pill ${q.status === "Answered" ? "pill-resolved" : "pill-high"}">${DB.escapeHTML(localizeStatus(q.status))}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(localizeDynamic(q.question))}</div>
              ${
                q.aiAnswer
                  ? `<div class="ai-answer-box"><div class="ai-answer-label">${DB.escapeHTML(t("aiQuickReply"))}</div>${DB.escapeHTML(q.aiAnswer)}</div>`
                  : ""
              }
              ${
                q.answer
                  ? `<div class="qa-answer-box"><div class="qa-answer-label">${DB.escapeHTML(t("adminReply"))}</div>${DB.escapeHTML(localizeDynamic(q.answer))}</div>`
                  : `<p class="feed-desc">${DB.escapeHTML(t("waitingAdmin"))}</p>`
              }
              <div class="feed-footer">
                <span>${DB.escapeHTML(t("askedOn"))}: ${DB.escapeHTML(DB.formatTime(q.createdAt, currentLang))}</span>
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
                <span class="pill pill-resolved">${DB.escapeHTML(t("wardFaqBadge"))}</span>
                <span style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(DB.formatTime(q.answeredAt || q.createdAt, currentLang))}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(localizeDynamic(q.question))}</div>
              <div class="qa-answer-box">
                <div class="qa-answer-label">${DB.escapeHTML(t("officialAnswer"))}</div>
                ${DB.escapeHTML(localizeDynamic(q.answer))}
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
    const res = DB.loginResident(
      document.getElementById("residentIdentifier").value,
      document.getElementById("residentPassword").value
    );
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
    if (viewId !== "reportView") {
      stopCamera();
      stopVideoRecorder(true);
    }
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

  document.getElementById("residentLogoutBtn").addEventListener("click", () => {
    stopCamera();
    stopVideoRecorder(true);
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
      out.innerHTML = `<div class="msg-box msg-success show" style="margin:0;"><strong>${DB.escapeHTML(found.trackingCode)}</strong> - ${DB.escapeHTML(localizeDynamic(found.title))} | ${DB.escapeHTML(localizeStatus(found.status))}</div>`;
    }
  });

  // Live Camera Photo Capture
  startCameraBtn.addEventListener("click", async () => {
    ticketMsg.classList.remove("show");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Live camera requires HTTPS (Vercel) or localhost.";
      return;
    }
    try {
      stopVideoRecorder(true);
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
      ctx.fillText(`TumkurNow Live Proof | GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, 12, h - barH + 20);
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

  // Compressed Live Video Capture (Max 6 seconds, 480p, 250 kbps)
  if (startVideoBtn) {
    startVideoBtn.addEventListener("click", async () => {
      ticketMsg.classList.remove("show");
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        ticketMsg.className = "msg-box msg-error show";
        ticketMsg.textContent = "Compressed video recording requires a modern browser on HTTPS.";
        return;
      }
      try {
        stopCamera();
        stopVideoRecorder(true);
        videoStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 15, max: 20 } },
          audio: false
        });
        videoRecPreview.srcObject = videoStream;
        videoRecPreview.classList.remove("hidden");
        capturedVideoPlayer.classList.add("hidden");
        capturedVideoInfo.textContent = "";

        const mimeOptions = ["video/webm;codecs=vp8", "video/webm", "video/mp4"];
        let selectedMime = "";
        for (const m of mimeOptions) {
          if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) {
            selectedMime = m;
            break;
          }
        }
        const recOptions = { videoBitsPerSecond: 250000 };
        if (selectedMime) recOptions.mimeType = selectedMime;

        videoChunks = [];
        mediaRecorder = new MediaRecorder(videoStream, recOptions);
        mediaRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) videoChunks.push(ev.data);
        };
        mediaRecorder.onstop = () => {
          const blob = new Blob(videoChunks, { type: selectedMime || "video/webm" });
          if (blob.size > 1050000) {
            capturedVideoData = null;
            capturedVideoInfo.textContent = "";
            ticketMsg.className = "msg-box msg-error show";
            ticketMsg.textContent = "Video clip exceeded size limit. Please record a shorter clip.";
            startVideoBtn.classList.remove("hidden");
            clearVideoBtn.classList.add("hidden");
            return;
          }
          const reader = new FileReader();
          reader.onloadend = () => {
            capturedVideoData = reader.result;
            capturedVideoPlayer.src = capturedVideoData;
            capturedVideoPlayer.classList.remove("hidden");
            const kb = Math.round(blob.size / 1024);
            capturedVideoInfo.textContent = `Compressed Video Ready (${kb} KB)`;
            clearVideoBtn.classList.remove("hidden");
            startVideoBtn.classList.add("hidden");
          };
          reader.readAsDataURL(blob);
        };

        mediaRecorder.start();
        startVideoBtn.classList.add("hidden");
        stopVideoBtn.classList.remove("hidden");
        clearVideoBtn.classList.add("hidden");

        videoCountdown = 6;
        videoRecStatus.innerHTML = `<span class="rec-dot"></span>Recording... ${videoCountdown}s left`;
        videoRecStatus.classList.remove("hidden");

        videoTimer = setInterval(() => {
          videoCountdown--;
          if (videoCountdown <= 0) {
            stopVideoRecorder(false);
          } else {
            videoRecStatus.innerHTML = `<span class="rec-dot"></span>Recording... ${videoCountdown}s left`;
          }
        }, 1000);
      } catch (err) {
        ticketMsg.className = "msg-box msg-error show";
        ticketMsg.textContent = "Camera permission denied for video recording.";
      }
    });
  }

  if (stopVideoBtn) {
    stopVideoBtn.addEventListener("click", () => stopVideoRecorder(false));
  }

  if (clearVideoBtn) {
    clearVideoBtn.addEventListener("click", () => {
      stopVideoRecorder(true);
      capturedVideoData = null;
      capturedVideoPlayer.src = "";
      capturedVideoPlayer.classList.add("hidden");
      capturedVideoInfo.textContent = "";
      clearVideoBtn.classList.add("hidden");
      startVideoBtn.classList.remove("hidden");
    });
  }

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
        videoDataUrl: capturedVideoData,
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

      capturedVideoData = null;
      capturedVideoPlayer.src = "";
      capturedVideoPlayer.classList.add("hidden");
      capturedVideoInfo.textContent = "";
      clearVideoBtn.classList.add("hidden");
      startVideoBtn.classList.remove("hidden");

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

  // Submit 24-Hr Advance Question + Call Vercel /api/ask for instant AI answer
  const askForm = document.getElementById("askQuestionForm");
  if (askForm) {
    askForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const qaMsg = document.getElementById("qaMsg");
      const qaSubmitBtn = document.getElementById("qaSubmitBtn");
      const questionText = document.getElementById("qaQuestionInput").value.trim();
      const neededByVal = document.getElementById("qaNeededBy").value;
      qaMsg.classList.remove("show");

      let createdItem = null;
      try {
        createdItem = DB.submitQuestion({
          question: questionText,
          neededBy: neededByVal
        });
        askForm.reset();
        refreshMinNeededBy();
        qaMsg.className = "msg-box msg-success show";
        qaMsg.innerHTML = `<div><strong>Question sent to Ward Admin.</strong> Fetching quick AI answer...</div>`;
        DB.showToast("Question submitted to Ward Desk.", "success");
        renderAll();
      } catch (err) {
        qaMsg.className = "msg-box msg-error show";
        qaMsg.textContent = err.message;
        return;
      }

      if (qaSubmitBtn) qaSubmitBtn.disabled = true;
      try {
        const resp = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: questionText,
            areaName: DB.getAreaName(session.areaId),
            lang: currentLang
          })
        });
        const payload = resp.ok ? await resp.json() : null;
        if (payload && payload.answer) {
          DB.saveAiAnswer(createdItem.id, payload.answer);
          qaMsg.innerHTML = `<div><strong>Submitted to Ward Admin.</strong></div><div style="margin-top:6px;"><strong>${DB.escapeHTML(t("aiQuickReply"))}:</strong> ${DB.escapeHTML(payload.answer)}</div>`;
          renderAll();
        } else {
          qaMsg.textContent = "Question sent to Ward Admin. You will be notified when answered.";
        }
      } catch (err) {
        qaMsg.textContent = "Question sent to Ward Admin. You will be notified when answered.";
      } finally {
        if (qaSubmitBtn) qaSubmitBtn.disabled = false;
      }
    });
  }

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
