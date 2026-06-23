/* ============================================================
   Student  : Chetana Patel
   G-Number : G-01583935
   Course   : SWE 642 – Software Engineering for the World Wide Web
   File     : app.js
   Purpose  : HW2 – JavaScript behavior for index.html: navbar tab
              swapping, cookie read/write for the survey greeting,
              average/maximum computation on the Data field,
              onclick submit validation with consolidated alert
              messaging, and the Ajax (XMLHttpRequest) call that
              reads zipcodes.json to populate City/State.
   ============================================================ */

// ---------- 1. NAVBAR TAB SWAP (no page reload) ----------
document.querySelectorAll('#navTabs .nav-link, .navbar-brand[data-tab]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    var target = this.getAttribute('data-tab');
    document.querySelectorAll('.tab-pane-section').forEach(function (sec) { sec.classList.remove('active-section'); });
    document.getElementById('tab-' + target).classList.add('active-section');
    document.querySelectorAll('#navTabs .nav-link').forEach(function (nl) { nl.classList.remove('active'); });
    var navMatch = document.querySelector('#navTabs .nav-link[data-tab="' + target + '"]');
    if (navMatch) navMatch.classList.add('active');
    if (target === 'survey') refreshGreeting();
  });
});

// ---------- 2. COOKIE HELPERS ----------
function setCookie(name, value, days) {
  var expires = '';
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = '; expires=' + date.toUTCString();
  }
  document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/';
}

function getCookie(name) {
  var nameEQ = name + '=';
  var parts = document.cookie.split(';');
  for (var i = 0; i < parts.length; i++) {
    var c = parts[i].trim();
    if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length));
  }
  return null;
}

function timeBasedGreetingWord() {
  var hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

// ---------- 3. GREETING BANNER + NAME PROMPT/RESET ----------
function promptForName(skipReload) {
  var entered = window.prompt('Please enter your name to personalize your greeting:');
  if (entered && entered.trim().length > 0) {
    setCookie('surveyUserName', entered.trim(), 7);
    if (skipReload) {
      refreshGreeting();
    } else {
      location.reload();
    }
  }
}

function refreshGreeting() {
  var banner = document.getElementById('greetingBanner');
  var cookieName = getCookie('surveyUserName');

  if (!cookieName) {
    banner.innerHTML = "We don't have your name yet. <a id=\"setNameLink\">Click here to enter your name</a>.";
    document.getElementById('setNameLink').addEventListener('click', function () { promptForName(true); });
    return;
  }

  var nameField = document.getElementById('username');
  var currentTyped = nameField.value.trim();

  banner.innerHTML = timeBasedGreetingWord() + ' ' + cookieName + ', welcome to SWE642 Survey! ' +
    '<a id="changeNameLink">Not ' + cookieName + '? Click to update your name</a>.';
  document.getElementById('changeNameLink').addEventListener('click', function () { promptForName(false); });

  // If user typed a different name in the form than the cookie holds, offer to reset cookie
  if (currentTyped.length > 0 && currentTyped !== cookieName) {
    var diffNotice = document.createElement('div');
    diffNotice.innerHTML = 'It looks like you typed a different name (' + currentTyped + '). ' +
      '<a id="useTypedNameLink" style="cursor:pointer;text-decoration:underline;color:#006633;font-weight:600;">Use this name instead</a>.';
    banner.appendChild(diffNotice);
    document.getElementById('useTypedNameLink').addEventListener('click', function () {
      setCookie('surveyUserName', currentTyped, 7);
      location.reload();
    });
  }
}

document.getElementById('username').addEventListener('blur', function () {
  if (document.getElementById('tab-survey').classList.contains('active-section')) refreshGreeting();
});

// ---------- 4. AVERAGE / MAXIMUM COMPUTATION ----------
document.getElementById('dataField').addEventListener('blur', function () {
  var errEl = document.getElementById('err-dataField');
  var avgEl = document.getElementById('average');
  var maxEl = document.getElementById('maximum');
  errEl.textContent = '';
  avgEl.value = '';
  maxEl.value = '';

  var raw = this.value.trim();
  if (raw === '') return;

  var parts = raw.split(',').map(function (p) { return p.trim(); });
  if (parts.length !== 10) {
    errEl.textContent = 'Please enter exactly 10 comma separated numbers between 1 and 100.';
    return;
  }

  var nums = [];
  for (var i = 0; i < parts.length; i++) {
    var n = Number(parts[i]);
    if (parts[i] === '' || isNaN(n) || n < 1 || n > 100) {
      errEl.textContent = 'Please enter exactly 10 comma separated numbers between 1 and 100.';
      return;
    }
    nums.push(n);
  }

  var sum = nums.reduce(function (a, b) { return a + b; }, 0);
  var avg = sum / nums.length;
  var max = Math.max.apply(null, nums);
  avgEl.value = avg.toFixed(2);
  maxEl.value = max;
});

// ---------- 5. AJAX / JSON ZIP CODE LOOKUP ----------
document.getElementById('zip').addEventListener('blur', function () {
  var zipVal = this.value.trim();
  var statusEl = document.getElementById('zipStatus');
  var cityEl = document.getElementById('city');
  var stateEl = document.getElementById('state');
  statusEl.textContent = '';
  cityEl.textContent = '';
  stateEl.textContent = '';

  if (zipVal === '') return;

  var xhr = new XMLHttpRequest();
  xhr.open('GET', 'zipcodes.json', true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200 || xhr.status === 0) {
        try {
          var data = JSON.parse(xhr.responseText);
          var match = null;
          for (var i = 0; i < data.zipcodes.length; i++) {
            if (data.zipcodes[i].zip === zipVal) { match = data.zipcodes[i]; break; }
          }
          if (match) {
            cityEl.textContent = match.city;
            stateEl.textContent = match.state;
            statusEl.textContent = '';
          } else {
            statusEl.textContent = 'an invalid zip';
            statusEl.className = 'zip-status zip-bad';
          }
        } catch (e) {
          statusEl.textContent = 'Unable to read zip code data.';
          statusEl.className = 'zip-status zip-bad';
        }
      } else {
        statusEl.textContent = 'Unable to reach zip code service.';
        statusEl.className = 'zip-status zip-bad';
      }
    }
  };
  xhr.send();
});

// ---------- 6. FORM VALIDATION (onclick on Submit button) ----------
document.getElementById('submitBtn').addEventListener('click', function () {
  var errors = [];
  document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });

  var nameEl = document.getElementById('username');
  var streetEl = document.getElementById('streetAddress');
  var zipEl = document.getElementById('zip');
  var telEl = document.getElementById('telephone');
  var emailEl = document.getElementById('email');
  var dataEl = document.getElementById('dataField');
  var likedChecks = document.querySelectorAll('input[name="liked"]:checked');
  var heardChecked = document.querySelector('input[name="heardFrom"]:checked');

  // Name: alphabets and spaces only
  var nameRegex = /^[A-Za-z ]+$/;
  if (!nameEl.value.trim() || !nameRegex.test(nameEl.value.trim())) {
    errors.push('Name must contain only alphabetic characters.');
    document.getElementById('err-username').textContent = 'Letters and spaces only.';
    nameEl.value = '';
  }

  // Address: alphanumeric, spaces, commas, periods, # and dashes allowed
  var addrRegex = /^[A-Za-z0-9 ,.#-]+$/;
  if (!streetEl.value.trim() || !addrRegex.test(streetEl.value.trim())) {
    errors.push('Street Address contains invalid characters.');
    document.getElementById('err-streetAddress').textContent = 'Use letters, numbers, and basic punctuation only.';
    streetEl.value = '';
  }

  // Zipcode: must be exactly 5 numeric digits (per professor confirmation,
  // Street and Zipcode are the two "Address text boxes" requiring validation)
  var zipRegex = /^[0-9]{5}$/;
  if (!zipEl.value.trim() || !zipRegex.test(zipEl.value.trim())) {
    errors.push('Zipcode must be exactly 5 numeric digits.');
    document.getElementById('err-zip').textContent = 'Enter a 5-digit numeric zip code.';
    zipEl.value = '';
    document.getElementById('city').textContent = '';
    document.getElementById('state').textContent = '';
    document.getElementById('zipStatus').textContent = '';
  }

  // At least two checkboxes
  if (likedChecks.length < 2) {
    errors.push('Please select at least two checkboxes for what you liked most.');
    document.getElementById('err-liked').textContent = 'Select at least two options.';
  }

  // A radio button selected
  if (!heardChecked) {
    errors.push('Please select how you heard about GMU.');
    document.getElementById('err-heardFrom').textContent = 'Please choose one option.';
  }

  // Email format
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailEl.value.trim() || !emailRegex.test(emailEl.value.trim())) {
    errors.push('Please enter a valid email address.');
    document.getElementById('err-email').textContent = 'Enter a valid email address.';
    emailEl.value = '';
  }

  // Telephone: digits, spaces, parentheses, dashes, plus only
  var telRegex = /^[0-9() +-]+$/;
  if (!telEl.value.trim() || !telRegex.test(telEl.value.trim())) {
    errors.push('Please enter a valid telephone number.');
    document.getElementById('err-telephone').textContent = 'Numbers, spaces, ( ) and - only.';
    telEl.value = '';
  }

  // Data field: 10 numbers between 1 and 100
  var rawData = dataEl.value.trim();
  var dataParts = rawData.split(',').map(function (p) { return p.trim(); });
  var dataValid = rawData !== '' && dataParts.length === 10 && dataParts.every(function (p) {
    var n = Number(p);
    return p !== '' && !isNaN(n) && n >= 1 && n <= 100;
  });
  if (!dataValid) {
    errors.push('Data field must contain exactly 10 comma separated numbers between 1 and 100.');
    document.getElementById('err-dataField').textContent = 'Exactly 10 numbers between 1 and 100, comma separated.';
    dataEl.value = '';
    document.getElementById('average').value = '';
    document.getElementById('maximum').value = '';
  }

  if (errors.length > 0) {
    window.alert('Please correct the following before submitting:\n\n- ' + errors.join('\n- '));
    return;
  }

  window.alert('Thank you for completing the CS Department Campus Survey!\n\nYour feedback has been submitted.');
  document.getElementById('surveyForm').reset();
  document.getElementById('average').value = '';
  document.getElementById('maximum').value = '';
  document.getElementById('city').textContent = '';
  document.getElementById('state').textContent = '';
  document.getElementById('zipStatus').textContent = '';
});

// ---------- 7. RESET BUTTON: also clear elements the native reset can't touch ----------
// Native type="reset" only restores actual form controls (inputs/textarea).
// City/State are <span> placeholders and the error/status messages are plain
// divs, so they are NOT form controls and must be cleared manually here.
document.getElementById('resetBtn').addEventListener('click', function () {
  document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; }); // includes err-zip
  document.getElementById('zipStatus').textContent = '';
  document.getElementById('zipStatus').className = 'zip-status';
  document.getElementById('city').textContent = '';
  document.getElementById('state').textContent = '';
  // Re-apply today's date once the native reset clears it
  setTimeout(function () {
    document.getElementById('surveyDate').value = new Date().toISOString().split('T')[0];
  }, 0);
});

// ---------- 8. INITIAL LOAD ----------
document.getElementById('surveyDate').value = new Date().toISOString().split('T')[0];

(function initGreeting() {
  var cookieName = getCookie('surveyUserName');
  if (!cookieName) {
    var entered = window.prompt('Welcome! Please enter your name so we can greet you on the survey page:');
    if (entered && entered.trim().length > 0) {
      setCookie('surveyUserName', entered.trim(), 7);
    }
  }
  refreshGreeting();
})();
