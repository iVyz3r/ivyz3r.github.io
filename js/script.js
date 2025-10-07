document.addEventListener("DOMContentLoaded", function () {
    function changeSection() {
        let hash = window.location.hash.substring(1);
        
        if (!hash) {
            hash = "arc";
        }
     
        document.querySelectorAll(".section").forEach(section => {
            section.classList.remove("active");
        });
        
        const activeSection = document.getElementById(hash);
        if (activeSection) {
            activeSection.classList.add("active");
        }

        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        const activeNavItem = document.querySelector(`.nav-item a[href="#${hash}"]`);
        if (activeNavItem) {
            activeNavItem.parentElement.classList.add("active");
        }
    }
    
    window.addEventListener("hashchange", changeSection);

    changeSection();
});

window.onload = function() {
    if (!window.location.hash) {
        window.location.hash = "#clnjv";
    }
};

window.onload = function() {
    // eliminar index.html
    if (window.location.pathname.endsWith("index.html")) {
        window.history.replaceState(null, "", window.location.pathname.replace("index.html", "") + window.location.hash);
    }
    
    // agrega "#start"
    if (!window.location.hash) {
        window.location.hash = "#clnjv";
    }
};