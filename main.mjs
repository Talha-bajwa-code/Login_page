// --- Premium Login Page Interactivity ---

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.querySelector('form');
  const passwordInput = document.getElementById('password_input');
  const lockIcon = document.getElementById('lock_icon');

  // 1. Password Visibility Toggle (Lock Icon Click)
  if (lockIcon && passwordInput) {
    // Icon pointer cursor set karne ke liye via JS style
    lockIcon.style.cursor = 'pointer';
    
    lockIcon.addEventListener('click', () => {
      // Toggle input type
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        lockIcon.setAttribute('name', 'lock-open-outline');
        lockIcon.style.color = '#d4af37'; // Gold color highlight when open
      } else {
        passwordInput.type = 'password';
        lockIcon.setAttribute('name', 'lock-closed-outline');
        lockIcon.style.color = ''; // Reset to default CSS color
      }
    });
  }

  // 2. Premium Form Submission Handler
  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault(); // Prevent default page reload

      const emailInput = document.querySelector('.userText');
      const submitBtn = document.querySelector('.btn-premium');

      if (!emailInput.value || !passwordInput.value) return;

      // Button par loading effect dikhane ke liye
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span><i class="fas fa-spinner fa-spin"></i> Connecting...</span>`;
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.8';

      // Mock API Delay (Simulating luxury authenticating experience)
      setTimeout(() => {
        // Aap yahan apni Firebase, Node.js ya koi bhi authentication logic add kar sakte hain
        console.log("Authenticating:", emailInput.value);

        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.style.pointerEvents = 'all';
        submitBtn.style.opacity = '1';

        // Optional: Success animation or redirect
        alert(`Welcome back! Authenticated as: ${emailInput.value}`);
      }, 1500); 
    });
  }
});

// 3. Global Focus/Blur Handlers (HTML mein onfocus/onblur ke liye safe backup)
// Chunkay humne advance CSS floating labels use kiye hain, in functions ki ab visual zaroorat nahi,
// lekin HTML errors se bachne ke liye inko global scope mein define kiya hai:
window.handle_focus = function(event) {
  const parent = event.target.closest('.input-box');
  if (parent) {
    parent.classList.add('is-focused');
  }
};

window.handle_blur = function(event) {
  const parent = event.target.closest('.input-box');
  if (parent && !event.target.value) {
    parent.classList.remove('is-focused');
  }
};