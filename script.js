// ==========================
// TÀI KHOẢN HỆ THỐNG
// ==========================

let accounts =
    JSON.parse(
        localStorage.getItem("accounts")
    ) || [

        {
            id:1,
            name:"Admin System",
            email:"admin@gmail.com",
            password:"123456",
            role:"Admin"
        },

        {
            id:2,
            name:"BCH Liên Chi hội",
            email:"bch@gmail.com",
            password:"123456",
            role:"BCH"
        },

        {
            id:3,
            name:"Thành viên",
            email:"member@gmail.com",
            password:"123456",
            role:"Member"
        }

    ];

// ==========================
// DANH SÁCH THÀNH VIÊN
// ==========================

let members =
    JSON.parse(
        localStorage.getItem("members")
    ) || [];

// ==========================
// DANH SÁCH HOẠT ĐỘNG
// ==========================

let activities =
    JSON.parse(
        localStorage.getItem("activities")
    ) || [];

// ==========================
// DANH SÁCH THÔNG BÁO
// ==========================

let notifications =
    JSON.parse(
        localStorage.getItem("notifications")
    ) || [];

// ==========================
// CURRENT USER
// ==========================

let currentUser = null;

// ==========================
// WINDOW LOAD
// ==========================

window.onload = function(){

    displayMembers();

    updateDashboard();

    updateOrganization();

    displayActivities();

    displayNotifications();

    displayAccounts();

    displayEvaluations();

};

// ==========================
// ĐĂNG KÝ
// ==========================

function register(){

    let name =
        document.getElementById(
            "registerName"
        ).value.trim();

    let email =
        document.getElementById(
            "registerEmail"
        ).value.trim();

    let password =
        document.getElementById(
            "registerPassword"
        ).value.trim();

    let confirmPassword =
        document.getElementById(
            "registerConfirmPassword"
        ).value.trim();

    // VALIDATE

    if(
        name === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ){

        alert(
            "Vui lòng nhập đầy đủ thông tin"
        );

        return;

    }

    // CHECK PASSWORD

    if(password !== confirmPassword){

        alert(
            "Mật khẩu xác nhận không khớp"
        );

        return;

    }

    // CHECK EMAIL

    let check =
        accounts.find(account=>

            account.email === email

        );

    if(check){

        alert(
            "Email đã tồn tại"
        );

        return;

    }

    // ADD ACCOUNT

    accounts.push({

        id:Date.now(),

        name,

        email,

        password,

        role:"Member"

    });

    // SAVE

    saveAccounts();

    alert(
        "Đăng ký thành công"
    );

    // CLEAR

    document.getElementById(
        "registerName"
    ).value = "";

    document.getElementById(
        "registerEmail"
    ).value = "";

    document.getElementById(
        "registerPassword"
    ).value = "";

    document.getElementById(
        "registerConfirmPassword"
    ).value = "";

}

// ==========================
// ĐĂNG NHẬP
// ==========================

function login(){

    let email =
        document.getElementById(
            "loginEmail"
        ).value.trim();

    let password =
        document.getElementById(
            "loginPassword"
        ).value.trim();

    if(email === "" || password === ""){

        alert(
            "Vui lòng nhập email và mật khẩu"
        );

        return;

    }

    // CHECK ACCOUNT

    let check =
        accounts.find(account=>

            account.email === email &&
            account.password === password

        );

    if(check){

        currentUser = check;

        document.getElementById(
            "loginPage"
        ).style.display = "none";

        document.getElementById(
            "mainSystem"
        ).style.display = "flex";

        // USER INFO

        document.getElementById(
            "currentUserName"
        ).innerText = check.name;

        document.getElementById(
            "currentUserRole"
        ).innerText = check.role;

        alert(
            "Đăng nhập thành công"
        );

    }else{

        alert(
            "Sai email hoặc mật khẩu"
        );

    }

}

// ==========================
// ĐĂNG XUẤT
// ==========================

function logout(){

    currentUser = null;

    document.getElementById(
        "mainSystem"
    ).style.display = "none";

    document.getElementById(
        "loginPage"
    ).style.display = "flex";

}

// ==========================
// CHUYỂN TRANG
// ==========================

function showPage(id){

    let pages =
        document.querySelectorAll(".page");

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    document.getElementById(id)
    .classList.add("active");

}

// ==========================
// THÊM THÀNH VIÊN
// ==========================

function addMember(){

    // CHECK ROLE

    if(
        currentUser.role !== "Admin" &&
        currentUser.role !== "BCH"
    ){

        alert(
            "Bạn không có quyền"
        );

        return;

    }

    let name =
        document.getElementById(
            "name"
        ).value.trim();

    let mssv =
        document.getElementById(
            "mssv"
        ).value.trim();

    let birthday =
        document.getElementById(
            "birthday"
        ).value;

    let gender =
        document.getElementById(
            "gender"
        ).value;

    let email =
        document.getElementById(
            "email"
        ).value.trim();

    let phone =
        document.getElementById(
            "phone"
        ).value.trim();

    let faculty =
        document.getElementById(
            "faculty"
        ).value.trim();

    let className =
        document.getElementById(
            "className"
        ).value.trim();

    let course =
        document.getElementById(
            "course"
        ).value.trim();

    let position =
        document.getElementById(
            "position"
        ).value.trim();

    let chihoi =
        document.getElementById(
            "chihoi"
        ).value.trim();

    let role =
        document.getElementById(
            "role"
        ).value;

    let status =
        document.getElementById(
            "status"
        ).value;

    // VALIDATE

    if(
        name === "" ||
        mssv === "" ||
        position === ""
    ){

        alert(
            "Vui lòng nhập đầy đủ thông tin"
        );

        return;

    }

    // CHECK MSSV

    let check =
        members.find(member=>

            member.mssv === mssv

        );

    if(check){

        alert(
            "MSSV đã tồn tại"
        );

        return;

    }

    // MEMBER OBJECT

    let member = {

        id:Date.now(),

        name,
        mssv,
        birthday,
        gender,
        email,
        phone,
        faculty,
        className,
        course,
        position,
        chihoi,
        role,
        status

    };

    // PUSH

    members.push(member);

    // SAVE

    saveMembers();

    // UPDATE

    displayMembers();

    updateDashboard();

    updateOrganization();

    clearForm();

    alert(
        "Thêm thành viên thành công"
    );

}

// ==========================
// HIỂN THỊ THÀNH VIÊN
// ==========================

function displayMembers(){

    let table =
        document.getElementById(
            "memberList"
        );

    table.innerHTML = "";

    members.forEach((member,index)=>{

        table.innerHTML += `

        <tr>

            <td>${member.name}</td>

            <td>${member.mssv}</td>

            <td>${member.position}</td>

            <td>${member.chihoi}</td>

            <td>${member.role}</td>

            <td>

                <span class="${
                    member.status ===
                    "Đang hoạt động"
                    ?
                    "status-active"
                    :
                    "status-pending"
                }">

                    ${member.status}

                </span>

            </td>

            <td>

                <button
                    onclick="deleteMember(${index})">

                    Xóa

                </button>

            </td>

        </tr>

        `;

    });

}

// ==========================
// XÓA THÀNH VIÊN
// ==========================

function deleteMember(index){

    if(currentUser.role !== "Admin"){

        alert(
            "Chỉ Admin được xóa"
        );

        return;

    }

    let confirmDelete =
        confirm(
            "Bạn có chắc muốn xóa?"
        );

    if(confirmDelete){

        members.splice(index,1);

        saveMembers();

        displayMembers();

        updateDashboard();

        updateOrganization();

    }

}

// ==========================
// TÌM KIẾM THÀNH VIÊN
// ==========================

function searchMember(){

    let input =
        document.getElementById(
            "searchInput"
        ).value.toLowerCase();

    let rows =
        document.querySelectorAll(
            "#memberList tr"
        );

    rows.forEach(row=>{

        let text =
            row.innerText.toLowerCase();

        if(text.includes(input)){

            row.style.display = "";

        }else{

            row.style.display = "none";

        }

    });

}

// ==========================
// DASHBOARD
// ==========================

function updateDashboard(){

    document.getElementById(
        "totalMembers"
    ).innerText =
        members.length;

    let lch =
        members.filter(member=>

            member.role ===
            "BCH Liên Chi hội"

        );

    document.getElementById(
        "bchLch"
    ).innerText =
        lch.length;

    let chihoi =
        members.filter(member=>

            member.role ===
            "BCH Chi hội"

        );

    document.getElementById(
        "bchChihoi"
    ).innerText =
        chihoi.length;

    document.getElementById(
        "totalActivities"
    ).innerText =
        activities.length;

}

// ==========================
// CLEAR FORM
// ==========================

function clearForm(){

    document.getElementById(
        "name"
    ).value = "";

    document.getElementById(
        "mssv"
    ).value = "";

    document.getElementById(
        "birthday"
    ).value = "";

    document.getElementById(
        "gender"
    ).value = "";

    document.getElementById(
        "email"
    ).value = "";

    document.getElementById(
        "phone"
    ).value = "";

    document.getElementById(
        "faculty"
    ).value = "";

    document.getElementById(
        "className"
    ).value = "";

    document.getElementById(
        "course"
    ).value = "";

    document.getElementById(
        "position"
    ).value = "";

    document.getElementById(
        "chihoi"
    ).value = "";

    document.getElementById(
        "role"
    ).value = "";

    document.getElementById(
        "status"
    ).value = "";

}

// ==========================
// BỘ MÁY TỔ CHỨC
// ==========================

function updateOrganization(){

    let chart =
        document.getElementById(
            "organizationChart"
        );

    chart.innerHTML = "";

    members.forEach(member=>{

        chart.innerHTML += `

        <div class="leader-card">

            <h3>

                ${member.position}

            </h3>

            <p>

                ${member.name}

            </p>

            <span>

                ${member.role}

            </span>

        </div>

        `;

    });

}

// ==========================
// TẠO HOẠT ĐỘNG
// ==========================

function createActivity(){

    let title =
        prompt(
            "Nhập tên hoạt động"
        );

    if(!title) return;

    let activity = {

        id:Date.now(),

        title,

        leader:
            currentUser.name,

        status:
            "Đang thực hiện",

        progress:0

    };

    activities.push(activity);

    saveActivities();

    displayActivities();

    updateDashboard();

}

// ==========================
// HIỂN THỊ HOẠT ĐỘNG
// ==========================

function displayActivities(){

    let activityList =
        document.getElementById(
            "activityList"
        );

    activityList.innerHTML = "";

    activities.forEach(activity=>{

        activityList.innerHTML += `

        <div class="activity-card">

            <h3>

                ${activity.title}

            </h3>

            <p>

                Người phụ trách:
                ${activity.leader}

            </p>

            <p>

                Trạng thái:
                ${activity.status}

            </p>

            <div class="progress-bar">

                <div class="progress"
                    style="width:${activity.progress}%">

                </div>

            </div>

        </div>

        `;

    });

}

// ==========================
// THÔNG BÁO
// ==========================

function createNotification(){

    let title =
        prompt(
            "Nhập tiêu đề thông báo"
        );

    if(!title) return;

    let content =
        prompt(
            "Nhập nội dung thông báo"
        );

    let notification = {

        id:Date.now(),

        title,

        content,

        date:
            new Date()
            .toLocaleString()

    };

    notifications.unshift(
        notification
    );

    saveNotifications();

    displayNotifications();

}

// ==========================
// HIỂN THỊ THÔNG BÁO
// ==========================

function displayNotifications(){

    let list =
        document.getElementById(
            "notificationList"
        );

    let latest =
        document.getElementById(
            "latestNotifications"
        );

    list.innerHTML = "";

    latest.innerHTML = "";

    notifications.forEach(notification=>{

        let html = `

        <div class="notice">

            <h3>

                ${notification.title}

            </h3>

            <p>

                ${notification.content}

            </p>

            <small>

                ${notification.date}

            </small>

        </div>

        `;

        list.innerHTML += html;

    });

    // LATEST

    notifications.slice(0,3)
    .forEach(notification=>{

        latest.innerHTML += `

        <div class="notice">

            <h3>

                ${notification.title}

            </h3>

            <p>

                ${notification.content}

            </p>

        </div>

        `;

    });

}

// ==========================
// ĐÁNH GIÁ
// ==========================

function displayEvaluations(){

    let table =
        document.getElementById(
            "evaluationTable"
        );

    table.innerHTML = "";

    members.forEach(member=>{

        let activityScore =
            Math.floor(
                Math.random() * 30
            ) + 70;

        let attendanceScore =
            Math.floor(
                Math.random() * 20
            ) + 80;

        let average =
            (
                activityScore +
                attendanceScore
            ) / 2;

        let rank = "";

        if(average >= 90){

            rank = "Xuất sắc";

        }else if(average >= 80){

            rank = "Tốt";

        }else if(average >= 70){

            rank = "Khá";

        }else{

            rank = "Trung bình";

        }

        table.innerHTML += `

        <tr>

            <td>${member.name}</td>

            <td>${activityScore}</td>

            <td>${attendanceScore}</td>

            <td>${rank}</td>

        </tr>

        `;

    });

}

// ==========================
// TÀI KHOẢN
// ==========================

function displayAccounts(){

    let table =
        document.getElementById(
            "accountTable"
        );

    table.innerHTML = "";

    accounts.forEach(account=>{

        table.innerHTML += `

        <tr>

            <td>${account.name}</td>

            <td>${account.email}</td>

            <td>${account.role}</td>

        </tr>

        `;

    });

}

// ==========================
// SAVE LOCAL STORAGE
// ==========================

function saveMembers(){

    localStorage.setItem(

        "members",

        JSON.stringify(members)

    );

}

function saveAccounts(){

    localStorage.setItem(

        "accounts",

        JSON.stringify(accounts)

    );

}

function saveActivities(){

    localStorage.setItem(

        "activities",

        JSON.stringify(activities)

    );

}

function saveNotifications(){

    localStorage.setItem(

        "notifications",

        JSON.stringify(notifications)

    );

}