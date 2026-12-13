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
        // const originalText = buttonElement.textContent;
        // buttonElement.textContent = "Copied";

        // copyIcon.hidden = true;
        // checkIcon.hidden = false;

        copyIcon.setAttribute('display', 'none');

        copyIcon.classList.remove('active');
        
        // checkIcon.setAttribute('display', 'flex');
        
        
        buttonElement.classList.add('copied');

        checkIcon.classList.add('active');

        // checkIcon.setAttribute('visibility', 'visible');

        setTimeout(() => {
            // buttonElement.textContent = originalText;
            // buttonElement.classList.remove('copied');
            // copyIcon.hidden = false;
            // checkIcon.hidden = true;

            
            // checkIcon.setAttribute('display', 'none');
            // copyIcon.setAttribute('display', 'none');
            
            checkIcon.classList.remove('active');

            buttonElement.classList.remove('copied');
            copyIcon.classList.add('active');
        }, 2000);
    });
}