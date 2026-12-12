"use strict";
// HAMBURGER MENU //////////////////////////////////////////////////////////////////////////
const hamMenu = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('#about-work');

hamMenu.addEventListener('click', () =>  {
    navMenu.classList.toggle('active');
});