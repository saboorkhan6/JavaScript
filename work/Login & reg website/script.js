
document.getElementById('go-signup').onclick = function() {
    document.getElementById('forms').style.marginLeft = '-100%';
    document.getElementById('login-error').innerHTML = '';
}

document.getElementById('go-login').onclick = function() {
    document.getElementById('forms').style.marginLeft = '0%';
    document.getElementById('reg-error').innerHTML = '';
    document.getElementById('reg-success').innerHTML = '';
}


function handleRegister() {
    var fullName        = document.getElementById('reg-name').value;
    var emailAddress    = document.getElementById('reg-email').value;
    var chosenPassword  = document.getElementById('reg-password').value;
    var repeatPassword  = document.getElementById('reg-confirm').value;
    var agreedToTerms   = document.getElementById('termCon').checked;

    document.getElementById('reg-error').innerHTML = '';
    document.getElementById('reg-success').innerHTML = '';

    if (fullName == '' || emailAddress == '' || chosenPassword == '' || repeatPassword == '') {
        document.getElementById('reg-error').innerHTML = 'Please fill in all fields.';
        return;
    }

    if (chosenPassword.length < 6) {
        document.getElementById('reg-error').innerHTML = 'Password must be at least 6 characters.';
        return;
    }

    if (chosenPassword != repeatPassword) {
        document.getElementById('reg-error').innerHTML = 'Passwords do not match.';
        return;
    }

    if (agreedToTerms == false) {
        document.getElementById('reg-error').innerHTML = 'Please agree to terms and conditions.';
        return;
    }


    var savedMembers = localStorage.getItem('all_users');
    var memberList = [];
    if (savedMembers != null) {
        memberList = JSON.parse(savedMembers);
    }

    var emailTaken = false;
    for (var i = 0; i < memberList.length; i++) {
        if (memberList[i].email == emailAddress) {
            emailTaken = true;
        }
    }

    if (emailTaken == true) {
        document.getElementById('reg-error').innerHTML = 'This email is already registered.';
        return;
    }

    var newMember = {
        name: fullName,
        email: emailAddress,
        password: chosenPassword
    };

    memberList.push(newMember);

    localStorage.setItem('all_users', JSON.stringify(memberList));

    document.getElementById('reg-success').innerHTML = 'Registered successfully! You can now login.';
}


function handleLogin() {
    var typedEmail    = document.getElementById('login-email').value;
    var typedPassword = document.getElementById('login-password').value;

    document.getElementById('login-error').innerHTML = '';

    if (typedEmail == '' || typedPassword == '') {
        document.getElementById('login-error').innerHTML = 'Please enter email and password.';
        return;
    }


    var savedMembers = localStorage.getItem('all_users');
    if (savedMembers == null) {
        document.getElementById('login-error').innerHTML = 'No account found. Please register first.';
        return;
    }

    var memberList = JSON.parse(savedMembers);
    var matchedMember = null;
    for (var i = 0; i < memberList.length; i++) {
        if (memberList[i].email == typedEmail) {
            matchedMember = memberList[i];
        }
    }

    if (matchedMember == null) {
        document.getElementById('login-error').innerHTML = 'No account found with this email.';
        return;
    }

    if (matchedMember.password != typedPassword) {
        document.getElementById('login-error').innerHTML = 'Incorrect password.';
        return;
    }

    
    
    var activeSession = {
        name: matchedMember.name,
        email: matchedMember.email,
        loggedIn: true
    };
    localStorage.setItem('session', JSON.stringify(activeSession));

    showSchool(matchedMember.name);
}


function handleLogout() {
    var closedSession = {
        loggedIn: false
    };
    localStorage.setItem('session', JSON.stringify(closedSession));

    document.getElementById('school-page').style.display = 'none';
    document.getElementById('auth-page').style.display = 'flex';

    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').innerHTML = '';
    document.getElementById('forms').style.marginLeft = '0%';
}


function showSchool(visitorName) {
    document.getElementById('auth-page').style.display = 'none';
    document.getElementById('school-page').style.display = 'block';
    document.getElementById('welcome-user').innerHTML = 'Welcome, ' + visitorName + '!';
}


var previousSession = localStorage.getItem('session');
if (previousSession != null) {
    var currentUser = JSON.parse(previousSession);

    if (currentUser.loggedIn == true) {
        showSchool(currentUser.name);
    }
}

    /*localStorage.removeItem('all_users');*/


function changetheme() {
    var body=document.getElementById('bodyy');
    var icon=document.getElementById('theme-icon');
    if(body.className=='dark'){
        body.className='';
        icon.className='fa-solid fa-moon';
        localStorage.setItem('theme','light');
    }else {
        body.className='dark';
        icon.className='fa-solid fa-sun';
        localStorage.setItem('theme','dark');
    }
}

var savedtheme=localStorage.getItem('theme');
if(savedtheme==dark){
    document.getElementById('bodyy').className='dark';
    document.getElementById('theme-icon').className='fa-solid fa-sun';
}

