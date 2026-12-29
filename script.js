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
    const copyIcon = buttonElement.querySelector('.icon-copy');
    const checkIcon = buttonElement.querySelector('.icon-check');

    navigator.clipboard.writeText(email).then(() => {

        copyIcon.setAttribute('display', 'none');

        copyIcon.classList.remove('active');
        
        buttonElement.classList.add('copied');

        checkIcon.classList.add('active');

        setTimeout(() => {
            
            checkIcon.classList.remove('active');

            buttonElement.classList.remove('copied');
            copyIcon.classList.add('active');
        }, 2000);
    });
}