const translations = {
  en: {
    title: "Migrant Health Card",
    subtitle: "Your Health, Your Right",
    cardOrMobile: "Card Number or Mobile Number",
    userLogin: "Login",
    adminLogin: "Login",
    adminPass: "Admin Password",
    loginWithQR: "Login with QR",
    apply: "Apply for Health Card",
    newReports: "New Reports",
    userTab: "User Login",
    adminTab: "Admin Login",
    success: "Login successful!",
    applySuccess: "Application submitted!",
    error: "Please enter Card Number or Mobile Number.",
    qrAlert: "QR code scanning is not available in this demo.",
    reportAlert: "No new reports at this time."
  },
  hi: {
    title: "प्रवासी स्वास्थ्य कार्ड",
    subtitle: "आपका स्वास्थ्य, आपका अधिकार",
    cardOrMobile: "कार्ड नंबर या मोबाइल नंबर",
    userLogin: "लॉगिन",
    adminLogin: "लॉगिन",
    adminPass: "प्रशासक पासवर्ड",
    loginWithQR: "QR से लॉगिन करें",
    apply: "स्वास्थ्य कार्ड के लिए आवेदन करें",
    newReports: "नई रिपोर्ट्स",
    userTab: "यूज़र लॉगिन",
    adminTab: "प्रशासक लॉगिन",
    success: "लॉगिन सफल!",
    applySuccess: "आवेदन सफलतापूर्वक जमा हुआ!",
    error: "कृपया कार्ड नंबर या मोबाइल नंबर दर्ज करें।",
    qrAlert: "QR कोड स्कैनिंग इस डेमो में उपलब्ध नहीं है।",
    reportAlert: "इस समय कोई नई रिपोर्ट नहीं है।"
  },
  bn: {
    title: "প্রবাশি স্বাস্থ্য কার্ড",
    subtitle: "আপনার স্বাস্থ্য, আপনার অধিকার",
    cardOrMobile: "কার্ড নম্বর বা মোবাইল নম্বর",
    userLogin: "লগইন",
    adminLogin: "লগইন",
    adminPass: "অ্যাডমিন পাসওয়ার্ড",
    loginWithQR: "QR দিয়ে লগইন করুন",
    apply: "স্বাস্থ্য কার্ডের জন্য আবেদন করুন",
    newReports: "নতুন রিপোর্ট",
    userTab: "ইউজার লগইন",
    adminTab: "অ্যাডমিন লগইন",
    success: "লগইন সফল!",
    applySuccess: "আবেদন সফলভাবে জমা হয়েছে!",
    error: "কার্ড নম্বর বা মোবাইল নম্বর লিখুন।",
    qrAlert: "QR কোড স্ক্যানিং এই ডেমোতে নেই।",
    reportAlert: "এই মুহূর্তে কোনো নতুন রিপোর্ট নেই।"
  },
  ur: {
    title: "مہاجر صحت کارڈ",
    subtitle: "آپ کی صحت، آپ کا حق",
    cardOrMobile: "کارڈ نمبر یا موبائل نمبر",
    userLogin: "لاگ ان",
    adminLogin: "لاگ ان",
    adminPass: "ایڈمن پاس ورڈ",
    loginWithQR: "QR سے لاگ ان کریں",
    apply: "صحت کارڈ کے لیے درخواست دیں",
    newReports: "نئی رپورٹس",
    userTab: "یوزر لاگ ان",
    adminTab: "ایڈمن لاگ ان",
    success: "لاگ ان کامیاب!",
    applySuccess: "درخواست کامیابی سے جمع ہو گئی!",
    error: "براہ کرم کارڈ نمبر یا موبائل نمبر درج کریں۔",
    qrAlert: "QR کوڈ اسکیننگ اس ڈیمو میں دستیاب نہیں ہے۔",
    reportAlert: "اس وقت کوئی نئی رپورٹ نہیں ہے۔"
  },
  te: {
    title: "వలసదారుల ఆరోగ్య కార్డ్",
    subtitle: "మీ ఆరోగ్యం, మీ హక్కు",
    cardOrMobile: "కార్డ్ నంబర్ లేదా మొబైల్ నంబర్",
    userLogin: "లాగిన్",
    adminLogin: "లాగిన్",
    adminPass: "అడ్మిన్ పాస్‌వర్డ్",
    loginWithQR: "QRతో లాగిన్ చేయండి",
    apply: "ఆరోగ్య కార్డ్ కోసం దరఖాస్తు చేయండి",
    newReports: "కొత్త నివేదికలు",
    userTab: "వాడుకరి లాగిన్",
    adminTab: "అడ్మిన్ లాగిన్",
    success: "లాగిన్ విజయవంతం!",
    applySuccess: "దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
    error: "దయచేసి కార్డ్ నంబర్ లేదా మొబైల్ నంబర్ నమోదు చేయండి.",
    qrAlert: "QR కోడ్ స్కానింగ్ ఈ డెమోలో లేదు.",
    reportAlert: "ప్రస్తుతం కొత్త నివేదికలు లేవు."
  }
};

const langSelect = document.getElementById('langSelect');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const cardOrMobileLabel = document.getElementById('cardOrMobileLabel');
const userLoginBtn = document.getElementById('userLoginBtn');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminPassLabel = document.getElementById('adminPassLabel');
const qrBtn = document.getElementById('qrBtn');
const applyCard = document.getElementById('applyCard');
const newReports = document.getElementById('newReports');
const userTab = document.getElementById('userTab');
const adminTab = document.getElementById('adminTab');
const userForm = document.getElementById('userForm');
userForm.addEventListener('submit', function(e) {
  e.preventDefault();
  window.location.href = "customer-dashboard.html";
});
const adminForm = document.getElementById('adminForm');
adminForm.addEventListener('submit', function(e) {
  e.preventDefault();
  window.location.href = "dashboard.html";
});

function setLang(lang) {
  const t = translations[lang];
  title.textContent = t.title;
  subtitle.textContent = t.subtitle;
  cardOrMobileLabel.textContent = t.cardOrMobile;
  userLoginBtn.textContent = t.userLogin;
  adminLoginBtn.textContent = t.adminLogin;
  adminPassLabel.textContent = t.adminPass;
  qrBtn.textContent = t.loginWithQR;
  applyCard.textContent = t.apply;
  newReports.textContent = t.newReports;
  userTab.textContent = t.userTab;
  adminTab.textContent = t.adminTab;
}
langSelect.addEventListener('change', e => setLang(e.target.value));
setLang('en');

document.getElementById('userTab').addEventListener('click', function() {
  this.classList.add('active');
  document.getElementById('adminTab').classList.remove('active');
  document.getElementById('userForm').classList.remove('hidden');
  document.getElementById('adminForm').classList.add('hidden');
});

document.getElementById('adminTab').addEventListener('click', function() {
  this.classList.add('active');
  document.getElementById('userTab').classList.remove('active');
  document.getElementById('adminForm').classList.remove('hidden');
  document.getElementById('userForm').classList.add('hidden');
});

userForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const value = document.getElementById('cardOrMobile').value.trim();
  if(value) {
    successMsg.textContent = translations[langSelect.value].success;
    successMsg.classList.remove('hidden');
    errorMsg.classList.add('hidden');
  } else {
    errorMsg.textContent = translations[langSelect.value].error;
    errorMsg.classList.remove('hidden');
    successMsg.classList.add('hidden');
  }
});

adminForm.addEventListener('submit', function(e) {
  e.preventDefault();
  window.location.href = "dashboard.html";
});

qrBtn.addEventListener('click', function() {
  alert(translations[langSelect.value].qrAlert);
});

applyCard.addEventListener('click', function() {
  const name = prompt('Enter your name to apply for the health card:');
  if (name) {
    successMsg.textContent = translations[langSelect.value].applySuccess;
    successMsg.classList.remove('hidden');
    errorMsg.classList.add('hidden');
  }
});

newReports.addEventListener('click', function() {
  alert(translations[langSelect.value].reportAlert);
});

document.getElementById('mainLoginBtn').onclick = function() {
  document.getElementById('loginChoice').classList.remove('hidden');
  document.getElementById('mainLoginBtn').classList.add('hidden');
};

document.getElementById('chooseUserBtn').onclick = function() {
  document.getElementById('userForm').classList.remove('hidden');
  document.getElementById('adminForm').classList.add('hidden');
};

document.getElementById('chooseAdminBtn').onclick = function() {
  document.getElementById('adminForm').classList.remove('hidden');
  document.getElementById('userForm').classList.add('hidden');
  document.getElementById('loginChoiceBtns').style.display = 'none';
  document.getElementById('loginPrompt').textContent = "Please enter your Admin User ID and Password to login.";
};

// Open modal functions
document.getElementById('featuresBtn').onclick = function() {
  document.getElementById('featuresModal').classList.remove('hidden');
};
document.getElementById('noticesBtn').onclick = function() {
  document.getElementById('noticesModal').classList.remove('hidden');
};
document.getElementById('reportsBtn').onclick = function() {
  document.getElementById('reportsModal').classList.remove('hidden');
};
document.getElementById('helpBtn').onclick = function() {
  document.getElementById('helpModal').classList.remove('hidden');
};
// Close modal function
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}
// Optional: close modal when clicking outside
document.querySelectorAll('.modal-bg').forEach(bg => {
  bg.addEventListener('click', function(e) {
    if(e.target === bg) bg.classList.add('hidden');
  });
});
