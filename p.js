const sections = [document.getElementById('hero'), document.getElementById('works'), document.getElementById('contact-form')];
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', function () {
    let scrollPos = window.scrollY || window.pageYOffset;

    sections.forEach(section => {
        const offsetTop = section.offsetTop - 150;
        const offsetBottom = offsetTop + section.offsetHeight;
        const id = section.id;

        if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

