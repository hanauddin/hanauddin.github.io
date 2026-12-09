$(document).ready(function(){

    // Sticky navbar and scroll-up button
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }

        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // Scroll to the top
    $('.scroll-up-btn').click(function(){
        $('html').css("scrollBehavior", "auto");
        $('html, body').animate({scrollTop: 0});
    });

    // Navigation links
    $('.navbar .menu li a').click(function(){
        $('html').css("scrollBehavior", "smooth");
        $('.navbar .menu').removeClass("active");
        $('.menu-btn i').removeClass("active");
    });

    // Mobile navigation menu
    $('.navbar .max-width > .menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // Homepage typing animation
    if(document.querySelector(".typing")){
        new Typed(".typing", {
            strings: [
                "a Computer Science Teacher",
                "a Former Software Developer",
                "an EdTech Enthusiast",
                "a Lifelong Learner",
                "Passionate About Education"
            ],
            typeSpeed: 80,
            backSpeed: 40,
            backDelay: 1800,
            loop: true
        });
    }

    // Personal interests typing animation
    if(document.querySelector(".typing-2")){
        new Typed(".typing-2", {
            strings: [
                "Drawing",
                "Animation",
                "Travelling",
                "Technology"
            ],
            typeSpeed: 100,
            backSpeed: 60,
            loop: true
        });
    }

    // Artwork carousel
    $('.carousel').not('.owl-loaded').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
                nav: false
            },
            600: {
                items: 2,
                nav: false
            },
            1000: {
                items: 3,
                nav: false
            }
        }
    });

    // Lesson plan filtering
    $('.lesson-filter, .filter-btn').click(function(){
        var filter = $(this).attr('data-filter');

        if(!filter) return;

        $('.lesson-filter, .filter-btn').removeClass('active');
        $(this).addClass('active');

        $('.lesson-card').each(function(){
            if(filter === 'all' ||
               $(this).attr('data-category') === filter){
                $(this).show();
            }else{
                $(this).hide();
            }
        });
    });

});
