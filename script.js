// Contact form validation and feedback
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameFeedback = document.getElementById('name-feedback');
    const emailFeedback = document.getElementById('email-feedback');
    const messageFeedback = document.getElementById('message-feedback');
    const statusDiv = document.getElementById('form-status');

    function validateName() {
        if (!nameInput.value.trim()) {
            nameFeedback.textContent = 'Name is required.';
            return false;
        }
        nameFeedback.textContent = '';
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
        if (!email) {
            emailFeedback.textContent = 'Email is required.';
            return false;
        } else if (!valid) {
            emailFeedback.textContent = 'Please enter a valid email.';
            return false;
        }
        emailFeedback.textContent = '';
        return true;
    }

    function validateMessage() {
        if (!messageInput.value.trim()) {
            messageFeedback.textContent = 'Message is required.';
            return false;
        }
        messageFeedback.textContent = '';
        return true;
    }

    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const validName = validateName();
        const validEmail = validateEmail();
        const validMessage = validateMessage();
        if (validName && validEmail && validMessage) {
            statusDiv.textContent = 'Thank you! Your message has been sent.';
            statusDiv.style.color = 'green';
            form.reset();
            nameFeedback.textContent = '';
            emailFeedback.textContent = '';
            messageFeedback.textContent = '';
        } else {
            statusDiv.textContent = 'Please fix the errors above.';
            statusDiv.style.color = 'red';
        }
    });
});

// Lightbox effect for project images
document.addEventListener('DOMContentLoaded', function () {
    const lightboxImgs = document.querySelectorAll('.lightbox-img');
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('lightbox-close');

    lightboxImgs.forEach(img => {
        img.addEventListener('click', function () {
            modalImg.src = img.src;
            modal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
        modalImg.src = '';
    });

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            modalImg.src = '';
        }
    });
});

// Filter projects by category
// Filter projects by search keyword or category
function filterProjects(category) {
    const projects = document.querySelectorAll('#projects article');
    const search = category.trim().toLowerCase();
    projects.forEach(project => {
        const category = project.dataset.category ? project.dataset.category.toLowerCase() : '';
        const text = project.textContent.toLowerCase();
        if (!search || category.includes(search) || text.includes(search)) {
            project.style.display = '';
        } else {
            project.style.display = 'none';
        }
    });
}

// Enable smooth scrolling for internal navigation links
document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = link.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Toggles the navigation menu visibility
function toggleMenu() {
    console.log("Toggle menu called");
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        if (navMenu.style.display === 'none') {
            navMenu.style.display = 'block';
        } else {
            navMenu.style.display = 'none';
        }
    }

}
