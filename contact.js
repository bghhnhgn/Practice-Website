// Contact Form Validation and Submission
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Simple email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form validation
function validateForm() {
    let isValid = true;
    const errorMessages = [];

    // Name validation
    if (nameInput.value.trim() === '') {
        isValid = false;
        errorMessages.push('Please enter your name');
        nameInput.classList.add('error');
    } else {
        nameInput.classList.remove('error');
    }

    // Email validation
    if (!isValidEmail(emailInput.value)) {
        isValid = false;
        errorMessages.push('Please enter a valid email address');
        emailInput.classList.add('error');
    } else {
        emailInput.classList.remove('error');
    }

    // Message validation
    if (messageInput.value.trim() === '') {
        isValid = false;
        errorMessages.push('Please enter your message');
        messageInput.classList.add('error');
    } else {
        messageInput.classList.remove('error');
    }

    return { isValid, errorMessages };
}

// Handle form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const { isValid, errorMessages } = validateForm();

    if (!isValid) {
        // Display error messages
        alert(errorMessages.join('\n'));
        return;
    }

    // Prepare form data
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
    };

    try {
        // Simulate form submission (replace with actual API endpoint)
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Clear form
        contactForm.reset();
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('Sorry, there was an error submitting your message. Please try again later.');
    }
});