// ==========================================
// Sahayogee App Logic & Database Controller
// ==========================================

// Sri Lanka Administrative Divisions Dataset
const SRI_LANKA_DATA = {
    "බස්නාහිර": { // Western
        "කොළඹ": ["කොළඹ", "කඩුවෙල", "මහරගම", "කැස්බෑව", "රත්මලාන", "දෙහිවල", "හංවැල්ල", "හෝමාගම", "කොලොන්නාව", "ශ්‍රී ජයවර්ධනපුර කෝට්ටේ", "මොරටුව", "පද්මුක්ක"],
        "ගම්පහ": ["ගම්පහ", "මිනුවන්ගොඩ", "මීරිගම", "අත්තනගල්ල", "මහර", "ජා-ඇල", "කටාන", "කැළණිය", "බියගම", "දොම්පේ", "දිවුලපිටිය", "වත්තල"],
        "කළුතර": ["කළුතර", "පාණදුර", "හොරණ", "බණ්ඩාරගම", "මතුගම", "බුලත්සිංහල", "අගලවත්ත", "වලල්ලාවිට", "පාලින්දනුවර", "දොඩංගොඩ", "මිල්නිය", "බේරුවල"]
    },
    "මධ්‍යම": { // Central
        "මහනුවර": ["මහනුවර", "හාරිස්පත්තුව", "කුණ්ඩසාලේ", "පාතදුම්බර", "උඩුදුම්බර", "මිනිපේ", "පන්විල", "නාවලපිටිය", "ගඟඉහළ කෝරළේ", "ගම්පොල"],
        "මාතලේ": ["මාතලේ", "දඹුල්ල", "ගලේවෙල", "නාඋල", "යටවත්ත", "පල්ලේපොල", "අඹන්ගඟ කෝරළේ", "ලග්ගල පල්ලේගම", "විල්ගමුව"],
        "නුවරඑළිය": ["නුවරඑළිය", "කොත්මලේ", "හඟුරන්කේත", "වලපනේ", "අඹේගමුව"]
    },
    "දකුණ": { // Southern
        "ගාල්ල": ["ගාල්ල", "කරන්දෙනිය", "අම්බලන්ගොඩ", "ඇල්පිටිය", "බද්දේගම", "හබරාදුව", "හික්කඩුව", "ඉමදූව", "නියාගම", "නෙලුව", "තවලම", "යක්කලමුල්ල"],
        "මාතර": ["මාතර", "වැලිගම", "දෙවිනුවර", "දික්වැල්ල", "හක්මන", "කඹුරුපිටිය", "මුලටියන", "පස්ගොඩ", "අතුරලිය", "තිහගොඩ", "වැලිපිටිය"],
        "හම්බන්තොට": ["හම්බන්තොට", "තංගල්ල", "තිස්සමහාරාමය", "අම්බලන්තොට", "අඟුණකොළපැලැස්ස", "බෙලිඅත්ත", "ලුණුගම්වෙහෙර", "සූරියවැව", "කටුවන", "වීරකැටිය"]
    },
    "වයඹ": { // North Western
        "කුරුණෑගල": ["කුරුණෑගල", "කුලියාපිටිය", "වාරියපොල", "නිකවැරටිය", "පඬුවස්නුවර", "ගල්ගමුව", "පොල්ගහවෙල", "අලව්ව", "මාවතගම", "ඉබ්බාගමුව", "රීඩිගම"],
        "පුත්තලම": ["පුත්තලම", "හලාවත", "ආණමඩුව", "මහවැව", "ආරච්චිකට්ටුව", "වෙන්නප්පුව", "කල්පිටිය", "නොච්චියාගම", "කරුවලගස්වැව", "වනතාවිල්ලුව"]
    },
    "උතුරු මැද": { // North Central
        "අනුරාධපුර": ["අනුරාධපුර", "මිහින්තලේ", "නොච්චියාගම", "තඹුත්තේගම", "කැබිතිගොල්ලෑව", "මැදවච්චිය", "පදවිය", "ගල්නෑව", "කහටගස්දිගිලිය", "කැකිරාව"],
        "පොළොන්නරුව": ["පොළොන්නරුව", "තමන්කඩුව", "හිඟුරක්ගොඩ", "මැදිරිගිරිය", "වැලිකන්ද", "දිඹුලාගල", "ලංකාපුර"]
    },
    "ඌව": { // Uva
        "බදුල්ල": ["බදුල්ල", "බණ්ඩාරවෙල", "හාලිඇල", "වැලිමඩ", "ඇල්ල", "දියතලාව", "මහියංගනය", "පස්සර", "හල්දුම්මුල්ල", "මීගහකිවුල"],
        "මොණරාගල": ["මොණරාගල", "වැල්ලවාය", "බිබිල", "බුත්තල", "කතරගම", "තණමල්විල", "සියඹලාණ්ඩුව", "මඩුල්ල"]
    },
    "සබරගමුව": { // Sabaragamuwa
        "රත්නපුර": ["රත්නපුර", "බලන්ගොඩ", "ඇඹිලිපිටිය", "පැල්මඩුල්ල", "කහවත්ත", "කුරුවිට", "ඇහැලියගොඩ", "අයගම", "කලවාන", "කොලොන්න", "වැලිගෙපොල"],
        "කෑගල්ල": ["කෑගල්ල", "මාවනැල්ල", "රඹුක්කන", "රුවන්වැල්ල", "දෙහිඕවිට", "යටියන්තොට", "දැරණියගල", "අරණායක", "ගලිගමුව", "වරකාපොල"]
    },
    "උතුර": { // Northern
        "යාපනය": ["යාපනය", "නල්ලූර්", "චාවකච්චේරිය", "පේදුරුතුඩුව", "කෝපායි", "වැල්වැටිතුරේ"],
        "කිලිනොච්චිය": ["කරච්චි", "පූනගරී", "පච්චිලෙයිපල්ලි"],
        "මන්නාරම": ["මන්නාරම", "මඩු", "නානාට්ටන්", "මුසලි"],
        "වවුනියාව": ["වවුනියාව", "වවුනියාව උතුර", "වවුනියාව දකුණ"],
        "මුලතිව්": ["මුහුදුබඩපත්තුව", "පුදුකුඩිඉරිප්පු", "තුනුක්කායි"]
    },
    "නැගෙනහිර": { // Eastern
        "ත්‍රිකුණාමලය": ["ත්‍රිකුණාමලය", "කන්තලේ", "කින්නියා", "මූතූර්", "සේරුවිල", "පදවි ශ්‍රී පුර"],
        "මඩකලපුව": ["මඩකලපුව", "එරාවුර්", "කාත්තන්කුඩි", "වාලච්චේනයි"],
        "අම්පාර": ["අම්පාර", "කල්මුණේ", "සයින්දමරුතු", "අක්කරපත්තුව", "තිරුක්කෝවිල්", "දමන", "උහන", "ලහූගල", "මහඔය"]
    }
};

// Global App State
let members = [];
let loans = [];
let transactions = [];
let loggedInMember = null;

// Initial Seeding / Loading from LocalStorage
window.onload = function() {
    loadData();
    populateProvinces();
    updateDashboardUI();
    
    // Set theme
    const savedTheme = localStorage.getItem('sahayogee_theme') || 'dark';
    setTheme(savedTheme);
};

// Load state from local storage or set mock data
function loadData() {
    const localMembers = localStorage.getItem('sahayogee_members');
    const localLoans = localStorage.getItem('sahayogee_loans');
    const localTx = localStorage.getItem('sahayogee_transactions');
    
    if (localMembers && localLoans && localTx) {
        members = JSON.parse(localMembers);
        loans = JSON.parse(localLoans);
        transactions = JSON.parse(localTx);
    } else {
        // Seed initial mock data so the app looks populated and alive
        members = [
            {
                id: "SH-0001",
                name: "නිමල් පෙරේරා",
                nic: "901234567V",
                phone: "0771234567",
                monthlyFee: 500,
                address: "අංක 12, ගුණසේකර මාවත, කළුතර.",
                province: "බස්නාහිර",
                district: "කළුතර",
                ds: "කළුතර",
                gn: "කළුතර උතුර - 720",
                status: "approved",
                savings: 2500,
                activeLoanBalance: 0
            },
            {
                id: "SH-0002",
                name: "සෝමලතා ද සිල්වා",
                nic: "855678123V",
                phone: "0719876543",
                monthlyFee: 1000,
                address: "අංක 45/බී, කටුකුරුන්ද, කළුතර.",
                province: "බස්නාහිර",
                district: "කළුතර",
                ds: "කළුතර",
                gn: "කටුකුරුන්ද - 722",
                status: "approved",
                savings: 4000,
                activeLoanBalance: 500
            },
            {
                id: "SH-0003",
                name: "සුනිල් ධර්මසේන",
                nic: "199321456789",
                phone: "0785556677",
                monthlyFee: 500,
                address: "විහාර පාර, පාණදුර.",
                province: "බස්නාහිර",
                district: "කළුතර",
                ds: "පාණදුර",
                gn: "පාණදුර බටහිර",
                status: "pending",
                savings: 0,
                activeLoanBalance: 0
            }
        ];

        loans = [
            {
                id: "LN-0001",
                memberId: "SH-0002",
                memberName: "සෝමලතා ද සිල්වා",
                type: "reload",
                amount: 500,
                details: "0719876543 (Mobitel)",
                status: "approved",
                date: "2026-05-18 10:15"
            }
        ];

        transactions = [
            {
                date: "2026-05-15 09:00",
                memberName: "නිමල් පෙරේරා",
                type: "deposit",
                amount: 2500,
                status: "completed"
            },
            {
                date: "2026-05-16 11:30",
                memberName: "සෝමලතා ද සිල්වා",
                type: "deposit",
                amount: 4500,
                status: "completed"
            },
            {
                date: "2026-05-18 10:15",
                memberName: "සෝමලතා ද සිල්වා",
                type: "loan_disbursed",
                amount: 500,
                status: "completed"
            }
        ];
        
        saveData();
    }
}

// Save state to LocalStorage
function saveData() {
    localStorage.setItem('sahayogee_members', JSON.stringify(members));
    localStorage.setItem('sahayogee_loans', JSON.stringify(loans));
    localStorage.setItem('sahayogee_transactions', JSON.stringify(transactions));
}

// Tab Switching
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.menu-item').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById('sec' + tabId.charAt(0).toUpperCase() + tabId.slice(1)).classList.add('active');
    
    // Find matching button id
    const btnId = 'tabBtn' + tabId.charAt(0).toUpperCase() + tabId.slice(1);
    const btn = document.getElementById(btnId);
    if (btn) btn.classList.add('active');
    
    if (tabId === 'admin') {
        renderAdminDashboard();
    } else if (tabId === 'member' && loggedInMember) {
        renderMemberPortalDashboard();
    }
}

// Admin Subtab switching
function switchAdminTab(subTabId) {
    document.getElementById('subAdminMembers').style.display = subTabId === 'members' ? 'block' : 'none';
    document.getElementById('subAdminLoans').style.display = subTabId === 'loans' ? 'block' : 'none';
    
    document.getElementById('btnAdminTabMembers').classList.toggle('active', subTabId === 'members');
    document.getElementById('btnAdminTabLoans').classList.toggle('active', subTabId === 'loans');
    
    if (subTabId === 'members') {
        renderAdminMembersTab();
    } else {
        renderAdminLoansTab();
    }
}

// Theme management
function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('sahayogee_theme', theme);
    
    document.getElementById('themeBtnDark').classList.toggle('active', theme === 'dark');
    document.getElementById('themeBtnLight').classList.toggle('active', theme === 'light');
}

// Populate Province Dropdown
function populateProvinces() {
    const provinceSelect = document.getElementById('regProvince');
    provinceSelect.innerHTML = '<option value="">පළාත තෝරන්න</option>';
    
    Object.keys(SRI_LANKA_DATA).forEach(province => {
        const option = document.createElement('option');
        option.value = province;
        option.textContent = province;
        provinceSelect.appendChild(option);
    });
}

// Populate District Dropdown
function populateDistricts() {
    const province = document.getElementById('regProvince').value;
    const districtSelect = document.getElementById('regDistrict');
    const dsSelect = document.getElementById('regDS');
    
    districtSelect.innerHTML = '<option value="">දිස්ත්‍රික්කය තෝරන්න</option>';
    dsSelect.innerHTML = '<option value="">දිස්ත්‍රික්කය මුලින් තෝරන්න</option>';
    
    if (!province) return;
    
    Object.keys(SRI_LANKA_DATA[province]).forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtSelect.appendChild(option);
    });
}

// Populate DS Dropdown
function populateDS() {
    const province = document.getElementById('regProvince').value;
    const district = document.getElementById('regDistrict').value;
    const dsSelect = document.getElementById('regDS');
    
    dsSelect.innerHTML = '<option value="">ප්‍රාදේශීය ලේකම් කොට්ඨාසය තෝරන්න</option>';
    
    if (!province || !district) return;
    
    SRI_LANKA_DATA[province][district].forEach(ds => {
        const option = document.createElement('option');
        option.value = ds;
        option.textContent = ds;
        dsSelect.appendChild(option);
    });
    
    // Add "Other" option
    const otherOption = document.createElement('option');
    otherOption.value = "other";
    otherOption.textContent = "වෙනත් (දේශීයව ඇතුළත් කරන්න)";
    dsSelect.appendChild(otherOption);
}

// Render Public Dashboard Overview
function updateDashboardUI() {
    // Total savings sum in approved members
    const totalSavings = members
        .filter(m => m.status === 'approved')
        .reduce((sum, m) => sum + m.savings, 0);
        
    // Total outstanding loans
    const totalLoans = loans
        .filter(l => l.status === 'approved')
        .reduce((sum, l) => sum + l.amount, 0);
        
    // Count active approved members
    const activeMembersCount = members.filter(m => m.status === 'approved').length;
    
    document.getElementById('lblTotalFund').textContent = `LKR ${totalSavings.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    document.getElementById('lblActiveMembers').textContent = activeMembersCount;
    document.getElementById('lblActiveLoans').textContent = `LKR ${totalLoans.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    
    // Render recent transactions table (limit to 5)
    const tbl = document.getElementById('tblRecentTransactions');
    tbl.innerHTML = '';
    
    const sortedTx = [...transactions].reverse().slice(0, 5);
    
    if (sortedTx.length === 0) {
        tbl.innerHTML = '<tr><td colspan="5" class="text-center">තවමත් ගනුදෙනු සිදුකර නොමැත.</td></tr>';
        return;
    }
    
    sortedTx.forEach(tx => {
        let typeText = '';
        let badgeClass = 'badge-success';
        if (tx.type === 'deposit') {
            typeText = 'සාමාජික ඉතුරුම් තැන්පතුව';
            badgeClass = 'badge-success';
        } else if (tx.type === 'loan_disbursed') {
            typeText = 'බිල්පත් ණය නිකුත් කිරීම';
            badgeClass = 'badge-warning';
        } else if (tx.type === 'repayment') {
            typeText = 'ණය පියවීම් ගෙවීම';
            badgeClass = 'badge-success';
        }
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${tx.date}</td>
            <td><strong>${tx.memberName}</strong></td>
            <td>${typeText}</td>
            <td>LKR ${tx.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
            <td><span class="badge ${badgeClass}">${tx.status}</span></td>
        `;
        tbl.appendChild(tr);
    });
}

// Format Date Utility
function getFormattedDate() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// Member Registration Trigger
function registerMember(event) {
    event.preventDefault();
    
    const name = document.getElementById('regName').value.trim();
    const nic = document.getElementById('regNic').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const monthlyFee = parseInt(document.getElementById('regMonthlyFee').value);
    const address = document.getElementById('regAddress').value.trim();
    const province = document.getElementById('regProvince').value;
    const district = document.getElementById('regDistrict').value;
    let ds = document.getElementById('regDS').value;
    const gn = document.getElementById('regGN').value.trim();
    
    if (ds === "other") {
        const customDs = prompt("ප්‍රාදේශීය ලේකම් කොට්ඨාසයේ නම ඇතුළත් කරන්න:");
        if (customDs) {
            ds = customDs.trim();
        } else {
            alert("කරුණාකර ප්‍රාදේශීය ලේකම් කොට්ඨාසය තෝරන්න/ඇතුළත් කරන්න.");
            return;
        }
    }
    
    // Check duplication
    const exist = members.find(m => m.nic.toLowerCase() === nic.toLowerCase());
    if (exist) {
        alert("මෙම හැඳුනුම්පත් අංකය දැනටමත් පද්ධතියට ලියාපදිංචි කර ඇත.");
        return;
    }
    
    // Create new member
    const newId = `SH-${String(members.length + 1).padStart(4, '0')}`;
    const newMember = {
        id: newId,
        name,
        nic,
        phone,
        monthlyFee,
        address,
        province,
        district,
        ds,
        gn,
        status: "pending", // Admins approve
        savings: 0,
        activeLoanBalance: 0
    };
    
    members.push(newMember);
    saveData();
    updateDashboardUI();
    
    alert(`සාර්ථකව ලියාපදිංචි වීමේ ඉල්ලීම ලැබුණා! ඔබගේ සාමාජික අංකය: ${newId}. ප්‍රධාන පරිපාලක විසින් ඔබව සක්‍රීය කළ පසු ඔබට සාමාජික ද්වාරයට (Portal) පිවිසිය හැක.`);
    
    document.getElementById('frmRegister').reset();
    switchTab('home');
}

// MEMBER PORTAL LOGIN
function loginMemberPortal() {
    const nic = document.getElementById('txtMemberLoginNic').value.trim();
    if (!nic) {
        alert("කරුණාකර ඔබගේ හැඳුනුම්පත් අංකය (NIC) ඇතුළත් කරන්න.");
        return;
    }
    
    const member = members.find(m => m.nic.toLowerCase() === nic.toLowerCase());
    if (!member) {
        alert("ඇතුළත් කළ හැඳුනුම්පත් අංකය සහිත සාමාජිකයෙකු සොයාගත නොහැක. කරුණාකර ලියාපදිංචි වන්න.");
        return;
    }
    
    if (member.status === 'pending') {
        alert("ඔබේ ලියාපදිංචිය තවමත් අනුමත වී නොමැත. කරුණාකර සමූපකාර මණ්ඩලය අමතන්න.");
        return;
    }
    
    loggedInMember = member;
    
    // Transition UI
    document.getElementById('memberLoginArea').style.display = 'none';
    document.getElementById('memberDashboardArea').style.display = 'block';
    
    renderMemberPortalDashboard();
}

function logoutMemberPortal() {
    loggedInMember = null;
    document.getElementById('memberLoginArea').style.display = 'block';
    document.getElementById('memberDashboardArea').style.display = 'none';
    document.getElementById('txtMemberLoginNic').value = '';
}

function renderMemberPortalDashboard() {
    if (!loggedInMember) return;
    
    document.getElementById('lblMemberPortalName').textContent = loggedInMember.name;
    document.getElementById('lblMemberPortalId').textContent = loggedInMember.id;
    document.getElementById('lblMemberPortalStatus').textContent = loggedInMember.status === 'approved' ? 'සක්‍රීය' : 'අත්හිටුවා ඇත';
    
    document.getElementById('lblMemberSavings').textContent = `LKR ${loggedInMember.savings.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    document.getElementById('lblMemberLoanBalance').textContent = `LKR ${loggedInMember.activeLoanBalance.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
    
    // Render member history table
    const tbl = document.getElementById('tblMemberHistory');
    tbl.innerHTML = '';
    
    // Transactions matching this member's name
    const myTx = transactions.filter(t => t.memberName === loggedInMember.name);
    // Loans matching this member
    const myLoans = loans.filter(l => l.memberId === loggedInMember.id);
    
    // Combine logs into history items
    let history = [];
    myTx.forEach(tx => {
        let text = '';
        if (tx.type === 'deposit') text = 'සාමාජික ඉතුරුම් (බැංකු තැන්පතුව)';
        if (tx.type === 'repayment') text = 'ණය පියවීම';
        history.push({
            date: tx.date,
            type: tx.type === 'deposit' ? 'තැන්පතුව' : 'ණය ගෙවීම්',
            desc: text,
            amount: tx.amount,
            status: tx.status
        });
    });
    
    myLoans.forEach(l => {
        history.push({
            date: l.date,
            type: 'ණය ඉල්ලීම',
            desc: `${l.type === 'reload' ? 'දුරකථන රීලෝඩ්' : l.type === 'electricity' ? 'විදුලි බිල' : 'වතුර බිල'} - ${l.details}`,
            amount: l.amount,
            status: l.status
        });
    });
    
    // Sort history by date descending
    history.sort((a,b) => new Date(b.date) - new Date(a.date));
    
    if (history.length === 0) {
        tbl.innerHTML = '<tr><td colspan="5" class="text-center">කිසිදු ගනුදෙනු ඉතිහාසයක් නොමැත.</td></tr>';
        return;
    }
    
    history.forEach(item => {
        let badgeClass = 'badge-warning';
        if (item.status === 'completed' || item.status === 'approved' || item.status === 'repaid') badgeClass = 'badge-success';
        if (item.status === 'rejected') badgeClass = 'badge-danger';
        
        let displayStatus = item.status;
        if (item.status === 'approved') displayStatus = 'අනුමතයි / නිකුත් කළා';
        if (item.status === 'pending') displayStatus = 'අනුමැතිය සඳහා';
        if (item.status === 'completed') displayStatus = 'සාර්ථකයි';
        if (item.status === 'repaid') displayStatus = 'පියවා ඇත';
        if (item.status === 'rejected') displayStatus = 'ප්‍රතික්ෂේපිතයි';
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.date}</td>
            <td>${item.type}</td>
            <td>${item.desc}</td>
            <td>LKR ${item.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
            <td><span class="badge ${badgeClass}">${displayStatus}</span></td>
        `;
        tbl.appendChild(tr);
    });
}

function onLoanTypeChange() {
    const type = document.getElementById('txtLoanType').value;
    const input = document.getElementById('txtBillDetails');
    const help = document.getElementById('lblBillDetailsHelp');
    
    if (type === 'reload') {
        input.placeholder = "උදා: 0771234567";
        help.textContent = "රීලෝඩ් එක දැමිය යුතු දුරකථන අංකය මෙහි ඇතුළත් කරන්න.";
    } else if (type === 'electricity') {
        input.placeholder = "උදා: 1024567890 (CEB ගිණුම් අංකය)";
        help.textContent = "විදුලි බිල්පතේ ගිණුම් අංකය මෙහි ඇතුළත් කරන්න.";
    } else if (type === 'water') {
        input.placeholder = "උදා: 20/456/123/4 (NWSDB පාරිභෝගික අංකය)";
        help.textContent = "ජල බිල්පතේ පාරිභෝගික අංකය මෙහි ඇතුළත් කරන්න.";
    }
}

// Request Micro Loan
function requestLoan(event) {
    event.preventDefault();
    if (!loggedInMember) return;
    
    // Check if member already has active unpaid loan
    if (loggedInMember.activeLoanBalance > 0) {
        alert("ඔබ දැනටමත් ණයක් ලබාගෙන ඇත. එය සම්පූර්ණයෙන් පියවූ පසු නැවත ණය ඉල්ලුම් කළ හැක.");
        return;
    }
    
    // Check if there's any pending loan awaiting admin approval
    const pendingLoans = loans.filter(l => l.memberId === loggedInMember.id && l.status === 'pending');
    if (pendingLoans.length > 0) {
        alert("ඔබගේ පෙර ණය ඉල්ලීමක් දැනටමත් අනුමැතිය සඳහා පවතී. කරුණාකර එය පියවන තෙක් රැඳී සිටින්න.");
        return;
    }
    
    const type = document.getElementById('txtLoanType').value;
    const amount = parseInt(document.getElementById('txtLoanAmount').value);
    const details = document.getElementById('txtBillDetails').value.trim();
    
    if (amount <= 0 || amount > 2000) {
        alert("ණය මුදල රු. 100 සහ 2,000 අතර විය යුතුය.");
        return;
    }
    
    const newLoan = {
        id: `LN-${String(loans.length + 1).padStart(4, '0')}`,
        memberId: loggedInMember.id,
        memberName: loggedInMember.name,
        type,
        amount,
        details,
        status: "pending",
        date: getFormattedDate()
    };
    
    loans.push(newLoan);
    saveData();
    renderMemberPortalDashboard();
    
    alert("ණය ඉල්ලීම සාර්ථකව යොමු කෙරුණා. සමූපකාර පරිපාලක විසින් මෙය අනුමත කළ විගස ඔබට WhatsApp මඟින් දැනුම් දෙනු ඇත.");
    document.getElementById('frmRequestLoan').reset();
}

// ADMIN DASHBOARD RENDERING
function renderAdminDashboard() {
    renderAdminMembersTab();
    renderAdminLoansTab();
}

function renderAdminMembersTab() {
    const tbl = document.getElementById('tblAdminMembersList');
    tbl.innerHTML = '';
    
    if (members.length === 0) {
        tbl.innerHTML = '<tr><td colspan="7" class="text-center">කිසිදු සාමාජිකයෙක් ලියාපදිංචි වී නොමැත.</td></tr>';
        return;
    }
    
    members.forEach(m => {
        const tr = document.createElement('tr');
        
        let badgeClass = 'badge-warning';
        let statusText = 'අනුමැතිය සඳහා';
        let actionsHtml = '';
        
        if (m.status === 'approved') {
            badgeClass = 'badge-success';
            statusText = 'සක්‍රීය';
            actionsHtml = `<span style="color:var(--text-muted);">ක්‍රියාමාර්ග නැත</span>`;
        } else if (m.status === 'pending') {
            badgeClass = 'badge-warning';
            statusText = 'අනුමැතිය සඳහා';
            actionsHtml = `
                <button class="btn btn-sm btn-success" onclick="approveMember('${m.id}')">Approve</button>
                <button class="btn btn-sm btn-danger" onclick="rejectMember('${m.id}')">Reject</button>
            `;
        }
        
        tr.innerHTML = `
            <td>
                <strong>${m.name}</strong><br>
                <small style="color:var(--text-muted);">${m.nic}</small>
            </td>
            <td>${m.phone}</td>
            <td>${m.province}, ${m.district}<br><small style="color:var(--text-muted);">${m.ds} / ${m.gn}</small></td>
            <td>LKR ${m.monthlyFee}</td>
            <td>LKR ${m.savings.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
            <td><span class="badge ${badgeClass}">${statusText}</span></td>
            <td>${actionsHtml}</td>
        `;
        tbl.appendChild(tr);
    });
    
    // Update Savings Deposit Form dropdown list
    const select = document.getElementById('selDepositMember');
    select.innerHTML = '<option value="">සාමාජිකයෙක් තෝරන්න</option>';
    
    members.filter(m => m.status === 'approved').forEach(m => {
        const option = document.createElement('option');
        option.value = m.id;
        option.textContent = `${m.name} (${m.id})`;
        select.appendChild(option);
    });
}

function renderAdminLoansTab() {
    const tbl = document.getElementById('tblAdminLoansList');
    tbl.innerHTML = '';
    
    if (loans.length === 0) {
        tbl.innerHTML = '<tr><td colspan="6" class="text-center">ණය ඉල්ලීම් කිසිවක් සොයාගත නොහැක.</td></tr>';
        return;
    }
    
    // Show active and pending loans
    loans.forEach(l => {
        const tr = document.createElement('tr');
        
        let typeText = l.type === 'reload' ? 'රීලෝඩ්' : l.type === 'electricity' ? 'විදුලි බිල' : 'වතුර බිල';
        let statusBadge = 'badge-warning';
        let statusText = 'අනුමැතිය සඳහා';
        let actions = '';
        
        if (l.status === 'pending') {
            statusBadge = 'badge-warning';
            statusText = 'අනුමැතිය සඳහා';
            actions = `
                <button class="btn btn-sm btn-success" onclick="approveLoan('${l.id}')">Disburse (ගෙවන්න)</button>
                <button class="btn btn-sm btn-danger" onclick="rejectLoan('${l.id}')">Reject</button>
            `;
        } else if (l.status === 'approved') {
            statusBadge = 'badge-danger';
            statusText = 'නොගෙවූ ණය';
            actions = `
                <button class="btn btn-sm btn-secondary" onclick="shareWhatsAppReceipt('${l.id}')">💬 Share Receipt</button>
            `;
        } else if (l.status === 'repaid') {
            statusBadge = 'badge-success';
            statusText = 'පියවා ඇත';
            actions = `<span style="color:var(--text-muted);">පියවා අවසන්</span>`;
        } else if (l.status === 'rejected') {
            statusBadge = 'badge-muted';
            statusText = 'ප්‍රතික්ෂේප කළා';
            actions = `<span style="color:var(--text-muted);">-</span>`;
        }
        
        tr.innerHTML = `
            <td><strong>${l.memberName}</strong><br><small style="color:var(--text-muted);">${l.memberId}</small></td>
            <td>${typeText}</td>
            <td><code>${l.details}</code></td>
            <td>LKR ${l.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
            <td><span class="badge ${statusBadge}">${statusText}</span></td>
            <td>${actions}</td>
        `;
        tbl.appendChild(tr);
    });
    
    // Update Repayment Form dropdown list (only members with active loans)
    const select = document.getElementById('selRepayMember');
    select.innerHTML = '<option value="">සාමාජිකයෙක් තෝරන්න</option>';
    
    const membersWithLoans = members.filter(m => m.activeLoanBalance > 0);
    membersWithLoans.forEach(m => {
        const option = document.createElement('option');
        option.value = m.id;
        option.textContent = `${m.name} (${m.id}) - active loan: LKR ${m.activeLoanBalance}`;
        select.appendChild(option);
    });
}

// APPROVE MEMBER
function approveMember(memberId) {
    const member = members.find(m => m.id === memberId);
    if (!member) return;
    
    member.status = 'approved';
    saveData();
    renderAdminMembersTab();
    updateDashboardUI();
    alert(`${member.name} සාමාජිකයාව සාර්ථකව සක්‍රීය කරන ලදී!`);
}

// REJECT MEMBER
function rejectMember(memberId) {
    if(!confirm("මෙම ලියාපදිංචි අයදුම්පත ප්‍රතික්ෂේප කිරීමට ඔබට විශ්වාසද?")) return;
    
    members = members.filter(m => m.id !== memberId);
    saveData();
    renderAdminMembersTab();
    updateDashboardUI();
}

// APPROVE LOAN REQUEST
function approveLoan(loanId) {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    
    const member = members.find(m => m.id === loan.memberId);
    if (!member) return;
    
    // Disburse
    loan.status = 'approved';
    member.activeLoanBalance = loan.amount;
    
    // Add transaction log
    transactions.push({
        date: getFormattedDate(),
        memberName: member.name,
        type: 'loan_disbursed',
        amount: loan.amount,
        status: 'completed'
    });
    
    saveData();
    renderAdminLoansTab();
    updateDashboardUI();
    
    alert(`ණය මුදල අනුමත කරන ලදී! දැන් ඔබට එය මැනුවල් බිල්පත් ගෙවීම හෝ රීලෝඩ් කිරීම සිදුකර WhatsApp මඟින් රිසිට්පත යැවිය හැක.`);
    
    // Automatically prompt to share on WhatsApp
    shareWhatsAppReceipt(loan.id);
}

// REJECT LOAN REQUEST
function rejectLoan(loanId) {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    
    loan.status = 'rejected';
    saveData();
    renderAdminLoansTab();
}

// SHARE WHATSAPP RECEIPT
function shareWhatsAppReceipt(loanId) {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    
    const member = members.find(m => m.id === loan.memberId);
    if (!member) return;
    
    let typeText = loan.type === 'reload' ? 'දුරකථන රීලෝඩ්' : loan.type === 'electricity' ? 'විදුලි බිල්පත්' : 'ජල බිල්පත්';
    
    // Create pre-composed message
    const message = `*සහයෝගී ඔන්ලයින් සමූපකාරය (Sahayogee Co-operative)*\n\nආයුබෝවන් ${member.name} මහත්මයාණෙනි/මහත්මියනි,\n\nඔබගේ ${typeText} සඳහා ඉල්ලුම් කළ ණය මුදල සාර්ථකව ගෙවා ඇත.\n\n*විස්තර:*\n• ණය මුදල: LKR ${loan.amount}.00\n• ගෙවූ ගිණුම/දුරකථනය: ${loan.details}\n• දිනය: ${loan.date}\n• ණය අයිඩී (Loan ID): ${loan.id}\n\nමෙම මුදල ඔබගේ මීළඟ මාසික වාරිකයට පෙර අපගේ බැංකු ගිණුමට ගෙවා පියවන ලෙස කාරුණිකව දන්වා සිටිමු. ස්තූතියි!`;
    
    // Encode and redirect
    const whatsappUrl = `https://api.whatsapp.com/send?phone=94${member.phone.substring(1)}&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// RECORD SAVINGS DEPOSIT BY ADMIN
function recordDeposit(event) {
    event.preventDefault();
    
    const memberId = document.getElementById('selDepositMember').value;
    const amount = parseInt(document.getElementById('txtDepositAmount').value);
    const receipt = document.getElementById('txtDepositReceipt').value.trim();
    
    if (!memberId || amount <= 0 || !receipt) {
        alert("කරුණාකර සියලු විස්තර නිවැරදිව ඇතුළත් කරන්න.");
        return;
    }
    
    const member = members.find(m => m.id === memberId);
    if (!member) return;
    
    // Add savings
    member.savings += amount;
    
    // Add transaction log
    transactions.push({
        date: getFormattedDate(),
        memberName: member.name,
        type: 'deposit',
        amount: amount,
        status: 'completed'
    });
    
    saveData();
    document.getElementById('frmRecordDeposit').reset();
    renderAdminMembersTab();
    updateDashboardUI();
    
    alert(`රු. ${amount}.00 ක තැන්පතුව ${member.name} සාමාජිකයාගේ ඉතුරුම් ගිණුමට සාර්ථකව බැර කරන ලදී!`);
}

// RECORD LOAN REPAYMENT
function loadMemberActiveLoans() {
    const memberId = document.getElementById('selRepayMember').value;
    const loanSelect = document.getElementById('selRepayLoan');
    const repayAmountInput = document.getElementById('txtRepayAmount');
    
    loanSelect.innerHTML = '<option value="">ණය මුදල තෝරන්න</option>';
    
    if (!memberId) return;
    
    const activeLoans = loans.filter(l => l.memberId === memberId && l.status === 'approved');
    
    if (activeLoans.length === 0) {
        loanSelect.innerHTML = '<option value="">ක්‍රියාකාරී ණය කිසිවක් නැත</option>';
        repayAmountInput.value = '';
        return;
    }
    
    activeLoans.forEach(l => {
        const option = document.createElement('option');
        option.value = l.id;
        option.textContent = `${l.type === 'reload' ? 'රීලෝඩ්' : l.type === 'electricity' ? 'විදුලි බිල' : 'වතුර බිල'} - LKR ${l.amount} (ID: ${l.id})`;
        loanSelect.appendChild(option);
    });
    
    // Default to the first active loan amount
    repayAmountInput.value = activeLoans[0].amount;
}

function recordRepayment(event) {
    event.preventDefault();
    
    const memberId = document.getElementById('selRepayMember').value;
    const loanId = document.getElementById('selRepayLoan').value;
    const amount = parseInt(document.getElementById('txtRepayAmount').value);
    
    if (!memberId || !loanId || amount <= 0) {
        alert("සියලු විස්තර නිවැරදිව පුරවන්න.");
        return;
    }
    
    const member = members.find(m => m.id === memberId);
    const loan = loans.find(l => l.id === loanId);
    
    if (!member || !loan) return;
    
    // Mark loan repaid
    loan.status = 'repaid';
    member.activeLoanBalance = 0; // simplified microloan repayment
    
    // Add transaction log
    transactions.push({
        date: getFormattedDate(),
        memberName: member.name,
        type: 'repayment',
        amount: amount,
        status: 'completed'
    });
    
    saveData();
    document.getElementById('frmRecordRepayment').reset();
    document.getElementById('selRepayLoan').innerHTML = '<option value="">මුලින් සාමාජිකයෙකු තෝරන්න</option>';
    
    renderAdminLoansTab();
    updateDashboardUI();
    
    alert(`${member.name} මහතාගේ රු. ${amount} ක ණය පියවීම සාර්ථකව සටහන් කරන ලදී!`);
}

/*
===========================================================================
FIREBASE INTEGRATION TEMPLATE (පසුකාලීනව Firebase සම්බන්ධ කරගැනීම සඳහා)
===========================================================================

1. මුලින්ම index.html හි </head> ට පෙර පහත Firebase SDK Script සම්බන්ධ කරන්න:
   
   <script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js"></script>

2. පහත කේතය app.js හි ඉහළින්ම ඇතුළත් කර ඔබගේ Firebase Config තොරතුරු ඇතුළත් කරන්න:

   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   
   // Initialize Firebase
   firebase.initializeApp(firebaseConfig);
   const db = firebase.firestore();

3. LocalStorage වෙනුවට Cloud Firestore භාවිතා කිරීමට පහත CRUD ශ්‍රිත (Functions) භාවිතා කරන්න:

   // සාමාජිකයෙක් ලියාපදිංචි කිරීම (Save member to Firestore)
   function dbRegisterMember(memberObj) {
       return db.collection("members").doc(memberObj.nic).set(memberObj);
   }

   // සාමාජිකයින් ලැයිස්තුව ලබාගැනීම (Get all members)
   function dbGetMembers(callback) {
       db.collection("members").onSnapshot((snapshot) => {
           let list = [];
           snapshot.forEach(doc => list.push(doc.data()));
           callback(list);
       });
   }

   // ණය ඉල්ලීමක් සටහන් කිරීම (Add loan to Firestore)
   function dbRequestLoan(loanObj) {
       return db.collection("loans").doc(loanObj.id).set(loanObj);
   }

   // ණයක් අනුමත කිරීම සහ සාමාජික ශේෂය යාවත්කාලීන කිරීම (Approve loan transaction)
   async function dbApproveLoan(loanId, memberNic, amount) {
       const batch = db.batch();
       const loanRef = db.collection("loans").doc(loanId);
       const memberRef = db.collection("members").doc(memberNic);
       
       batch.update(loanRef, { status: "approved" });
       batch.update(memberRef, { activeLoanBalance: amount });
       
       return batch.commit();
   }
*/

