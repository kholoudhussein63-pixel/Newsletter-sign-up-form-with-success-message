const signUpForm = document.getElementById('sign-up-form');
const emailInput = document.getElementById('email');
const signUpCard = document.getElementById('sign-up-card');
const resultCard = document.getElementById('result-card');
const dismissBtn = document.getElementById('Dismiss-btn');
const errorText = document.getElementById('error-massage');
const mainContainer = document.querySelector('.main-container');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

signUpForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailValue = emailInput.value.trim();

    if (validateEmail(emailValue)) {
        signUpCard.classList.remove('input-error');
        
        signUpCard.style.display = 'none';
        resultCard.style.display = 'flex';
        mainContainer.classList.add('success-state');
    } else {
        signUpCard.classList.add('input-error');
    }
});

dismissBtn.addEventListener('click', function() {
    resultCard.style.display = 'none';
    signUpCard.style.display = 'flex';
    mainContainer.classList.remove('success-state');
    
    emailInput.value = '';
    signUpCard.classList.remove('input-error');
});