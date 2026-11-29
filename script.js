/**
 * A tabok közötti váltás kezelése a data-tab attribútum alapján.
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.tab;

            tabButtons.forEach((btn) => btn.classList.remove('active'));
            tabContents.forEach((section) => section.classList.remove('active'));

            button.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initTabs);
