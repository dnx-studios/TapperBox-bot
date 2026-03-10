document.addEventListener('DOMContentLoaded', () => {
    const dnxTrigger = document.getElementById('dnx-trigger');
    const dnxSection = document.getElementById('dnx-section');
    const closeDnxBtn = document.getElementById('close-dnx');
    const mainContent = document.getElementById('main-content');

    // Open DNX Section
    dnxTrigger.addEventListener('click', () => {
        dnxSection.classList.add('active');
        // Prevent scrolling on the main page while modal is open
        document.body.style.overflow = 'hidden';
    });

    // Close DNX Section
    closeDnxBtn.addEventListener('click', () => {
        dnxSection.classList.remove('active');
        // Restore scrolling
        document.body.style.overflow = 'auto';
    });

    // Also close if hitting escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dnxSection.classList.contains('active')) {
            dnxSection.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});
