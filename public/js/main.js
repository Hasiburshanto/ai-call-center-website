// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Logic for the dashboard consent button
    const consentCheckbox = document.getElementById('consent');
    const submitBtn = document.getElementById('submit-btn');

    if (consentCheckbox && submitBtn) {
        consentCheckbox.addEventListener('change', () => {
            submitBtn.disabled = !consentCheckbox.checked;
        });
        submitBtn.addEventListener('click', () => {
            window.location.href = '/submit';
        });
    }
});

// Function to handle login form submission
function handleLogin(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert(data.message);
            window.location.href = '/dashboard';
        } else {
            alert('লগইন ব্যর্থ হয়েছে।');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('একটি অপ্রত্যাশিত ত্রুটি হয়েছে।');
    });
}

// Function to handle text submission
function handleTextSubmission(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    fetch('/api/data/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('আপনার ডেটা সফলভাবে জমা দেওয়া হয়েছে!');
            window.location.href = '/dashboard';
        } else {
            alert('ডেটা জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('একটি অপ্রত্যাশিত ত্রুটি হয়েছে।');
    });
}
