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

document.addEventListener('DOMContentLoaded', function() {
    initTabs();

    var dropdown = document.getElementById("city-select");
    var iframeContainer = document.getElementById("iframe-container");

    function updateIframe() {
        iframeContainer.innerHTML = "";
        var iframe = document.createElement("iframe");
        iframe.src = "https://naslovi.net/vremenska-prognoza/" + dropdown.value;
        iframe.width = "600px";
        iframe.height = "600px";
        iframe.style.border = "1px solid black";

        iframeContainer.appendChild(iframe);
    }

    dropdown.addEventListener("change", updateIframe);
    updateIframe(); 
});




