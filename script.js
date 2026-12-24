const PASSCODE = '280209';
const gift = document.querySelector('.gift');
const hint = document.querySelector('.hint');
const card = document.getElementById('card');
const lockForm = document.getElementById('lockForm');
const passcodeInput = document.getElementById('passcodeInput');
const lockError = document.getElementById('lockError');
const cardMessage = document.getElementById('card-message');

gift.addEventListener('click', () => {
    gift.classList.add('open');
    card.classList.add('show');
    document.body.classList.add('opened');

    if (hint) {
        hint.classList.add('hide');
    }

    setTimeout(() => passcodeInput.focus(), 700);
});

passcodeInput.addEventListener('input', () => {
    passcodeInput.value = passcodeInput.value.replace(/\D/g, '').slice(0, 6);
});

lockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = passcodeInput.value.trim();

    if (code === PASSCODE) {
        lockError.textContent = '';
        lockForm.hidden = true;
        cardMessage.hidden = false;
    } else {
        lockError.textContent = 'Wrong 6-digit passcode, try again.';
        lockForm.classList.remove('shake');
        void lockForm.offsetWidth;
        lockForm.classList.add('shake');
        passcodeInput.select();
    }
});