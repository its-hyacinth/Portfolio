document.addEventListener('DOMContentLoaded', () => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    var TxtType = function(el, toRotate, period) {
        this.toRotate = toRotate;
        this.el = el;
        this.loopNum = 0;
        this.period = parseInt(period, 10) || 500;
        this.txt = '';
        this.tick();
        this.isDeleting = false;
    };

    TxtType.prototype.tick = function() {
        var i = this.loopNum % this.toRotate.length;
        var fullTxt = this.toRotate[i];

        if (this.isDeleting) {
        this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
        this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.el.innerHTML = '<span class="wrap">'+this.txt+'</span>';

        var that = this;
        var delta = 200 - Math.random() * 100;

        if (this.isDeleting) { delta /= 2; }

        if (!this.isDeleting && this.txt === fullTxt) {
        delta = this.period;
        this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
        this.isDeleting = false;
        this.loopNum++;
        delta = 500;
        }

        setTimeout(function() {
        that.tick();
        }, delta);
    };

    window.onload = function() {
        var elements = document.getElementsByClassName('typewrite');
        for (var i=0; i<elements.length; i++) {
            var toRotate = elements[i].getAttribute('data-type');
            var period = elements[i].getAttribute('data-period');
            if (toRotate) {
              new TxtType(elements[i], JSON.parse(toRotate), period);
            }
        }
        var css = document.createElement("style");
        css.type = "text/css";
        css.innerHTML = ".typewrite > .wrap { border-right: 0.08em solid #a67d45}";
        document.body.appendChild(css);
    };

    const slides = document.querySelector('.slides');
    
    slides.addEventListener('contentchanged', () => {
        animate(slides);
    });
    
    animate(slides);
      
      
    function animate(slides) {
        if (window.innerWidth > 768) {
            const slidesLength = slides.querySelectorAll('li').length;
        
            if (slidesLength > 3) {
                const clonedSlides = slides.querySelectorAll('li:nth-last-child(-n+3)');
                clonedSlides.forEach(slide => {
                const clone = slide.cloneNode(true);
                slides.prepend(clone);
                });
            
                slides.classList.add('animate');
                slides.style.animationDuration = slidesLength * 10 + 's';
            }
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
        });
    });
    });

    // Intersection Observer for animating elements on scroll
    const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Reset the animation
        entry.target.style.animation = 'none';
        entry.target.offsetHeight; // Trigger reflow
        entry.target.style.animation = null;
        } else {
        entry.target.classList.remove('is-visible');
        }
    });
    }, { threshold: 0.1 });

    document.querySelectorAll('#hero, #about, #services, #testimonials, .skill-container, .service-container, .experience-item, .testimonial-card').forEach((el) => {
        el.classList.add('animate-on-scroll');
        animateOnScroll.observe(el);
    });

    
    // Toggle sidemenu on mobile
    const burgerIcon = document.querySelector('.burger-icon');
    const sidemenu = document.getElementById('sidemenu');
    const mainContent = document.getElementById('main-content');

    function handleMediaQueryChange(data) {
        sidemenu.style.visibility = data ? 'hidden' : 'visible';
        mainContent.style.marginLeft = data ? '0vw' : '19vw';
        mainContent.style.width = data ? '100vw' : '80vw';
    }


    handleMediaQueryChange(window.innerWidth <= 768);

    mediaQuery.addEventListener('change', () => handleMediaQueryChange(mediaQuery.matches)) ;

    function toggleMenu() {   
        if (mediaQuery.matches) {
            mainContent.style.width = sidemenu.style.visibility === 'visible' ? '100vw' : '60vw';
            sidemenu.style.visibility = sidemenu.style.visibility === 'visible' ? 'hidden' : 'visible';
            mainContent.style.marginLeft = sidemenu.style.visibility === 'visible' ? '40vw' : '0vw';
        } else {
            mainContent.style.width = sidemenu.style.visibility === 'visible' ? '100vw' : '83vw';
            sidemenu.style.visibility = sidemenu.style.visibility === 'visible' ? 'hidden' : 'visible';
            mainContent.style.marginLeft = sidemenu.style.visibility === 'visible' ? '19vw' : '0vw';
        }
    }
    
    burgerIcon.addEventListener('click', toggleMenu);

    const myServicesBtn = document.getElementById('myServices');
    myServicesBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const servicesSection = document.getElementById('services');
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    const responsibilitiesContainer = document.querySelector('.responsibilities-container');

    document.querySelector('.prev').addEventListener('click', () => {
        responsibilitiesContainer.scrollBy({ left: -300, behavior: 'smooth' });
    });

    document.querySelector('.next').addEventListener('click', () => {
        responsibilitiesContainer.scrollBy({ left: 300, behavior: 'smooth' });
    });

});

