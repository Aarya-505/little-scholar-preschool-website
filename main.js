/**
* Template Name: Orbit
* Template URL: https://bootstrapmade.com/orbit-bootstrap-template/
* Updated: Jan 13 2026 with Bootstrap v5.3.8
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox',
    onOpen: function () {
      // Handle video unmuting when glightbox opens
      setTimeout(() => {
        const glightboxContainer = document.querySelector('.glightbox-container');
        if (glightboxContainer) {
          const video = glightboxContainer.querySelector('video');
          if (video) {
            video.muted = false;
            video.controls = true;
            video.autoplay = true;
          }
        }
      }, 50);
    }
  });

  /**
   * SIMPLE GALLERY FILTER FUNCTIONALITY - WITH INFRASTRUCTURE
   */
  function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.portfolio-filters li');
    const galleryItems = document.querySelectorAll('.portfolio-item');

    if (filterButtons.length === 0 || galleryItems.length === 0) return;

    function filterGallery(filterValue) {
      galleryItems.forEach(item => {
        item.style.display = 'none';

        if (filterValue === '.filter-web' && item.classList.contains('filter-web')) {
          item.style.display = 'block';
        } else if (filterValue === '.filter-mobile' && item.classList.contains('filter-mobile')) {
          item.style.display = 'block';
        } else if (filterValue === '.filter-branding' && item.classList.contains('filter-branding')) {
          item.style.display = 'block';
        } else if (filterValue === '.filter-ui' && item.classList.contains('filter-ui')) {
          item.style.display = 'block';
        } else if (filterValue === '.filter-infra' && item.classList.contains('filter-infra')) {
          item.style.display = 'block';
        }
      });
    }

    filterButtons.forEach(button => {
      button.addEventListener('click', function (e) {
        e.preventDefault();

        filterButtons.forEach(btn => btn.classList.remove('filter-active'));
        this.classList.add('filter-active');
        filterGallery(this.getAttribute('data-filter'));
      });
    });

    const activeButton = document.querySelector('.portfolio-filters li.filter-active');
    if (activeButton) {
      filterGallery(activeButton.getAttribute('data-filter'));
    } else {
      filterGallery('.filter-web');
    }
  }

  /**
   * LOAD MORE FUNCTIONALITY FOR GALLERY - UPDATED FOR INFRASTRUCTURE
   */
  function initLoadMoreGallery() {
    const container = document.querySelector('.isotope-container');
    if (!container) return;

    let loadMoreButton = null;
    let currentItemsCount = 6;

    function getVisibleItems() {
      const activeFilter = document.querySelector('.portfolio-filters .filter-active');
      if (!activeFilter) return [];

      const filterValue = activeFilter.getAttribute('data-filter');
      const items = Array.from(document.querySelectorAll('.portfolio-item'));

      if (filterValue === '.filter-web') {
        return items.filter(item => item.classList.contains('filter-web'));
      } else if (filterValue === '.filter-mobile') {
        return items.filter(item => item.classList.contains('filter-mobile'));
      } else if (filterValue === '.filter-branding') {
        return items.filter(item => item.classList.contains('filter-branding'));
      } else if (filterValue === '.filter-ui') {
        return items.filter(item => item.classList.contains('filter-ui'));
      } else if (filterValue === '.filter-infra') {
        return items.filter(item => item.classList.contains('filter-infra'));
      }
      return [];
    }

    function updateDisplay() {
      const visibleItems = getVisibleItems();
      const totalVisible = visibleItems.length;

      visibleItems.forEach((item, index) => {
        if (index >= currentItemsCount) {
          item.style.display = 'none';
        } else {
          item.style.display = 'block';
        }
      });

      if (loadMoreButton) {
        if (totalVisible > currentItemsCount) {
          loadMoreButton.style.display = 'block';
        } else {
          loadMoreButton.style.display = 'none';
        }
      }
    }

    function createLoadMoreButton() {
      if (loadMoreButton) return;

      loadMoreButton = document.createElement('button');
      loadMoreButton.className = 'load-more-btn';
      loadMoreButton.innerHTML = 'See More Happy Moments 🎉';
      loadMoreButton.onclick = function (e) {
        e.preventDefault();
        const visibleItems = getVisibleItems();
        currentItemsCount += 6;

        if (currentItemsCount >= visibleItems.length) {
          loadMoreButton.style.display = 'none';
        }

        updateDisplay();
      };

      container.parentNode.appendChild(loadMoreButton);
    }

    function resetPagination() {
      currentItemsCount = 6;
      updateDisplay();
    }

    const filterButtons = document.querySelectorAll('.portfolio-filters li');
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        setTimeout(resetPagination, 100);
      });
    });

    createLoadMoreButton();
    updateDisplay();
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function (e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  // Initialize gallery functions when page loads
  window.addEventListener('load', function () {
    initGalleryFilter();
    initLoadMoreGallery();
  });

  // ============================================
  // TOUR MODAL FUNCTIONALITY - WITH FORM SUBMISSION
  // ============================================

  function initTourModal() {
    const modal = document.getElementById('tourModal');
    const closeBtn = document.getElementById('closeModalBtn');

    if (!modal) return;

    const tourButtons = document.querySelectorAll('.btn-primary-custom:not(.call-btn-only), .btn-main, .btn-getstarted, .schedule-btn, #scheduleFixedBtn');

    function openModal(e) {
      e.preventDefault();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    tourButtons.forEach(button => {
      button.addEventListener('click', openModal);
    });

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    // Handle form submission
    const tourForm = document.getElementById('tourForm');
    if (tourForm) {
      tourForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = tourForm.querySelector('.tour-submit-btn');
        const originalText = submitBtn.innerHTML;

        // Validate required fields
        const parentName = tourForm.querySelector('input[name="parent_name"]')?.value.trim();
        const email = tourForm.querySelector('input[name="email"]')?.value.trim();
        const phone = tourForm.querySelector('input[name="phone"]')?.value.trim();
        const childName = tourForm.querySelector('input[name="child_name"]')?.value.trim();

        if (!parentName || !email || !phone || !childName) {
          alert('Please fill in all required fields! 📝');
          return;
        }

        submitBtn.innerHTML = '<span>Sending... 🎈</span>';
        submitBtn.disabled = true;

        const formData = new FormData(tourForm);

        fetch(tourForm.action, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        })
          .then(response => {
            if (response.ok) {
              submitBtn.innerHTML = '<span>✓ Tour Request Sent! 🎉</span>';
              submitBtn.style.background = '#a8e6cf';
              submitBtn.style.boxShadow = '0 8px 0 #7fb3a0';

              setTimeout(() => {
                tourForm.reset();
                closeModal();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
                alert('Thank you! We\'ll contact you within 24 hours to confirm your tour. 🌈');
              }, 1500);
            } else {
              throw new Error('Submission failed');
            }
          })
          .catch(error => {
            submitBtn.innerHTML = '<span>❌ Failed! Try Again</span>';
            submitBtn.style.background = '#ffb7b7';
            setTimeout(() => {
              submitBtn.innerHTML = originalText;
              submitBtn.disabled = false;
              submitBtn.style.background = '';
            }, 2000);
          });
      });
    }
  }

  // ============================================
  // PROGRAMS SECTION - COMPLETE WORKING VERSION
  // ============================================

  function initProgramsSection() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const programContents = document.querySelectorAll('.program-content');
    const mainDots = document.querySelectorAll('.main-dot');
    const mainPrevBtn = document.getElementById('mainPrevBtn');
    const mainNextBtn = document.getElementById('mainNextBtn');

    let currentProgram = 0;
    const totalPrograms = 6;
    const sliderData = new Map();

    function switchToProgram(index, resetSliders = true) {
      if (index < 0) index = totalPrograms - 1;
      if (index >= totalPrograms) index = 0;

      currentProgram = index;

      tabBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === currentProgram);
      });

      programContents.forEach((content, i) => {
        content.classList.toggle('active', i === currentProgram);
      });

      mainDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentProgram);
      });

      if (resetSliders) {
        resetAllSlidersToFirst();
      }

      restartActiveProgramSlider();
    }

    function resetAllSlidersToFirst() {
      sliderData.forEach((data) => {
        if (data && data.slides.length > 0) {
          const slideWidth = data.slides[0].clientWidth;
          data.track.style.transform = `translateX(0px)`;
          data.currentIndex = 0;
          data.dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === 0);
          });
          if (data.nextProgramTimeout) {
            clearTimeout(data.nextProgramTimeout);
            data.nextProgramTimeout = null;
          }
          if (data.autoSlideInterval) {
            clearInterval(data.autoSlideInterval);
            data.autoSlideInterval = null;
          }
        }
      });
    }

    function restartActiveProgramSlider() {
      const activeData = sliderData.get(currentProgram);
      if (activeData && activeData.slides.length > 0) {
        if (activeData.autoSlideInterval) {
          clearInterval(activeData.autoSlideInterval);
          activeData.autoSlideInterval = null;
        }

        if (activeData.currentIndex === activeData.totalSlides - 1) {
          activeData.currentIndex = 0;
          const slideWidth = activeData.slides[0].clientWidth;
          activeData.track.style.transform = `translateX(0px)`;
          activeData.dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === 0);
          });
        }

        startSliderAutoSlide(activeData);
      }
    }

    function startSliderAutoSlide(data) {
      if (data.autoSlideInterval) {
        clearInterval(data.autoSlideInterval);
      }

      data.autoSlideInterval = setInterval(() => {
        if (data.currentIndex + 1 < data.totalSlides) {
          data.currentIndex++;
          const slideWidth = data.slides[0].clientWidth;
          data.track.style.transform = `translateX(-${data.currentIndex * slideWidth}px)`;
          data.dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === data.currentIndex);
          });
        }

        if (data.currentIndex === data.totalSlides - 1) {
          if (data.autoSlideInterval) {
            clearInterval(data.autoSlideInterval);
            data.autoSlideInterval = null;
          }

          if (data.nextProgramTimeout) {
            clearTimeout(data.nextProgramTimeout);
          }

          data.nextProgramTimeout = setTimeout(() => {
            let nextProgramIndex = currentProgram + 1;
            if (nextProgramIndex >= totalPrograms) {
              nextProgramIndex = 0;
            }
            switchToProgram(nextProgramIndex, true);
          }, 1500);
        }
      }, 3000);
    }

    function nextProgram() {
      let nextIndex = currentProgram + 1;
      if (nextIndex >= totalPrograms) nextIndex = 0;
      switchToProgram(nextIndex, true);
    }

    function prevProgram() {
      let prevIndex = currentProgram - 1;
      if (prevIndex < 0) prevIndex = totalPrograms - 1;
      switchToProgram(prevIndex, true);
    }

    tabBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        switchToProgram(index, true);
      });
    });

    mainDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        switchToProgram(index, true);
      });
    });

    if (mainPrevBtn) mainPrevBtn.addEventListener('click', prevProgram);
    if (mainNextBtn) mainNextBtn.addEventListener('click', nextProgram);

    const programSliders = document.querySelectorAll('.program-content');

    programSliders.forEach((program, programIndex) => {
      const container = program.querySelector('.image-slider-container');
      if (!container) return;

      const track = container.querySelector('.slider-track');
      const slides = container.querySelectorAll('.slide');
      const dots = container.querySelectorAll('.dot');
      const prevBtn = container.querySelector('.slider-prev');
      const nextBtn = container.querySelector('.slider-next');

      if (!track || slides.length === 0) return;

      const data = {
        programIndex: programIndex,
        container: container,
        track: track,
        slides: slides,
        dots: dots,
        prevBtn: prevBtn,
        nextBtn: nextBtn,
        totalSlides: slides.length,
        currentIndex: 0,
        autoSlideInterval: null,
        nextProgramTimeout: null
      };

      sliderData.set(programIndex, data);

      function updateSliderPosition() {
        const slideWidth = data.slides[0].clientWidth;
        data.track.style.transform = `translateX(-${data.currentIndex * slideWidth}px)`;
        data.dots.forEach((dot, idx) => {
          dot.classList.toggle('active', idx === data.currentIndex);
        });
      }

      function nextSlide() {
        if (data.currentIndex + 1 < data.totalSlides) {
          data.currentIndex++;
          updateSliderPosition();
          if (data.autoSlideInterval) {
            clearInterval(data.autoSlideInterval);
            if (data.currentIndex < data.totalSlides - 1) {
              startSliderAutoSlide(data);
            }
          }
        }
      }

      function prevSlide() {
        if (data.currentIndex - 1 >= 0) {
          data.currentIndex--;
          updateSliderPosition();
          if (data.autoSlideInterval) {
            clearInterval(data.autoSlideInterval);
            startSliderAutoSlide(data);
          }
        }
      }

      function goToSlide(index) {
        if (index >= 0 && index < data.totalSlides) {
          data.currentIndex = index;
          updateSliderPosition();
          if (data.autoSlideInterval) {
            clearInterval(data.autoSlideInterval);
            if (data.currentIndex < data.totalSlides - 1) {
              startSliderAutoSlide(data);
            }
          }
        }
      }

      if (prevBtn) prevBtn.addEventListener('click', prevSlide);
      if (nextBtn) nextBtn.addEventListener('click', nextSlide);

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => goToSlide(idx));
      });

      window.addEventListener('resize', () => {
        updateSliderPosition();
      });

      if (programIndex === 0) {
        startSliderAutoSlide(data);
      }

      container.addEventListener('mouseenter', () => {
        if (data.autoSlideInterval) {
          clearInterval(data.autoSlideInterval);
          data.autoSlideInterval = null;
        }
      });

      container.addEventListener('mouseleave', () => {
        if (!data.autoSlideInterval && data.currentIndex < data.totalSlides - 1 && programIndex === currentProgram) {
          startSliderAutoSlide(data);
        }
      });
    });

    const firstData = sliderData.get(0);
    if (firstData) {
      startSliderAutoSlide(firstData);
    }
  }

  // ============================================
  // CONTACT FORM HANDLER (FormSubmit Integration)
  // ============================================

  function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('.btn-submit');
      const loadingDiv = contactForm.querySelector('.loading');
      const errorDiv = contactForm.querySelector('.error-message');
      const successDiv = contactForm.querySelector('.sent-message');

      errorDiv.style.display = 'none';
      successDiv.style.display = 'none';

      const name = contactForm.querySelector('input[name="name"]').value.trim();
      const email = contactForm.querySelector('input[name="email"]').value.trim();
      const phone = contactForm.querySelector('input[name="phone"]').value.trim();
      const subject = contactForm.querySelector('input[name="subject"]').value.trim();
      const message = contactForm.querySelector('textarea[name="message"]').value.trim();

      if (!name) {
        errorDiv.innerHTML = '❌ Please enter your name!';
        errorDiv.style.display = 'block';
        return;
      }

      if (!email) {
        errorDiv.innerHTML = '❌ Please enter your email address!';
        errorDiv.style.display = 'block';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errorDiv.innerHTML = '❌ Please enter a valid email address!';
        errorDiv.style.display = 'block';
        return;
      }

      if (!phone) {
        errorDiv.innerHTML = '❌ Please enter your phone number!';
        errorDiv.style.display = 'block';
        return;
      }

      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phone)) {
        errorDiv.innerHTML = '❌ Please enter a valid 10-digit phone number!';
        errorDiv.style.display = 'block';
        return;
      }

      if (!subject) {
        errorDiv.innerHTML = '❌ Please enter a subject!';
        errorDiv.style.display = 'block';
        return;
      }

      if (!message) {
        errorDiv.innerHTML = '❌ Please enter your message!';
        errorDiv.style.display = 'block';
        return;
      }

      loadingDiv.style.display = 'block';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);

      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
        .then(response => {
          loadingDiv.style.display = 'none';

          if (response.ok) {
            successDiv.style.display = 'block';
            contactForm.reset();
            submitBtn.disabled = false;

            setTimeout(() => {
              successDiv.style.display = 'none';
            }, 5000);
          } else {
            errorDiv.innerHTML = '❌ Something went wrong. Please try again!';
            errorDiv.style.display = 'block';
            submitBtn.disabled = false;

            setTimeout(() => {
              errorDiv.style.display = 'none';
            }, 5000);
          }
        })
        .catch(error => {
          loadingDiv.style.display = 'none';
          errorDiv.innerHTML = '❌ Network error. Please check your connection!';
          errorDiv.style.display = 'block';
          submitBtn.disabled = false;

          setTimeout(() => {
            errorDiv.style.display = 'none';
          }, 5000);
        });
    });
  }

  // ============================================
  // FIX NAVIGATION SCROLLING FOR ALL SECTIONS
  // ============================================

  function initSmoothScroll() {
    const allNavLinks = document.querySelectorAll('.navmenu a[href^="#"], .cta-button[href^="#"], .btn-outline[href^="#"]');
    const headerHeight = document.querySelector('#header')?.offsetHeight || 100;

    allNavLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId === '#' || targetId === '' || targetId === '#hero') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          e.preventDefault();

          // Close mobile menu if open
          if (document.querySelector('.mobile-nav-active')) {
            document.querySelector('.mobile-nav-toggle').click();
          }

          // Calculate position with header offset
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

          // Smooth scroll to target with offset
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ============================================
  // VIDEO HANDLING IN GALLERY - AUTO-PLAY MUTED
  // ============================================

  function initGalleryVideos() {
    const videos = document.querySelectorAll('.portfolio-item video');

    videos.forEach(video => {
      // Ensure video is muted and can autoplay
      video.muted = true;
      video.loop = true;
      video.autoplay = true;

      // Ensure proper styling for interaction
      if (!video.style.pointerEvents) {
        video.style.pointerEvents = 'none';
      }

      // Force video to play even if autoplay is blocked
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was prevented, video will start on interaction
          console.log('Video autoplay prevented by browser');
        });
      }
    });
  }

  // ============================================
  // SUMMER CAMP POSTER POPUP
  // ============================================

  function initPosterPopup() {
    const popup = document.getElementById('posterPopup');
    const closeBtn = document.getElementById('closePosterBtn');
    const enrollBtn = document.getElementById('posterEnrollBtn');

    if (!popup) return;

    // Show popup every time the page loads
    setTimeout(() => {
      popup.classList.add('active');
      document.body.style.overflow = 'hidden';
    }, 800);

    // Function to close popup
    function closePopup() {
      popup.classList.remove('active');
      document.body.style.overflow = '';
    }

    // Close button click
    if (closeBtn) {
      closeBtn.addEventListener('click', closePopup);
    }

    // Click outside to close
    popup.addEventListener('click', function (e) {
      if (e.target === popup || e.target.classList.contains('poster-overlay')) {
        closePopup();
      }
    });

    // Enroll Now button - scroll to contact section
    if (enrollBtn) {
      enrollBtn.addEventListener('click', function () {
        closePopup();
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
          setTimeout(() => {
            contactSection.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }
      });
    }

    // Close with Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popup.classList.contains('active')) {
        closePopup();
      }
    });
  }

  // ============================================
  // FLATPICKR INITIALIZATION
  // ============================================
  function initFlatpickr() {
    if (typeof flatpickr !== 'undefined') {
      flatpickr('.cartoon-date', {
        dateFormat: "d-m-Y",
        minDate: "today",
        disableMobile: true // Uses flatpickr on mobile too
      });
    }
  }

  // ============================================
  // INITIALIZE ALL FUNCTIONS ON PAGE LOAD
  // ============================================

  window.addEventListener('load', function () {
    initTourModal();
    initProgramsSection();
    initContactForm();
    initSmoothScroll();
    initGalleryVideos();
    initPosterPopup();
    initFlatpickr();
  });

})();