(function ($) {
    "use strict";

    // Enhanced Spinner Animation
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').fadeOut(500, function () {
                    $(this).remove(); // Removes the loader completely after fading out
                });
            }
        }, 2000); // Display for at least 2 seconds
    };
    spinner();
    
    // Initiate the wowjs
    new WOW().init();

// Sticky Navbar
$(window).scroll(function () {
    if ($(this).scrollTop() > 45) {
        $('.nav-bar').addClass('sticky-top');
        $('.nav-bar').css('position', 'fixed');
        $('.nav-bar').css('top', '0');
        $('.nav-bar').css('width', '100%');
        $('.nav-bar').css('background', 'rgba(255, 255, 255, 0.9)');
    } else {
        $('.nav-bar').removeClass('sticky-top');
        $('.nav-bar').css('position', 'fixed');
        $('.nav-bar').css('background', 'rgba(255, 255, 255, 0.85)');
    }
});
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Header carousel - Handled by React HeaderCarousel component
    // $(".header-carousel").owlCarousel({
    //     autoplay: true,
    //     smartSpeed: 1500,
    //     items: 1,
    //     dots: true,
    //     loop: true,
    //     nav: true,
    //     navText: [
    //         '<i class="bi bi-chevron-left"></i>',
    //         '<i class="bi bi-chevron-right"></i>'
    //     ]
    // });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 24,
        dots: false,
        loop: true,
        nav: true,
        navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            992: {
                items: 2
            }
        }
    });

})(jQuery);
