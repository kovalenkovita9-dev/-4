// js/main.js

let currentFontSize = 16; 

window.addEventListener('keydown', setupKeybinds);

document.addEventListener('DOMContentLoaded', () => {
    setupMenuHighlight();
    setupThemeToggle();
    setupFormValidation();
    loadUserDataFromLocalStorage();
    setDynamicDateInFooter();
    setupAccordion();
    manipulatePricesStyle();
    setupBurgerMenu();
});

function loadUserDataFromLocalStorage() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (nameInput) {
        const savedName = localStorage.getItem('userName');
        if (savedName) {
            nameInput.value = savedName;
        }
    }

    if (emailInput) {
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            emailInput.value = savedEmail;
        }
    }
}

function setupFormValidation() {
    const form = document.querySelector('#registrationModal form');
    const successMessage = document.getElementById('success-message');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            
            event.preventDefault(); 
            
            successMessage.style.display = 'none';

            if (validateForm(form)) {
                
                const formData = new FormData(form);
                const data = {};
                for (let [key, value] of formData.entries()) {
                    data[key] = value;
                }
                
                localStorage.setItem('userName', data.name);
                localStorage.setItem('userEmail', data.email);
                
                console.log('✅ Форма успішно надіслана. Дані:', data);
                
                form.reset();
                
                successMessage.textContent = 'Форма успішно надіслана! Ми зв\'яжемося з вами.';
                successMessage.style.display = 'block';

                setTimeout(() => {
                    document.getElementById("registrationModal").style.display = "none";
                }, 3000);

            } else {
                console.log('❌ Валідація не пройдена.');
            }
        });
    }
}

function validateForm(form) {
    let isValid = true;

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');
    
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    const toggleError = (inputElement, errorElement, message, condition) => {
        if (condition) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            inputElement.classList.add('input-error');
            isValid = false;
        } else {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            inputElement.classList.remove('input-error');
        }
    };
    
    toggleError(nameInput, nameError, 
                'Введіть коректне ім\'я (мінімум 3 символи).', 
                nameInput.value.trim().length < 3);
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    toggleError(emailInput, emailError, 
                'Введіть коректну адресу Email.', 
                !emailRegex.test(emailInput.value.trim()));

    toggleError(messageInput, messageError, 
                'Повідомлення має містити мінімум 10 символів.', 
                messageInput.value.trim().length < 10);

    return isValid;
}

function setupKeybinds(event) {
    const body = document.body;
    
    if (event.code === 'ArrowUp') {
        currentFontSize += 1;
        event.preventDefault(); 
    } else if (event.code === 'ArrowDown') {
        currentFontSize = Math.max(10, currentFontSize - 1); 
        event.preventDefault(); 
    } else {
        return; 
    }
    
    body.style.fontSize = `${currentFontSize}px`;
}

function setupMenuHighlight() {
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.classList.add('nav-highlight'); 
        });

        link.addEventListener('mouseout', () => {
            link.classList.remove('nav-highlight');
        });
    });
}

function setupThemeToggle() {
    const themeButton = document.getElementById('themeToggleBtn');
    
    const toggleTheme = () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
            themeButton.textContent = 'Світла тема';
        } else {
            localStorage.setItem('theme', 'light');
            themeButton.textContent = 'Темна тема';
        }
    };
    
    if (themeButton) {
        themeButton.addEventListener('click', toggleTheme);
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeButton) themeButton.textContent = 'Світла тема';
    } else {
        if (themeButton) themeButton.textContent = 'Темна тема';
    }
}

function setDynamicDateInFooter() {
    const copyrightElement = document.querySelector('.copyright p');
    if (copyrightElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = today.toLocaleDateString('uk-UA', options); 
        copyrightElement.textContent += ` | Оновлено: ${formattedDate}`;
    }
}

function setupAccordion() {
    const button = document.getElementById('showMoreBtn');
    const content = document.getElementById('more-content');

    if (button && content) {
        content.classList.add('is-hidden'); 
        
        button.addEventListener('click', () => {
            content.classList.toggle('is-hidden'); 
            
            if (content.classList.contains('is-hidden')) {
                button.textContent = 'Показати більше';
            } else {
                button.textContent = 'Приховати';
            }
        });
    }
}

function setupBurgerMenu() {
    const header = document.querySelector('header');
    const burgerBtn = document.querySelector('.burger-menu-btn');
    if (burgerBtn && header) {
        burgerBtn.addEventListener('click', () => {
            header.classList.toggle('menu-open'); 
            const isExpanded = header.classList.contains('menu-open');
            burgerBtn.setAttribute('aria-expanded', isExpanded);
        });
    }
}

function manipulatePricesStyle() {
    const cardContainers = document.querySelectorAll('.service-card');
    cardContainers.forEach(card => {
        card.style.textAlign = 'center'; 
    });

    const priceElements = document.querySelectorAll('.course-price');
    priceElements.forEach(element => {
        element.style.display = 'block'; 
        element.style.backgroundColor = '#5c4b4b'; 
        element.style.color = '#ffffff'; 
        element.style.fontWeight = 'bold'; 
        element.style.padding = '8px 15px'; 
        element.style.borderRadius = '4px';
        element.style.margin = '10px auto'; 
        element.style.width = 'fit-content'; 
    });
}

const modal = document.getElementById("registrationModal");
const openModalBtns = document.querySelectorAll(".open-modal-btn");
const span = document.querySelector(".close-btn"); 
const courseTitleElement = document.getElementById("courseTitle");
const courseSelectElement = document.getElementById("course-select");

openModalBtns.forEach(btn => {
    btn.onclick = function(e) {
        e.preventDefault();
        const courseName = this.getAttribute('data-course');
        
        courseTitleElement.textContent = courseName;

        for (let i = 0; i < courseSelectElement.options.length; i++) {
            const optionText = courseSelectElement.options[i].text;
            if (optionText.includes(courseName)) {
                courseSelectElement.value = courseSelectElement.options[i].value;
                break;
            }
        }
        modal.style.display = "flex";
        
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
        document.getElementById('success-message').style.display = 'none';
        
    }
});

if (span) {
    span.onclick = function() {
        modal.style.display = "none";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}