/* ============================================================
    [Mastering JavaScript]

    Theme Name  : HavioTop        
    Description : HavioTop - Online Recharge & Payment Platform.
    Author      : coUI         
    Author URL  : https://themeforest.net/user/coui  
    Version     : 1.0.1

============================================================== */
/*
========================================
*********** TABLE OF CONTENTS **********
 
    01. Header Hide Click On Body
    02. Header Sticky
    03. Scroll To Top
    04. Header Hide Scroll Bar
    05. Small Device Header Menu
    06. Add Attribute For Bg Image
    07. add active class to ul>li
    08. Text Circle
    09. Nice Select
    10. Owl Carousel
    11. Counter
    12. Sidebar Menu
    13. Service
    14. FAQ
    15. AOS
    16. GSAP Code
      - Hero section
      - App section
      - Counter section
      - Blog Details section
      - Service Accordion
      - Hero section
      - Hero section
    17. Cursor
    18. Preloader

========================================
*/

(function ($) {
  'use strict';

  // ============== Header Hide Click On Body Js Start ========
  $('.header-button').on('click', function () {
    $('.body-overlay').toggleClass('show');
  });
  $('.body-overlay').on('click', function () {
    $('.header-button').trigger('click');
    $(this).removeClass('show');
  });
  // =============== Header Hide Click On Body Js End =========

  // // ========================= Header Sticky Js Start ==============
  $(window).on('scroll', function () {
    if ($(window).scrollTop() >= 300) {
      $('.header').addClass('fixed-header');
    } else {
      $('.header').removeClass('fixed-header');
    }
  });
  // // ========================= Header Sticky Js End===================

  // //============================ Scroll To Top Icon Js Start =========
  var btn = $('.scroll-top');

  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 300) {
      btn.addClass('show');
    } else {
      btn.removeClass('show');
    }
  });

  btn.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({
      scrollTop: 0
    }, '300');
  });

  // ========================== Header Hide Scroll Bar Js Start =====================
  $('.navbar-toggler.header-button').on('click', function () {
    $('body').toggleClass('scroll-hide-sm');
  });
  $('.body-overlay').on('click', function () {
    $('body').removeClass('scroll-hide-sm');
  });
  // ========================== Header Hide Scroll Bar Js End =====================

  // ========================== Small Device Header Menu On Click Dropdown menu collapse Stop Js Start =====================
  $('.dropdown-item').on('click', function () {
    $(this).closest('.dropdown-menu').addClass('d-block');
  });
  // ========================== Small Device Header Menu On Click Dropdown menu collapse Stop Js End =====================

  // ========================== Add Attribute For Bg Image Js Start =====================
  $('.bg-img').css('background-image', function () {
    var bg = 'url(' + $(this).data('background-image') + ')';
    return bg;
  });
  // ========================== Add Attribute For Bg Image Js End =====================


  // ========================= Text Circle Js Start ===================
  document.querySelectorAll('.footer__circle__text').forEach((circleText) => {
    const textElement = circleText.querySelector("p");
    if (textElement) {
      textElement.innerHTML = textElement.innerText
        .split("")
        .map((char, i) => `<span style="transform:rotate(${i * 7.8}deg)">${char}</span>`)
        .join("");
    }
  });
  // ========================= Text Circle Js End ===================


  // ========================= Nice Select Js Start ===================
  if ($('select').length) {
    $('select').niceSelect();
  }
  // ========================= Nice Select Js End ===================


  // ========================= Owl Carousel Js Start ===================
  if ($('.testimonial__wrap').length) $('.testimonial__wrap').owlCarousel({
    dots: true,
    loop: true,
    nav: false,
    navText: ['<i class="fas fa-long-arrow-alt-left"></i>', '<i class="fas fa-long-arrow-alt-right"></i>'],
    autoplay: true,
    smartSpeed: 2000,
    autoplayTimeout: 3500,
    items: 3,
    margin: 22,
    slideToScroll: 1,
    center: true,
    autoplayHoverPause: true,
    stagePadding: 28,

    responsive: {
      0: {
        items: 1,
        stagePadding: 16,
        margin: 14,
      },
      320: {
        items: 1,
        stagePadding: 16,
        margin: 16,
      },
      450: {
        items: 1,
        stagePadding: 20,
        margin: 18,
      },
      575: {
        items: 2,
        stagePadding: 16,
        margin: 18,
      },
      768: {
        items: 2,
        stagePadding: 18,
        margin: 20,
      },
      992: {
        items: 2,
        stagePadding: 22,
        margin: 22,
      },
      1100: {
        items: 2,
        stagePadding: 24,
        margin: 22,
      },
      1200: {
        items: 3,
        stagePadding: 24,
        margin: 22,
      },
      1360: {
        items: 3,
        stagePadding: 28,
        margin: 24,
      },
      1449: {
        items: 3,
        stagePadding: 28,
        margin: 24,
      },
      1500: {
        items: 3,
        stagePadding: 32,
        margin: 26,
      },
      1600: {
        items: 3,
        stagePadding: 36,
        margin: 28,
      },
      1700: {
        items: 3,
        stagePadding: 40,
        margin: 28,
      }
    }
  });
  // ========================= Owl Carousel Js End ===================


  // ========================= Owl Carousel Js Start ===================
  if ($('.payment__main__slider').length) $('.payment__main__slider').owlCarousel({
    dots: false,
    loop: true,
    nav: false,
    navText: ['<i class="fas fa-long-arrow-alt-left"></i>', '<i class="fas fa-long-arrow-alt-right"></i>'],
    autoplay: true,
    smartSpeed: 3000,
    autoplayTimeout: 4500,
    items: 1,
    margin: 20,
    slideToScroll: 1,
    autoplayHoverPause: false,
  });
  // ========================= Owl Carousel Js End ===================


  // ========================= Owl Carousel Js Start ===================
  if ($('.service__brand__main').length) $('.service__brand__main').owlCarousel({
    dots: false,
    loop: true,
    nav: false,
    navText: ['<i class="fas fa-long-arrow-alt-left"></i>', '<i class="fas fa-long-arrow-alt-right"></i>'],
    autoplay: true,
    smartSpeed: 3000,
    autoplayTimeout: 2500,
    items: 6,
    margin: 40,
    slideToScroll: 1,
    autoplayHoverPause: false,
    responsive: {
      0: {
        items: 1,
        center: true,
        margin: 20,
      },
      320: {
        items: 2,
        center: true,
        margin: 20,
      },
      450: {
        items: 3,
        center: true,
        margin: 20,
      },
      575: {
        items: 3,
      },
      768: {
        items: 4,
      },
      992: {
        items: 5,
      },
      1100: {
        items: 5,
      },
      1200: {
        items: 6,
      },
    }
  });
  // ========================= Owl Carousel Js End ===================


  // ========================= Counter Js Start ===================
  if ($('.counter').length) {
    $('.counter').counterUp({
      delay: 10,
      time: 1000,
    });
  }
  // ========================= Counter Js End ===================


  // ================== Sidebar Menu Js Start ===============
  // Sidebar Dropdown Menu Start
  $(document).on('click', '.has-dropdown > a', function () {
    $('.sidebar-submenu').slideUp(200);
    if ($(this).parent().hasClass('active')) {
      $('.has-dropdown').removeClass('active');
      $(this).parent().removeClass('active');
    } else {
      $('.has-dropdown').removeClass('active');
      $(this).next('.sidebar-submenu').slideDown(200);
      $(this).parent().addClass('active');
    }
  });
  // Sidebar Dropdown Menu End
  // Sidebar Icon & Overlay js
  $('.navigation-bar').on('click', function () {
    $('.sidebar-menu').addClass('show-sidebar');
    $('.sidebar-overlay').addClass('show');
  });
  $('.sidebar-menu__close, .sidebar-overlay').on('click', function () {
    $('.sidebar-menu').removeClass('show-sidebar');
    $('.sidebar-overlay').removeClass('show');
  });
  // Sidebar Icon & Overlay js
  // ===================== Sidebar Menu Js End =================


  // ========================= Service hover add class Js Start =====================
  $(".service__main__single").on("mouseenter", function () {
    $(".service__main__single").removeClass("active");
    $(this).addClass("active");
  });

  $(".service__main__single").on("mouseleave", function () {
    $(".service__main__single").removeClass("active"); // Remove class from all elements
    $(this).addClass("active"); // Add class only to the last hovered element
  });
  // ========================= Service hover add class Js End =====================


  // ========================= FAQ Js Start =====================
  if ($('.accordion').length) {
    const ACCORDION_SELECTOR = '.accordion'; // Accordion container selector
    const ACTIVE_CLASS = 'active'; // Class to toggle on accordion item

    initializeAccordionToggler();

    function initializeAccordionToggler() {
      $(ACCORDION_SELECTOR).on('show.bs.collapse hide.bs.collapse', function (event) {
        const $accordionItem = $(event.target).closest('.accordion-item');

        // Toggle 'active' class based on event type
        $accordionItem.toggleClass(ACTIVE_CLASS, event.type === 'show');
      });
    }
  }
  // ========================= FAQ Js End =====================


  // ========================= AOS Js Start =====================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      easing: 'ease-out-cubic',
      duration: 650,
      once: true,
      mirror: false,
      offset: 40,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }
  // ========================= AOS Js End =====================

  // ========================= Nested Dropdown Js Start =====================
  // Keep Products (and other nav) dropdown open when moving to Custom Checkout, Hyper Checkout, Orchestration
  $('.navbar .nav-item.dropdown .dropdown-toggle').attr('data-bs-auto-close', 'outside');

  // --- Desktop: hover-based open/close so menu NEVER closes while moving cursor to menu items ---
  var navDropdownCloseTimer = null;
  function closeAllNavDropdowns() {
    $('.navbar .nav-item.dropdown .dropdown-toggle').each(function() {
      var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getInstance(this);
      if (dd) dd.hide();
    });
  }
  function showNavDropdown($navItem) {
    var $toggle = $navItem.find('.dropdown-toggle').eq(0);
    if ($toggle.length) {
      var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getOrCreateInstance($toggle[0]);
      if (dd) dd.show();
    }
  }
  function closeOtherNavDropdowns($exceptNavItem) {
    closingFromOutsideClick = true;
    $('.navbar .nav-item.dropdown').each(function() {
      if ($(this).is($exceptNavItem)) return;
      var $t = $(this).find('.dropdown-toggle').eq(0);
      var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getInstance($t[0]);
      if (dd) dd.hide();
    });
    setTimeout(function() { closingFromOutsideClick = false; }, 0);
  }
  $(document).on('mouseenter', '.navbar .nav-item.dropdown', function() {
    if (window.innerWidth <= 991) return;
    clearTimeout(navDropdownCloseTimer);
    navDropdownCloseTimer = null;
    var $nav = $(this);
    closeOtherNavDropdowns($nav);
    showNavDropdown($nav);
  });
  $(document).on('mouseleave', '.navbar .nav-item.dropdown', function() {
    if (window.innerWidth <= 991) return;
    var $nav = $(this);
    navDropdownCloseTimer = setTimeout(function() {
    if (!$nav.find('.dropdown-toggle').is(':hover') && !$nav.find('.dropdown-menu').is(':hover')) {
      var $t = $nav.find('.dropdown-toggle').eq(0);
      var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getInstance($t[0]);
      if (dd) dd.hide();
    }
    navDropdownCloseTimer = null;
    }, 200);
  });
  $(document).on('mouseenter', '.navbar .nav-item.dropdown .dropdown-menu', function() {
    if (window.innerWidth <= 991) return;
    clearTimeout(navDropdownCloseTimer);
    navDropdownCloseTimer = null;
  });
  $(document).on('mouseleave', '.navbar .nav-item.dropdown .dropdown-menu', function() {
    if (window.innerWidth <= 991) return;
    var $menu = $(this);
    var $nav = $menu.closest('.nav-item.dropdown');
    navDropdownCloseTimer = setTimeout(function() {
      var $t = $nav.find('.dropdown-toggle').eq(0);
      var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getInstance($t[0]);
      if (dd) dd.hide();
      navDropdownCloseTimer = null;
    }, 200);
  });

  // Block Bootstrap from closing dropdown when we're just moving the cursor (only allow our close)
  var closingFromOutsideClick = false;
  $(document).on('hide.bs.dropdown', function(e) {
    if (window.innerWidth <= 991) return;
    if (closingFromOutsideClick) return;
    if (!$(e.target).closest('.navbar .nav-item.dropdown').length) return;
    e.preventDefault();
  });

  // Close only when user clicks outside (or on toggle again)
  $(document).on('click', function(e) {
    if (window.innerWidth <= 991) return;
    var $clicked = $(e.target).closest('.navbar .nav-item.dropdown');
    if ($clicked.length) {
      if ($(e.target).closest('.dropdown-menu').length) return;
      var $toggle = $(e.target).closest('.dropdown-toggle');
      if ($toggle.length && $toggle[0].getAttribute('aria-expanded') === 'true') {
        closingFromOutsideClick = true;
        var dd = typeof bootstrap !== 'undefined' && bootstrap.Dropdown && bootstrap.Dropdown.getInstance($toggle[0]);
        if (dd) dd.hide();
        setTimeout(function() { closingFromOutsideClick = false; }, 0);
      }
      return;
    }
    closingFromOutsideClick = true;
    closeAllNavDropdowns();
    setTimeout(function() { closingFromOutsideClick = false; }, 0);
  });

  // Prevent close on scroll when cursor is in menu
  var scrollJustHappened = false;
  var scrollGuardTimer;
  $(window).on('scroll', function() {
    if (window.innerWidth <= 991) return;
    scrollJustHappened = true;
    clearTimeout(scrollGuardTimer);
    scrollGuardTimer = setTimeout(function() { scrollJustHappened = false; }, 200);
  });
  $(document).on('hide.bs.dropdown', '.navbar .nav-item.dropdown', function(e) {
    if (window.innerWidth <= 991) return;
    if (scrollJustHappened) e.preventDefault();
  });

  // Handle nested dropdown menus - allow navigation and submenu expansion
  // Don't prevent navigation - allow links to work normally
  $(document).on('click', '.dropdown-submenu > .dropdown-toggle', function(e) {
    // Allow navigation to proceed - don't prevent default
    // The submenu will show on hover, but clicking should navigate to the page
    // Only prevent if we're specifically trying to toggle (which we're not)
  });

  // Ensure all dropdown links work
  $(document).on('click', '.dropdown-menu .dropdown-item', function(e) {
    // Allow navigation - don't prevent default unless it's a toggle
    if (!$(this).hasClass('dropdown-toggle') || $(this).parent().hasClass('dropdown-submenu')) {
      // Allow normal navigation
      var href = $(this).attr('href');
      if (href && href !== '#' && href !== 'javascript:void(0)') {
        // Navigation will proceed normally
      }
    }
  });

  // Handle hover for desktop - show submenu on hover (Intent UPI → Static, Dynamic, P2P)
  $(document).on('mouseenter', '.dropdown-submenu', function() {
    if (window.innerWidth > 991) {
      var $sub = $(this);
      var $menu = $sub.find('> .dropdown-menu').first();
      $sub.addClass('show');
      $menu.addClass('show').css({ display: 'block', visibility: 'visible', opacity: '1' });
    }
  });

  $(document).on('mouseleave', '.dropdown-submenu', function() {
    if (window.innerWidth > 991) {
      var $this = $(this);
      var $menu = $this.find('> .dropdown-menu').first();
      setTimeout(function() {
        if (!$this.find('> .dropdown-item').is(':hover') && !$menu.is(':hover')) {
          $menu.removeClass('show').css({ display: '', visibility: '', opacity: '' }).hide();
          $this.removeClass('show');
        }
      }, 150);
    }
  });

  // Keep submenu visible when hovering over the submenu panel (the three links)
  $(document).on('mouseenter', '.dropdown-submenu > .dropdown-menu', function() {
    if (window.innerWidth > 991) {
      var $menu = $(this);
      var $sub = $menu.closest('.dropdown-submenu');
      $sub.addClass('show');
      $menu.addClass('show').css({ display: 'block', visibility: 'visible', opacity: '1' }).show();
    }
  });

  // Handle 3rd level nested dropdowns
  $(document).on('mouseenter', '.dropdown-menu .dropdown-submenu', function() {
    if (window.innerWidth > 991) {
      var $menu = $(this).find('.dropdown-menu');
      $(this).addClass('show');
      $menu.show();
    }
  });

  $(document).on('mouseleave', '.dropdown-menu .dropdown-submenu', function() {
    if (window.innerWidth > 991) {
      var $this = $(this);
      setTimeout(function() {
        if (!$this.is(':hover') && !$this.find('.dropdown-menu').is(':hover')) {
          $this.find('.dropdown-menu').hide();
          $this.removeClass('show');
        }
      }, 50);
    }
  });

  // Ensure submenu items are clickable and navigate properly
  $(document).on('click', '.dropdown-submenu .dropdown-menu .dropdown-item', function(e) {
    // Allow navigation to proceed normally - don't prevent default
    e.stopPropagation(); // Prevent closing parent dropdown but allow navigation
  });

  // Close nested dropdowns when clicking outside
  $(document).on('click', function(e) {
    if (!$(e.target).closest('.dropdown-submenu').length && 
        !$(e.target).closest('.dropdown-menu').length &&
        !$(e.target).closest('.nav-item.dropdown').length) {
      $('.dropdown-submenu').removeClass('show');
      $('.dropdown-submenu .dropdown-menu').hide();
    }
  });
  // ========================= Nested Dropdown Js End =====================

  // ========================= GSAP Js Start =====================

  var _urScrollGsapSelectors =
    '.hero__wrap__title,.hero__thumb,.hero__thumb__sr1,.hero__thumb__sr2,.app__main__img,.app__main__sp.sp1,.app__main__sp.sp2,.app__main__sp.sp3,.app__main__sp.sp4,.counter__main__single,.blog__details__wrap__sidebar,.service__details__left,.service__dsp';
  if ($(_urScrollGsapSelectors).length) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  if (window.matchMedia("(max-width: 767px)").matches) {

  } else {
    // Hero section
    if ($('.hero__wrap__title').length) {
      gsap.to(".hero__wrap__title", {
        scale: .6, // Target zoom level
        scrollTrigger: {
          trigger: ".hero__thumb",
          start: "top bottom", // Start the animation when the top of the container reaches the center of the viewport
          end: "bottom center", // End the animation when the bottom of the container reaches the top of the viewport
          scrub: true, // Smooth scrubbing
        }
      });
    }

    if ($('.hero__thumb').length) {
      gsap.to(".hero__thumb", {
        scale: 1.1, // Target zoom level
        rotateX: 0,
        scrollTrigger: {
          trigger: ".hero__thumb",
          start: "top bottom", // Start the animation when the top of the container reaches the center of the viewport
          end: "bottom center", // End the animation when the bottom of the container reaches the top of the viewport
          scrub: true, // Smooth scrubbing
        }
      });
    }

    if ($('.hero__thumb__sr1').length) {
      gsap.to(".hero__thumb__sr1", {
        top: -30,
        scrollTrigger: {
          trigger: ".hero__thumb",
          start: "top bottom", // Start the animation when the top of the container reaches the center of the viewport
          end: "bottom top", // End the animation when the bottom of the container reaches the top of the viewport
          scrub: true, // Smooth scrubbing
        }
      });
    }

    if ($('.hero__thumb__sr2').length) {
      gsap.to(".hero__thumb__sr2", {
        top: -60,
        scrollTrigger: {
          trigger: ".hero__thumb",
          start: "top bottom", // Start the animation when the top of the container reaches the center of the viewport
          end: "bottom top", // End the animation when the bottom of the container reaches the top of the viewport
          scrub: true, // Smooth scrubbing
        }
      });
    }
  }


  // App Section
  if ($('.app__main__img').length) {
    gsap.to(".app__main__img", {
      scrollTrigger: {
        trigger: ".app__main__img", // The element you want to make sticky
        start: "top top+=100px", // Start pinning when ".element" reaches the top of the viewport
        endTrigger: ".app__main__platform", // End pinning when ".second-element" enters the viewport
        end: "top center", // End pinning when ".second-element" reaches the center of the viewport
        pin: true, // Makes the element sticky
        pinSpacing: true, // Optional: Adds space for the pinned element
      }
    });
  }

  if ($('.app__main__sp.sp1').length) {
    gsap.to(".app__main__sp.sp1", {
      scrollTrigger: {
        trigger: ".app__main__sp.sp1", // The element you want to make sticky
        start: "top top+=500px", // Start pinning when ".element" reaches the top of the viewport
        endTrigger: ".app__main__platform", // End pinning when ".second-element" enters the viewport
        end: "top bottom", // End pinning when ".second-element" reaches the center of the viewport
        pin: true, // Makes the element sticky
        pinSpacing: true, // Optional: Adds space for the pinned element
      }
    });
  }

  if ($('.app__main__sp.sp2').length) {
    gsap.to(".app__main__sp.sp2", {
      scrollTrigger: {
        trigger: ".app__main__sp.sp2", // The element you want to make sticky
        start: "top top+=500px", // Start pinning when ".element" reaches the top of the viewport
        endTrigger: ".app__main__platform", // End pinning when ".second-element" enters the viewport
        end: "top bottom", // End pinning when ".second-element" reaches the center of the viewport
        pin: true, // Makes the element sticky
        pinSpacing: true, // Optional: Adds space for the pinned element
      }
    });
  }

  if ($('.app__main__sp.sp3').length) {
    gsap.to(".app__main__sp.sp3", {
      scrollTrigger: {
        trigger: ".app__main__sp.sp3", // The element you want to make sticky
        start: "top top+=300px", // Start pinning when ".element" reaches the top of the viewport
        endTrigger: ".app__main__platform", // End pinning when ".second-element" enters the viewport
        end: "top bottom", // End pinning when ".second-element" reaches the center of the viewport
        pin: true, // Makes the element sticky
        pinSpacing: true, // Optional: Adds space for the pinned element
      }
    });
  }

  if ($('.app__main__sp.sp4').length) {
    gsap.to(".app__main__sp.sp4", {
      scrollTrigger: {
        trigger: ".app__main__sp.sp4", // The element you want to make sticky
        start: "top top+=300px", // Start pinning when ".element" reaches the top of the viewport
        endTrigger: ".app__main__platform", // End pinning when ".second-element" enters the viewport
        end: "top bottom", // End pinning when ".second-element" reaches the center of the viewport
        pin: true, // Makes the element sticky
        pinSpacing: true, // Optional: Adds space for the pinned element
      }
    });
  }


  // Counter Section
  if ($('.counter__main__single').length) {
    gsap.to(".counter__main__single", {
      rotate: 0,
      scrollTrigger: {
        trigger: ".counter__main__single",
        start: "top center", // Start the animation when the top of the container reaches the center of the viewport
        end: "bottom bottom", // End the animation when the bottom of the container reaches the top of the viewport
        scrub: true, // Smooth scrubbing
      }
    });
  }


  // Blog Details Section
  if ($('.blog__details__wrap__sidebar').length) {
    gsap.to(".blog__details__wrap__sidebar", {
      scrollTrigger: {
        trigger: ".blog__details__wrap__sidebar",
        start: "top top+=80", // When the top of the sticky element hits the top of the viewport
        endTrigger: ".blog__details__wrap__main",
        end: "bottom center+=400", // When the bottom of the target element hits the top of the viewport
        pin: true, // Make the sticky element "stick" in place
        pinSpacing: false, // Prevent extra space from being added
        scrub: true // Smoothly transition with scroll
      }
    });
  }


  // Service Accordion

  if (window.matchMedia("(max-width: 769px)").matches) {

  } else {
    if ($('.service__details__left').length) {
      gsap.to(".service__details__left", {
        scrollTrigger: {
          trigger: ".service__details__left", // The element you want to make sticky
          start: "top top", // Start pinning when ".element" reaches the top of the viewport
          endTrigger: ".service__details__main", // End pinning when ".second-element" enters the viewport
          end: "bottom bottom", // End pinning when ".second-element" reaches the center of the viewport
          pin: true, // Makes the element sticky
          pinSpacing: true, // Optional: Adds space for the pinned element
        }
      });
    }

    if ($('.service__dsp').length) {
      gsap.to(".service__dsp", {
        scrollTrigger: {
          trigger: ".service__dsp", // The element you want to make sticky
          start: "top top", // Start pinning when ".element" reaches the top of the viewport
          endTrigger: ".service__details__main", // End pinning when ".second-element" enters the viewport
          end: "bottom bottom+=200", // End pinning when ".second-element" reaches the center of the viewport
          pin: true, // Makes the element sticky
          pinSpacing: true, // Optional: Adds space for the pinned element
        }
      });
    }
  }
  }

  // ========================= GSAP Js End =====================


  // ========================= Cursor Js Start =====================
  if ($('.cursor').length) {
    gsap.set(".cursor", {
      xPercent: -50,
      yPercent: -50
    });

    let xTo = gsap.quickTo(".cursor", "x", {
        duration: 0.3,
        ease: "power3"
      }),
      yTo = gsap.quickTo(".cursor", "y", {
        duration: 0.3,
        ease: "power3"
      });

    window.addEventListener("mousemove", e => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
  }
  // ========================= Cursor Js End =====================


  // ========================= Preloader Js Start =====================
  if ($('.preloader').length) {
    $('body').addClass('loading-s');
    $(window).on('load', function () {
      $('.preloader').fadeOut();
      $('body').removeClass('loading-s');
    });
  }
  // ========================= Preloader Js End=====================
})(jQuery);






