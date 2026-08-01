document.addEventListener('DOMContentLoaded', () => {
    // Handle radio card selection
    const radioCards = document.querySelectorAll('.radio-card');
    
    radioCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected class from all
            radioCards.forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked
            card.classList.add('selected');
            // Check the internal radio button
            const radio = card.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });

    // Handle form validation for enabling submit button
    const repoNameInput = document.getElementById('repo-name');
    const submitBtn = document.querySelector('.btn-submit');
    
    repoNameInput.addEventListener('input', (e) => {
        if (e.target.value.trim().length > 0) {
            submitBtn.removeAttribute('disabled');
        } else {
            submitBtn.setAttribute('disabled', 'true');
        }
    });

    // Handle suggestion clicking
    const suggestion = document.querySelector('.suggestion');
    suggestion.addEventListener('click', () => {
        repoNameInput.value = suggestion.textContent;
        // Trigger input event to enable the button
        repoNameInput.dispatchEvent(new Event('input'));
    });

    // Handle description character count
    const descInput = document.getElementById('description');
    const charCount = document.querySelector('.char-count');
    
    descInput.addEventListener('input', (e) => {
        const length = e.target.value.length;
        charCount.textContent = `${length} / 350 characters`;
        
        if (length > 350) {
            charCount.style.color = 'var(--danger)';
            // Prevent further input
            e.target.value = e.target.value.substring(0, 350);
            charCount.textContent = `350 / 350 characters`;
        } else {
            charCount.style.color = 'var(--text-muted)';
        }
    });

    // Form submission
    const form = document.getElementById('create-repo-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple loading animation on button
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating...';
        submitBtn.setAttribute('disabled', 'true');
        
        setTimeout(() => {
            alert('Repository created successfully! (Mock Action)');
            submitBtn.innerHTML = originalText;
            submitBtn.removeAttribute('disabled');
        }, 1500);
    });
});
