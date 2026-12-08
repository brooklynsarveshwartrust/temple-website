/* =========================================================================
   SITE CONFIG — the ONE file to edit for day-to-day content.
   No coding knowledge needed: change the text between quotes, save, upload.

   Text that appears in 3 languages is written as { en: "...", hi: "...", mr: "..." }.
   If you leave hi / mr empty, the English text is shown instead.
   ========================================================================= */

window.SITE = {

  /* ---------- Basic details ---------- */
  name: { en: "Brooklyn Sarveshwar Shivalay", hi: "ब्रुकलिन सर्वेश्वर शिवालय", mr: "ब्रुकलिन सर्वेश्वर शिवालय" },
  trust: { en: "Brooklyn Sarveshwar Samiti", hi: "ब्रुकलिन सर्वेश्वर समिति", mr: "ब्रुकलिन सर्वेश्वर समिती" },
  address: {
    en: "Brooklyn Society, Pride World City, Charholi Budruk, Pune – 412105, Maharashtra",
    hi: "ब्रुकलिन सोसाइटी, प्राइड वर्ल्ड सिटी, चर्होली बुद्रुक, पुणे – 412105, महाराष्ट्र",
    mr: "ब्रुकलिन सोसायटी, प्राइड वर्ल्ड सिटी, चऱ्होली बुद्रुक, पुणे – ४१२१०५, महाराष्ट्र"
  },
  email: "admin@sarveshwarshivalaybrooklyn.org",
  // Phone / WhatsApp: digits only with country code, e.g. "919876543210". Leave "" to hide.
  phone: "919811911001",
  whatsapp: "919811911001",
  // Exact temple pin (latitude,longitude) used for the map and the "Directions" button.
  // From https://maps.app.goo.gl/yEe6JQfUGhX3PeJs5
  mapQuery: "18.621663,73.916245",

  /* ---------- Social links (leave "" to hide an icon) ---------- */
  social: {
    youtube: "https://www.youtube.com/@SarveshwarShivalayBrooklyn",
    instagram: "https://www.instagram.com/sarveshwarshivalaybrooklyn",
    facebook: "",
    whatsappChannel: ""
  },

  /* ---------- Darshan & Aarti timings (24-hour "HH:MM", India time) ----------
     open/close = Brooklyn residents (also drives the "Open now / Closed" badge).
     publicOpen/publicClose = non-residents (leave "" to hide that line). */
  sessions: [
    { id: "morning", icon: "🌅", name: { en: "Morning Darshan", hi: "प्रातः दर्शन", mr: "सकाळचे दर्शन" }, open: "06:00", close: "13:00", publicOpen: "06:30", publicClose: "10:00", aarti: "07:00",
      aartiName: { en: "Kakad / Morning Aarti", hi: "प्रातः आरती", mr: "काकड / सकाळची आरती" } },
    { id: "evening", icon: "🪔", name: { en: "Evening Darshan", hi: "सायं दर्शन", mr: "संध्याकाळचे दर्शन" }, open: "16:00", close: "21:00", publicOpen: "18:00", publicClose: "20:30", aarti: "19:30",
      aartiName: { en: "Sandhya Maha Aarti", hi: "संध्या महाआरती", mr: "सायं महाआरती" } }
  ],

  /* ---------- Weekly observances (0 = Sunday … 6 = Saturday) ---------- */
  week: [
    { icon: "☀️", text: { en: "Surya Namaskar & family darshan", hi: "सूर्य नमस्कार व परिवार दर्शन", mr: "सूर्यनमस्कार व कौटुंबिक दर्शन" } },
    { icon: "🔱", text: { en: "Somvar Jalabhishek & Bilva Patra to Mahadev", hi: "सोमवार जलाभिषेक व बिल्वपत्र अर्पण", mr: "सोमवार जलाभिषेक व बेलपत्र अर्पण" } },
    { icon: "🕉️", text: { en: "Ganpati & Kartikeya Puja; Hanuman Chalisa", hi: "गणपति व कार्तिकेय पूजा; हनुमान चालीसा", mr: "गणपती व कार्तिकेय पूजा; हनुमान चालीसा" } },
    { icon: "📿", text: { en: "Vitthal & Guru Smaran", hi: "विट्ठल व गुरु स्मरण", mr: "विठ्ठल व गुरु स्मरण" } },
    { icon: "🙏", text: { en: "Guru Vandana; Datta Bhajan", hi: "गुरु वंदना; दत्त भजन", mr: "गुरुवंदना; दत्त भजन" } },
    { icon: "🦁", text: { en: "Maa Durga Aarti & Kumkum Archana", hi: "माँ दुर्गा आरती व कुमकुम अर्चना", mr: "दुर्गा माता आरती व कुंकुमार्चन" } },
    { icon: "🚩", text: { en: "Hanuman Chalisa · Sundarkand on last Saturday", hi: "हनुमान चालीसा · अंतिम शनिवार सुंदरकांड", mr: "हनुमान चालीसा · शेवटच्या शनिवारी सुंदरकांड" } }
  ],

  /* ---------- Monthly Sundarkand (date is calculated automatically) ---------- */
  sundarkand: {
    startTime: "17:30",
    endTime: "20:30",
    program: [
      { time: "17:30", text: { en: "Sankalp & Hanuman Chalisa", hi: "संकल्प व हनुमान चालीसा", mr: "संकल्प व हनुमान चालीसा" } },
      { time: "18:00", text: { en: "Sampoorna Sundarkand Path", hi: "संपूर्ण सुंदरकांड पाठ", mr: "संपूर्ण सुंदरकांड पाठ" } },
      { time: "19:45", text: { en: "Maha Aarti", hi: "महाआरती", mr: "महाआरती" } },
      { time: "20:00", text: { en: "Mahaprasad for all", hi: "सभी के लिए महाप्रसाद", mr: "सर्वांसाठी महाप्रसाद" } }
    ]
  },

  /* ---------- Festivals & special events ----------
     date: "YYYY-MM-DD", time: "HH:MM" (optional).
     ⚠ Festival dates follow the Hindu calendar and change every year.
       PLEASE CONFIRM each date with the temple Guruji / a Maharashtra panchang before publishing.
     Past events are hidden automatically. */
  festivals: [
    { date: "2026-12-23", time: "18:00", icon: "🙏", name: { en: "Shri Datta Jayanti", hi: "श्री दत्त जयंती", mr: "श्री दत्त जयंती" },
      desc: { en: "", hi: "", mr: "" } },
    { date: "2027-01-14", time: "07:00", icon: "🪁", name: { en: "Makar Sankranti", hi: "मकर संक्रांति", mr: "मकर संक्रांत" },
      desc: { en: "", hi: "", mr: "" } },
    { date: "2027-03-06", time: "06:00", icon: "🔱", featured: true, page: "mahashivratri.html", name: { en: "Maha Shivaratri", hi: "महाशिवरात्रि", mr: "महाशिवरात्री" },
      desc: { en: "Day-long Rudrabhishek, special Shringar, Bhajan Sandhya & four prahar night puja", hi: "दिनभर रुद्राभिषेक, विशेष श्रृंगार, भजन संध्या व चार प्रहर रात्रि पूजा", mr: "दिवसभर रुद्राभिषेक, विशेष शृंगार, भजन संध्या व चार प्रहर रात्रीपूजा" } },
    { date: "2027-03-21", time: "19:00", icon: "🔥", name: { en: "Holika Dahan", hi: "होलिका दहन", mr: "होळी पूजन" },
      desc: { en: "Community Holika puja in the society", hi: "सोसाइटी में सामूहिक होलिका पूजन", mr: "सोसायटीत सामूहिक होळी पूजन" } },
    { date: "2027-04-07", time: "07:00", icon: "🚩", name: { en: "Gudi Padwa · Chaitra Navratri begins", hi: "गुड़ी पड़वा · चैत्र नवरात्रि आरंभ", mr: "गुढीपाडवा · चैत्र नवरात्रारंभ" },
      desc: { en: "Gudi pujan, Panchang shravan & Navratri ghatasthapana", hi: "गुड़ी पूजन, पंचांग श्रवण व घटस्थापना", mr: "गुढी पूजन, पंचांग श्रवण व घटस्थापना" } },
    { date: "2027-04-15", time: "12:00", icon: "🏹", name: { en: "Shri Ram Navami", hi: "श्री राम नवमी", mr: "श्रीराम नवमी" },
      desc: { en: "Ram Janmotsav at noon, palna & prasad", hi: "दोपहर राम जन्मोत्सव, पालना व प्रसाद", mr: "दुपारी रामजन्मोत्सव, पाळणा व प्रसाद" } },
    { date: "2027-04-21", time: "06:00", icon: "🚩", featured: true, name: { en: "Shri Hanuman Jayanti", hi: "श्री हनुमान जयंती", mr: "श्री हनुमान जयंती" },
      desc: { en: "Sunrise Janmotsav puja, Sampoorna Sundarkand, Maha Aarti & Bhandara", hi: "सूर्योदय जन्मोत्सव पूजा, संपूर्ण सुंदरकांड, महाआरती व भंडारा", mr: "सूर्योदयी जन्मोत्सव पूजा, संपूर्ण सुंदरकांड, महाआरती व भंडारा" } },
    { date: "2027-09-04", time: "10:00", icon: '<img class="icon-img" src="images/ganpati-icon.png" alt="">', featured: true, name: { en: "Ganesh Chaturthi", hi: "गणेश चतुर्थी", mr: "श्री गणेश चतुर्थी" },
      desc: { en: "Community Ganpati Sthapana, daily aarti & cultural evenings", hi: "सामूहिक गणपति स्थापना, नित्य आरती व सांस्कृतिक संध्या", mr: "सार्वजनिक गणपती स्थापना, रोजची आरती व सांस्कृतिक कार्यक्रम" } },
    { date: "2027-09-30", time: "08:00", icon: "🦁", featured: true, name: { en: "Sharad Navratri begins", hi: "शारदीय नवरात्रि आरंभ", mr: "शारदीय नवरात्रारंभ" },
      desc: { en: "Ghatasthapana, nine-day Devi puja, Ashtami Havan & Kanya Pujan", hi: "घटस्थापना, नौ दिन देवी पूजा, अष्टमी हवन व कन्या पूजन", mr: "घटस्थापना, नऊ दिवस देवी पूजा, अष्टमी होम व कन्या पूजन" } },
    { date: "2027-10-09", time: "18:00", icon: "🏹", name: { en: "Dussehra", hi: "दशहरा", mr: "दसरा" },
      desc: { en: "Shami & Apta puja, Seemollanghan", hi: "शमी व आपटा पूजन, सीमोल्लंघन", mr: "शमी व आपट्याची पूजा, सीमोल्लंघन" } },
    { date: "2027-10-29", time: "19:00", icon: "🪔", featured: true, name: { en: "Diwali · Lakshmi Pujan", hi: "दीपावली · लक्ष्मी पूजन", mr: "दिवाळी · लक्ष्मीपूजन" },
      desc: { en: "Deepotsav — 1,008 diyas around the Shivalay", hi: "दीपोत्सव — शिवालय में 1,008 दीप", mr: "दीपोत्सव — शिवालयाभोवती १,००८ दिवे" } }
  ],

  /* ---------- Announcements (scrolling ticker on every page) ---------- */
  announcements: [
    { text: { en: "🚩 Monthly Shri Hanuman Ji Sundarkand Path — {sundarkand} · 5:30 PM onwards, followed by Maha Aarti & Mahaprasad 🙏",
              hi: "🚩 मासिक श्री हनुमान जी सुंदरकांड पाठ — {sundarkand} · सायं 5:30 से, तत्पश्चात महाआरती व महाप्रसाद 🙏",
              mr: "🚩 मासिक श्री हनुमान सुंदरकांड पाठ — {sundarkand} · सायं ५:३० पासून, त्यानंतर महाआरती व महाप्रसाद 🙏" } },
    { text: { en: "🌸 Seva Samiti registrations are open for Brooklyn Society residents", hi: "🌸 ब्रुकलिन सोसाइटी निवासियों के लिए सेवा समिति पंजीकरण शुरू", mr: "🌸 ब्रुकलिन सोसायटीतील रहिवाशांसाठी सेवा समिती नोंदणी सुरू" }, link: "seva.html" },
    { text: { en: "🔔 Sponsor Sundarkand Prasad or floral Shringar for your family's special day", hi: "🔔 अपने परिवार के विशेष दिन पर सुंदरकांड प्रसाद या पुष्प श्रृंगार प्रायोजित करें", mr: "🔔 आपल्या कुटुंबाच्या खास दिवशी सुंदरकांड प्रसाद किंवा पुष्प शृंगार प्रायोजित करा" }, link: "booking.html#seva-pick" },
    { text: { en: "🔱 Maha Shivaratri — Saturday, 6 March 2027 · Seva, contribution & volunteering details", hi: "🔱 महाशिवरात्रि — शनिवार, 6 मार्च 2027 · सेवा, सहयोग व स्वयंसेवा की जानकारी", mr: "🔱 महाशिवरात्री — शनिवार, ६ मार्च २०२७ · सेवा, योगदान व स्वयंसेवेची माहिती" }, link: "mahashivratri.html" }
  ],

  /* ---------- Google Drive photo albums ----------
     Paste a shared Drive folder link ("Anyone with the link can view"). Leave url "" to hide. */
  albums: [
    { icon: "🌸", url: "https://drive.google.com/drive/folders/14iEEKV5R4OUpKdEFKMV7LgLl29nm6s8_?usp=sharing",
      name: { en: "Daily Shringar Archive", hi: "दैनिक श्रृंगार संग्रह", mr: "दैनंदिन शृंगार संग्रह" },
      desc: { en: "Every day's darshan photo", hi: "प्रतिदिन के दर्शन चित्र", mr: "रोजच्या दर्शनाचे फोटो" } },
    { icon: "🎉", url: "", name: { en: "Festival Albums", hi: "उत्सव एल्बम", mr: "उत्सव अल्बम" },
      desc: { en: "Shivaratri, Ganeshotsav, Navratri…", hi: "शिवरात्रि, गणेशोत्सव, नवरात्रि…", mr: "शिवरात्री, गणेशोत्सव, नवरात्र…" } },
    { icon: "🚩", url: "", name: { en: "Sundarkand Gatherings", hi: "सुंदरकांड सत्संग", mr: "सुंदरकांड सत्संग" },
      desc: { en: "Monthly path photos", hi: "मासिक पाठ के चित्र", mr: "मासिक पाठाचे फोटो" } },
    { icon: "🧱", url: "", name: { en: "Construction & Pran Pratishtha", hi: "निर्माण व प्राण प्रतिष्ठा", mr: "बांधकाम व प्राणप्रतिष्ठा" },
      desc: { en: "How our Shivalay was built", hi: "हमारा शिवालय कैसे बना", mr: "आपले शिवालय कसे उभे राहिले" } }
  ],

  /* ---------- Gallery photos (files in /images). cat = temple | shringar | festival | community ---------- */
  gallery: [
    { src: "images/gallery-temple-1.jpg", cat: "temple", caption: { en: "The Shikhar at sunrise", hi: "सूर्योदय में शिखर", mr: "सूर्योदयातील शिखर" } },
    { src: "images/gallery-shringar-1.jpg", cat: "shringar", caption: { en: "Shravan Somvar Shringar", hi: "श्रावण सोमवार श्रृंगार", mr: "श्रावण सोमवार शृंगार" } },
    { src: "images/gallery-festival-1.jpg", cat: "festival", caption: { en: "Maha Shivaratri", hi: "महाशिवरात्रि", mr: "महाशिवरात्री" } },
    { src: "images/gallery-community-1.jpg", cat: "community", caption: { en: "Monthly Sundarkand Path", hi: "मासिक सुंदरकांड पाठ", mr: "मासिक सुंदरकांड पाठ" } },
    { src: "images/gallery-temple-2.jpg", cat: "temple", caption: { en: "The Mandap", hi: "मंडप", mr: "मंडप" } },
    { src: "images/gallery-shringar-2.jpg", cat: "shringar", caption: { en: "Pradosh Shringar", hi: "प्रदोष श्रृंगार", mr: "प्रदोष शृंगार" } },
    { src: "images/gallery-festival-2.jpg", cat: "festival", caption: { en: "Ganeshotsav", hi: "गणेशोत्सव", mr: "गणेशोत्सव" } },
    { src: "images/gallery-community-2.jpg", cat: "community", caption: { en: "Mahaprasad seva", hi: "महाप्रसाद सेवा", mr: "महाप्रसाद सेवा" } },
    { src: "images/gallery-temple-3.jpg", cat: "temple", caption: { en: "Temple entrance", hi: "मंदिर प्रवेश द्वार", mr: "मंदिराचे प्रवेशद्वार" } },
    { src: "images/gallery-shringar-3.jpg", cat: "shringar", caption: { en: "Festival Shringar", hi: "उत्सव श्रृंगार", mr: "उत्सव शृंगार" } },
    { src: "images/gallery-festival-3.jpg", cat: "festival", caption: { en: "Navratri Garba", hi: "नवरात्रि गरबा", mr: "नवरात्र गरबा" } },
    { src: "images/gallery-community-3.jpg", cat: "community", caption: { en: "Bhajan Sandhya", hi: "भजन संध्या", mr: "भजन संध्या" } }
  ],

  /* ---------- Videos ----------
     Paste only the YouTube video ID — the part after "v=" in the link.
     Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ  →  id: "dQw4w9WgXcQ"
     Leave id "" to show a "coming soon" tile. The first video is the featured one. */
  videos: [
    { id: "", title: { en: "Shri Hanuman Ji Sundarkand Path & Maha Aarti", hi: "श्री हनुमान जी सुंदरकांड पाठ व महाआरती", mr: "श्री हनुमान सुंदरकांड पाठ व महाआरती" },
      desc: { en: "Recorded live at the Shivalay", hi: "शिवालय में सीधा रिकॉर्ड", mr: "शिवालयात थेट चित्रित" } },
    { id: "", title: { en: "Shri Sarveshwar Mahadev Rudrabhishek", hi: "श्री सर्वेश्वर महादेव रुद्राभिषेक", mr: "श्री सर्वेश्वर महादेव रुद्राभिषेक" },
      desc: { en: "Somvar Abhishek & Vedic chanting", hi: "सोमवार अभिषेक व वैदिक मंत्रोच्चार", mr: "सोमवार अभिषेक व वेदमंत्र पठण" } },
    { id: "", title: { en: "Pran Pratishtha Mahotsav", hi: "प्राण प्रतिष्ठा महोत्सव", mr: "प्राणप्रतिष्ठा महोत्सव" },
      desc: { en: "The day our deities were consecrated", hi: "जिस दिन देव प्रतिष्ठित हुए", mr: "देवतांच्या प्रतिष्ठापनेचा दिवस" } },
    { id: "", title: { en: "Bhajan Sandhya", hi: "भजन संध्या", mr: "भजन संध्या" },
      desc: { en: "Community bhajans on festival evenings", hi: "उत्सव संध्या पर सामूहिक भजन", mr: "उत्सवाच्या संध्याकाळी सामूहिक भजन" } }
  ],
  // Optional: a live-stream link (YouTube Live, Instagram Live…). Leave "" to hide the live banner.
  liveUrl: "",

  /* ---------- Donations ---------- */
  donation: {
    // UPI ID such as "brooklynsamiti@sbi". Leave "" until it is ready. (Only the UPI scanner is shown — no bank details.)
    upiId: "eazypay.UEPS2ZPJ9FENC8H@icici",
    upiName: "Brooklyn Sarveshwar Samiti",
    // Set to true once the Samiti has 80G approval, to show the tax-benefit note.
    has80G: false
  },

  /* ---------- Samiti members (members.html) ----------
     Type each person's name between the quotes. role: "president" | "secretary" | "treasurer" | "member".
     photo (optional): a file in /images, e.g. "images/member-president.jpg". Leave "" to show the Om emblem. */
  members: [
    { role: "president", name: "Mr. Ashok Shinde", photo: "" },
    { role: "secretary", name: "Mr. Priytam Shukla", photo: "" },
    { role: "treasurer", name: "Mr. Bharat Bushan Koul", photo: "" },
    { role: "member", name: "Mrs. Alka Singh", photo: "" },
    { role: "member", name: "Mr. Arunendra Chaturvedi", photo: "" },
    { role: "member", name: "Mr. Bhavani Sharan Singh", photo: "" },
    { role: "member", name: "Mrs. Dipti Mandar Kulkarni", photo: "" },
    { role: "member", name: "Mr. Krishna Kumar Jaiswal", photo: "" },
    { role: "member", name: "Mrs. Mallika Mishra", photo: "" },
    { role: "member", name: "Mrs. Nitu Singh", photo: "" },
    { role: "member", name: "Mr. Ravendra Singh Karwal", photo: "" },
    { role: "member", name: "Mr. Sanjay Singh Chauhan", photo: "" },
    { role: "member", name: "Mr. Sunil R Poptani", photo: "" },
    { role: "member", name: "Mr. Umesh Chandra Rai", photo: "" },
    { role: "member", name: "Mr. Vijay Jaisingh Pawar", photo: "" }
  ],

  /* ---------- Visitor counter (GoatCounter, free) ----------
     The code chosen at goatcounter.com/signup, e.g. "sarveshwarshivalay" for
     sarveshwarshivalay.goatcounter.com. Leave "" to switch counting off.
     The footer count needs: GoatCounter ▸ Settings ▸ "Allow adding visitor counts on your website". */
  goatcounter: "sarveshwarshivalay",

  /* ---------- Puja booking & sponsorship (booking.html) ----------
     scriptUrl: the Google Apps Script "Web app" link for the "Shivalay Bookings" Google Sheet
     (see temple-plans/SETUP-GOOGLE-SHEET.md). While it is "", the page asks devotees to book on WhatsApp.
     Slot rules, blocked dates and the booking window (7 days Abhishek/Shringar, 30 days Prasad) are controlled by the Google Sheet. */
  booking: {
    scriptUrl: "https://script.google.com/macros/s/AKfycbwKEyLeU7GAFKXlaX7l3OsYgp1cx70nI_ZDnBy05VBBLI7zAcb9lkSnyDwJwyvS-hdU/exec",
    dakshina: { en: "As per Samiti — paid at the temple", hi: "समिति अनुसार — मंदिर में भुगतान", mr: "समितीनुसार — मंदिरात भरणा" }
  },

  /* Samagri the family brings for Mahabhishek (shown on the booking page). Edit freely. */
  samagri: [
    { en: "Milk (1 litre)", hi: "दूध (1 लीटर)", mr: "दूध (१ लिटर)" },
    { en: "Curd", hi: "दही", mr: "दही" },
    { en: "Ghee", hi: "घी", mr: "तूप" },
    { en: "Honey", hi: "शहद", mr: "मध" },
    { en: "Sugar", hi: "शक्कर", mr: "साखर" },
    { en: "Gangajal", hi: "गंगाजल", mr: "गंगाजल" },
    { en: "Bilva patra (bel leaves)", hi: "बिल्वपत्र", mr: "बेलपत्र" },
    { en: "Flowers & garland", hi: "पुष्प व माला", mr: "फुले व हार" },
    { en: "Fruits", hi: "फल", mr: "फळे" },
    { en: "Coconut", hi: "नारियल", mr: "नारळ" },
    { en: "Agarbatti & camphor", hi: "अगरबत्ती व कपूर", mr: "अगरबत्ती व कापूर" },
    { en: "Sweets for naivedya", hi: "नैवेद्य हेतु मिठाई", mr: "नैवेद्यासाठी मिठाई" }
  ],

  /* ---------- Temple needs (Donate page) ----------
     "code" must match the Code column in the Google Sheet's "Temple Needs" tab.
     Whether an item is still needed or already sponsored is set in that Sheet. */
  needs: [
    { code: "cctv", cat: "safety", icon: "📹", name: { en: "CCTV cameras with recorder", hi: "रिकॉर्डर सहित CCTV कैमरे", mr: "रेकॉर्डरसह CCTV कॅमेरे" } },
    { code: "fire", cat: "safety", icon: "🧯", name: { en: "Fire extinguishers", hi: "अग्निशामक यंत्र", mr: "अग्निशामक यंत्रे" } },
    { code: "firstaid", cat: "safety", icon: "🩹", name: { en: "First-aid kit", hi: "प्राथमिक चिकित्सा किट", mr: "प्रथमोपचार पेटी" } },
    { code: "hundi", cat: "safety", icon: "🔒", name: { en: "Donation box (hundi) with lock", hi: "ताले सहित दानपेटी", mr: "कुलूपबंद दानपेटी" } },
    { code: "benches", cat: "comfort", icon: "🪑", name: { en: "Benches for elders", hi: "बुज़ुर्गों के लिए बेंच", mr: "ज्येष्ठांसाठी बाक" } },
    { code: "fans", cat: "comfort", icon: "🌀", name: { en: "Ceiling / wall fans", hi: "छत / दीवार पंखे", mr: "छताचे / भिंतीवरील पंखे" } },
    { code: "ro", cat: "comfort", icon: "🚰", name: { en: "Drinking water purifier (RO) with cooler", hi: "कूलर सहित पेयजल शुद्धिकरण (RO)", mr: "कूलरसह पिण्याच्या पाण्याचे शुद्धीकरण (RO)" } },
    { code: "shoes", cat: "comfort", icon: "👟", name: { en: "Shoe stand / footwear rack", hi: "जूता स्टैंड", mr: "चपला स्टँड" } },
    { code: "durries", cat: "comfort", icon: "🧶", name: { en: "Durries / mats for sitting", hi: "बैठने के लिए दरी / चटाई", mr: "बसण्यासाठी सतरंजी / चटई" } },
    { code: "canopy", cat: "comfort", icon: "⛱️", name: { en: "Shade / canopy over entrance or seating", hi: "प्रवेश या बैठक पर छाया / शामियाना", mr: "प्रवेशद्वार किंवा बैठकीवर छत / मांडव" } },
    { code: "music", cat: "sound", icon: "🔊", name: { en: "Music system with speakers and microphones", hi: "स्पीकर व माइक सहित म्यूज़िक सिस्टम", mr: "स्पीकर व माइकसह म्युझिक सिस्टम" } },
    { code: "led", cat: "sound", icon: "💡", name: { en: "LED lighting for mandap and shikhar", hi: "मंडप व शिखर के लिए LED प्रकाश", mr: "मंडप व शिखरासाठी LED प्रकाशयोजना" } },
    { code: "festlights", cat: "sound", icon: "✨", name: { en: "Decorative festival lighting", hi: "उत्सव की सजावटी रोशनी", mr: "उत्सवासाठी सजावटी रोषणाई" } },
    { code: "inverter", cat: "sound", icon: "🔋", name: { en: "Inverter / power backup", hi: "इन्वर्टर / पावर बैकअप", mr: "इन्व्हर्टर / पॉवर बॅकअप" } },
    { code: "bells", cat: "puja", icon: "🔔", name: { en: "Large brass bells", hi: "पीतल के बड़े घंटे", mr: "पितळेच्या मोठ्या घंटा" } },
    { code: "kalash", cat: "puja", icon: "🏺", name: { en: "Brass / copper kalash and abhishek vessels", hi: "पीतल / तांबे के कलश व अभिषेक पात्र", mr: "पितळ / तांब्याचे कलश व अभिषेक पात्रे" } },
    { code: "thali", cat: "puja", icon: "🪔", name: { en: "Aarti thalis and diya stands", hi: "आरती थाली व दीप स्टैंड", mr: "आरतीची ताटे व समई" } },
    { code: "mukut", cat: "puja", icon: "👑", name: { en: "Silver mukut / ornaments for the deities", hi: "देवताओं के लिए चाँदी का मुकुट / आभूषण", mr: "देवतांसाठी चांदीचा मुकुट / अलंकार" } },
    { code: "vastra", cat: "puja", icon: "🧣", name: { en: "Vastra sets for the deities", hi: "देवताओं के वस्त्र", mr: "देवतांची वस्त्रे" } },
    { code: "cleaning", cat: "upkeep", icon: "🧹", name: { en: "Cleaning equipment", hi: "सफ़ाई उपकरण", mr: "स्वच्छतेची साधने" } },
    { code: "cupboard", cat: "upkeep", icon: "🗄️", name: { en: "Storage cupboard for puja samagri", hi: "पूजा सामग्री हेतु अलमारी", mr: "पूजा साहित्यासाठी कपाट" } },
    { code: "notice", cat: "upkeep", icon: "📌", name: { en: "Notice board", hi: "सूचना पट", mr: "सूचना फलक" } },
    { code: "livekit", cat: "media", icon: "🎥", name: { en: "Camera / tripod and mic for YouTube live", hi: "YouTube लाइव हेतु कैमरा / ट्राइपॉड व माइक", mr: "YouTube लाइव्हसाठी कॅमेरा / ट्रायपॉड व माइक" } },
    { code: "tv", cat: "media", icon: "📺", name: { en: "TV screen at the entrance", hi: "प्रवेश द्वार पर TV स्क्रीन", mr: "प्रवेशद्वारावर TV स्क्रीन" } }
  ],

  /* ---------- Seva Samiti registration ----------
     The Samiti's Google Form (its answers are saved in the Form's linked Google Sheet).
     Paste the form's normal link ending in /viewform. */
  seva: {
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScCHWekrAeb97YitKpHxojbgT7mi2muznLiE99AbiCaRpiWag/viewform"
  }
};
