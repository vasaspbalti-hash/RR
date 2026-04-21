function mobileMenu() {
    var navbar = document.getElementsByTagName("navbar")[0];
    if (!navbar) {
        return;
    }

    navbar.classList.toggle("mobile");
}

document.addEventListener("DOMContentLoaded", function () {
    var navbar = document.getElementsByTagName("navbar")[0];
    var melody = document.getElementById("hero-melody");
    var melodyToggle = document.getElementById("melody-toggle");
    if (!navbar) {
        if (melody && melodyToggle) {
            melodyToggle.addEventListener("click", function () {
                if (melody.paused) {
                    melody.play();
                    melodyToggle.textContent = "Pause";
                } else {
                    melody.pause();
                    melody.currentTime = 0;
                    melodyToggle.textContent = "Melody";
                }
            });

            melody.addEventListener("ended", function () {
                melodyToggle.textContent = "Melody";
            });
        }
        return;
    }

    var links = navbar.getElementsByTagName("a");
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener("click", function () {
            if (window.innerWidth <= 800) {
                navbar.classList.remove("mobile");
            }
        });
    }

    window.addEventListener("resize", function () {
        if (window.innerWidth > 800) {
            navbar.classList.remove("mobile");
        }
    });

    if (melody && melodyToggle) {
        melodyToggle.addEventListener("click", function () {
            if (melody.paused) {
                melody.play();
                melodyToggle.textContent = "Pause";
            } else {
                melody.pause();
                melody.currentTime = 0;
                melodyToggle.textContent = "Melody";
            }
        });

        melody.addEventListener("ended", function () {
            melodyToggle.textContent = "Melody";
        });
    }
});
