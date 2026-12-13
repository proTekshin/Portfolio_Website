"use strict";
// HAMBURGER MENU //////////////////////////////////////////////////////////////////////////
const hamMenu = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('#about-work');

hamMenu.addEventListener('click', () =>  {
    navMenu.classList.toggle('active');
});

// CONTACT EMAIL FUNCTIONALITY /////////////////////////////////////////////////////////////
function getEmail(element) {
    const link = element.parentElement.querySelector('.protected-email');
    return `${link.dataset.user}@${link.dataset.domain}`;
}

function openEmail(linkElement) {
    linkElement.href = 'mailto:' + getEmail(linkElement);
}

function copyEmail(buttonElement) {
    const email = getEmail(buttonElement);

    navigator.clipboard.writeText(email).then(() => {
        const originalText = buttonElement.textContent;
        buttonElement.textContent = "Copied";
        buttonElement.classList.add('copied');

        setTimeout(() => {
            buttonElement.textContent = originalText;
            buttonElement.classList.remove('copied');
        }, 2000);
    });
}