
console.log("Koshitha Portfolio Loaded!");

document.addEventListener("DOMContentLoaded", function () {

   //..............

    const profileImages = document.querySelectorAll(
        ".home-image img, .about-image img"
    );

    profileImages.forEach(function (image) {

        image.addEventListener("error", function () {
            console.log("Image not found. Check images/profile.jpg");
        });

    });

//....................
    

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Thank you! Your message form is working.");

            contactForm.reset();

        });

    }


   //...................

    const sections = document.querySelectorAll(
        ".about, .skills, .projects, .education, .contact"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.1
        });

        sections.forEach(function (section) {

            section.classList.add("reveal");

            observer.observe(section);

        });

    } else {

        sections.forEach(function (section) {
            section.classList.add("active");
        });

    }


    
    // TYPING ANIMATION.............................
    
    

    const typingElement = document.getElementById("typing-name");

    if (typingElement && !typingElement.dataset.started) {

        typingElement.dataset.started = "true";

        const name = "Koshitha";

        let index = 0;

        typingElement.textContent = "";

        function typeName() {

            if (index < name.length) {

                typingElement.textContent += name.charAt(index);

                index++;

                setTimeout(typeName, 180);

            }

        }

        typeName();

    }


   
    // 5. BACK..............................
   

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});
