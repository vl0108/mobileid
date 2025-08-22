$(function () {
  $(window).scroll(function () {
    $('body').toggleClass('is-scroll', $(this).scrollTop() > 0);
  }).trigger('scroll');

  window.onload = function () {
    window.scrollTo(0, 0);
  }

  // 메인 슬라이드
  var navigationName = ['메인', '정보', '발급방법', '사용방법', '사용처', '신원확인'];
  var bulletToSlide = [0, 1, 2, 3, 4, 5];
  var mainSwiper = null;
  var isMobile = window.matchMedia("screen and (max-width: 768px)");
  var resizeTimeout;

  function mainSwiperInit () {
    if (mainSwiper) return;

    if (typeof Swiper !== "function") return;

    mainSwiper = new Swiper('.main-swiper', {
      direction: 'vertical',
      loop: false,
      speed: 800,
      touchAngle: 20,
      resistanceRatio: 0,
      slidesPerView: 1,
      spaceBetween: 0,
      simulateTouch: true,
      allowTouchMove: true,
      threshold: 8,
      // touchReleaseOnEdges: true,
      // touchStartPreventDefault: false,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
        invert: true,
        sensitivity: 1,
      },
      observer: true,
      observeParents: true,
      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      initialSlide: 0,
      pagination: {
        el: '.main-swiper-pagination',
        clickable: true,
        renderBullet: function (bulletIndex, className) {
          var sectionName = navigationName[bulletIndex];
          if (!sectionName) return '';

          return '<li class="' + className + '" data-bullet-index="' + bulletIndex + '"><button type="button" aria-label="' + sectionName + '">' + sectionName + '</button></li>';
 
        }
      },
      // hashNavigation: {
      //   watchState: true,
      // },
      a11y: {
        enabled: true,
        prevSlideMessage: '이전 섹션으로',
        nextSlideMessage: '다음 섹션으로',
        slideLabelMessage: '총 {{slidesLength}}장의 슬라이드 중 {{index}}번째 섹션 입니다.'
      },
      on: {
        init: function () {
          getActiveSlide(this);
          var sw = this;
          setTimeout(function() {
            if (sw && typeof sw.update === "function") sw.update();
          }, 0);
        }, 
        slideChange: function () {
          getActiveSlide(this);
          getActiveBulletSync(this);
        },
        destroy: function () {
          disableFocusHandover(this);
        }
      }
    });
  }

  function mainSwiperDestroy () {
    if (mainSwiper && typeof visualSwiper.destroy === "function") {
      mainSwiper.destroy(true, true);
      mainSwiper = null;
    }
  }

  function disableFocusHandover (swiper) {
    if (!swiper || !swiper.el || !swiper._focusHandoverKeydown) return;
    swiper.el.removeEventListener('keydown', swiper._focusHandoverKeydown, true);
    swiper._focusHandoverKeydown = null;
  }

  var _visualResizeTimer = null;

  function checkMobileDevice() {
    if (!isMobile.matches) {
      mainSwiperInit();
    } else {
      mainSwiperDestroy();
    }

    if (visualSwiper && typeof visualSwiper.update === "function") {
      setTimeout(function () {
        visualSwiper.update(true);
      }, 0);
    }
  }

  checkMobileDevice();

  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(checkMobileDevice, 150);

    if (typeof HandleSc4cardAnimation === "function") {
      HandleSc4cardAnimation();
    }

    clearTimeout(_visualResizeTimer);
    _visualResizeTimer = setTimeout(function () {
      if (visualSwiper && typeof visualSwiper.update === "function") {
        visualSwiper.update(true);
      }

      if (!isPaused) {
        if (rafId) cancelAnimationFrame(rafId);
        pausedTime = 0;
        startTime = performance.now();
        rafId = requestAnimationFrame(updateProgress);
      }
    }, 150);
  })

  var mainPagination = document.querySelector('.main-swiper-pagination');
  if (mainPagination) {
    mainPagination.addEventListener('click', function (e) {
      var parent = e.target && e.target.closest ? e.target.closest('[data-bullet-index]') : null;
      if (!parent) return;
      if (e.preventDefault) e.preventDefault();
      var bulletIndexNum = Number(parent.getAttribute('data-bullet-index'));
      var tgSlide = bulletToSlide[bulletIndexNum];
      if (typeof tgSlide === 'number' && mainSwiper && typeof visualSwiper.scrollTo === "function") {
        mainSwiper.slideTo(tgSlide);
      }
    });
  }

  function getActiveSlide (swiperInstance) {
    var activeSlide = swiperInstance.slides[swiperInstance.activeIndex];
    if (!activeSlide) return;

    var activeId = (activeSlide.dataset && activeSlide.dataset.id) ? activeSlide.dataset.id : '';
    if (activeId) {
      document.body.setAttribute('data-active-slide', activeId);
    } else {
      document.body.removeAttribute('data-active-slide');
    }

    // 필요시 주석 해제
    // var bullets = document.querySelector('.main-swiper-pagination');
    // if (!bullets) return;
    // bullets.setAttribute("tabindex", activeId === 'section00' ? "0" : "-1");
  }

  function getActiveBulletSync (swiperInstance) {
    var realIndex = swiperInstance.activeIndex;
    var indexBullet = document.querySelector('.main-swiper-pagination');
    if (!indexBullet) return;
    var items = indexBullet.querySelectorAll('[data-bullet-index]');
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var bulletIndexNum = Number(el.getAttribute('data-bullet-index'));
      var mappedSlideIdx = bulletToSlide[bulletIndexNum];
      if (mappedSlideIdx === realIndex) {
        el.classList.add('swiper-pagination-bullet-active');
        el.setAttribute('aria-current', 'true');
      } else {
        el.classList.remove('swiper-pagination-bullet-active');
        el.removeAttribute('aria-current');
      }
    }
  }
  // -- 메인 슬라이드

  // 비주얼 슬라이드
  var $currentNum = $('.current_number');
  var $totalNum = $('.total_number');
  function setLottieRef (el, inst) {
    el._lottie = inst;
  }
  function getLottieRef (el) {
    return el._lottie || null;
  }

  var isPaused = false;
  var startTime = null;
  var pausedTime = 0;
  var rafId = null;

  // 슬라이드 별 재생 속도(현재 기준으로 첫 슬라이드에만 로티가 들어가있어 길게 설정)
  var slideDurations = [10000, 6000, 6000, 6000, 6000, 6000, 6000];

  var visualSwiper = null;

  function getCurrentSlideDuration () {
    var realIndex = visualSwiper.realIndex;
    return slideDurations[realIndex] || 6000;
  }

  function updateProgress () {
    if (isPaused) return;

    var now = performance.now();
    var currentDuration = getCurrentSlideDuration();
    var elapsed = pausedTime + (now - startTime);
    var progress = Math.min(elapsed / currentDuration, 1);
    var progressSvg = document.querySelector('.visual_progress svg');
    if (progressSvg && progressSvg.style && progressSvg.style.setProperty) {
      progressSvg.style.setProperty('--progress', progress);
    }

    var activeSlide = visualSwiper.slides[visualSwiper.activeIndex];
    var item = activeSlide.querySelector('.visual_item') || activeSlide;
    var lottieInst = getLottieRef(item);

    if (lottieInst) {
      var totalFrames = lottieInst.totalFrames;
      lottieInst.goToAndStop(progress * totalFrames, true);
    }

    if (progress >= 1) {
      visualSwiperNext();
    } else {
      rafId = requestAnimationFrame(updateProgress);
    }
  }

   function updateProgress2 () {
    var now = performance.now();
    var currentDuration = getCurrentSlideDuration();
    var elapsed = pausedTime + (now - startTime);
    var progress = Math.min(elapsed / currentDuration, 1);
    var progressSvg = document.querySelector('.visual_progress svg');
    if (progressSvg && progressSvg.style && progressSvg.style.setProperty) {
      progressSvg.style.setProperty('--progress', progress);
    }

    var activeSlide = visualSwiper.slides[visualSwiper.activeIndex];
    var item = activeSlide.querySelector('.visual_item') || activeSlide;
    var lottieInst = getLottieRef(item);

    if (lottieInst && typeof lottieInst.goToAndStop === "function") {
      var totalFrames = lottieInst.totalFrames;
      lottieInst.goToAndStop(progress * totalFrames, true);
    }

    if (progress >= 1) {
      visualSwiperNext();
    } else {
      rafId = requestAnimationFrame(updateProgress);
    }
  }

  function visualSwiperNext () {
    visualSwiper.slideNext();
    pausedTime = 0;
    startTime = performance.now();
    rafId = requestAnimationFrame(updateProgress);
  }

  function visualSwiperPlay () {
    if (!isPaused) return;
    isPaused = false;
    startTime = performance.now();
    rafId = requestAnimationFrame(updateProgress);
  }

  function visualSwiperPause () {
    if (isPaused) return;
    isPaused = true;
    pausedTime += performance.now() - startTime;
    cancelAnimationFrame(rafId);
  }

  var focusableEls = 'a[href],area[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),iframe,embed,[tabindex]';

  visualSwiper = new Swiper('.visual_slider_wrp', {
    speed: 1000,
    loop: true,
    autoplay: false,
    resistanceRatio: 0,
    nested: true,
    observer: true,
    observeParents: true,
    initialSlide: 0,
    navigation: {
      nextEl: '.visual_navigation .swiper-button-next',
      prevEl: '.visual_navigation .swiper-button-prev'
    },
    a11y: {
      enabled: true,
      prevSlideMessage: '이전 슬라이드',
      nextSlideMessage: '다음 슬라이드',
      slideLabelMessage: '총 {{slidesLength}}장의 슬라이드 중 {{index}}번 슬라이드 입니다.'
    },
    on: {
      init: function () {
        var $container = $(this.el);
        $container.find('.swiper-slide-duplicate').attr({'tabindex':'-1','aria-hidden':'true'}).find(focusableEls).attr({'tabindex':'-1','aria-hidden':'true'});
        
        var realSlideLength = this.el.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;
        $currentNum.text(('0' + (this.realIndex + 1)).slice(-2));
        $totalNum.text(('0' + realSlideLength).slice(-2));

        if (window.lottie && typeof lottie.loadAnimation === "function") {
          $('.visual_item').each(function () {
            var container = this.querySelector('.lottie-animation');
            var path = this.getAttribute('data-lottie');
            if (!container || !path) return;

            var inst = lottie.loadAnimation({
              container: container,
              renderer: 'svg',
              autoplay: false,
              path: path
            })

            setLottieRef(this, inst);
          })
        }

        if (rafId) cancelAnimationFrame(rafId);
        startTime = performance.now();
        rafId = requestAnimationFrame(updateProgress);
      },
      slideChange: function () {
        $currentNum.text(('0' + (this.realIndex + 1)).slice(-2));

        pausedTime = 0;
        startTime = performance.now();
        rafId = requestAnimationFrame(updateProgress2);

        var activeSlide = this.slides[this.activeIndex];
        var scrollBtn = document.querySelector('.btn_scroll_down');
        var wrap = document.querySelector('.visual_slider_wrp');

        if (activeSlide.getAttribute('data-theme') === 'white-mode') {
          if (scrollBtn) scrollBtn.classList.add('wh');
          if (wrap) wrap.setAttribute('data-mode', 'wh');
        } else {
          if (scrollBtn) scrollBtn.classList.remove('wh');
          if (wrap) wrap.removeAttribute('data-mode');
        }
      }
    }
  });

  $('.visual_controller > button').on('click', function () {
    var action = $(this).data('action');
    action === 'play' ? visualSwiperPlay() : visualSwiperPause();
    $(this).hide().siblings('button').show();
  })
  // -- 비주얼 슬라이드

  // top 버튼 메인 예외처리
  var btnTop = document.querySelector('.btn_top');
  if (btnTop) {
    btnTop.addEventListener('click', function () {
      if (mainSwiper && typeof mainSwiper.slideTo === "function") {
        mainSwiper.slideTo(0);
      } else {
        window.scrollTo(0, 0);
      }
    });
  }

  // 스크롤 유도 버튼
  var btnScrollDown = document.querySelector('#btnScrollDown');
  if (btnScrollDown) {
    btnScrollDown.addEventListener('click', function () {
      if (mainSwiper && typeof mainSwiper.slideNext === "function") {
        mainSwiper.slideNext();
      }
    });
  }

  // 로고 슬라이드
  var logoSwiper = new Swiper(".swiper-logo", {
    speed: 1000,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false
    },
    loop: true,
    slideToClickedSlide: true,
    slidesPerView: 4,
    spaceBetween: 0,
    resistanceRatio: 0,
    navigation: {
      nextEl: '.logo_swiper_wrap .swiper-button-next',
      prevEl: '.logo_swiper_wrap .swiper-button-prev'
    },
    breakpoints: {
      1023: {
        slidesPerView: 4,
      },
      767: {
        slidesPerView: 2,
      },
      575: {
        slidesPerView: 1,
      }
    },
    on: {
      init: function (){
        var $container = $(this.el);
        $container.find('.swiper-slide-duplicate').attr({'tabindex':'-1','aria-hidden':'true'}).find(focusableEls).attr({'tabindex':'-1','aria-hidden':'true'});
      }
    }
  });


  $('.btn_logo_swiper_pause').on('click', function () {
    var $t = $(this);
    
    if (!$t.hasClass('on')) {
      $t.addClass('on').attr({'title':'재생', 'aria-label':'재생'});
      logoSwiper.autoplay.stop();
    } else {
      $t.removeClass('on').attr({'title':'멈춤', 'aria-label':'멈춤'});
      logoSwiper.autoplay.start();
    }
  });
  // -- 로고 슬라이드

  // 최초 실행
  window.scrollTo(0, 0);
  
  if (typeof HandleSc4cardAnimation === "function") {
    HandleSc4cardAnimation();
  }
});

// section4 롤링 애니메이션
function HandleSc4cardAnimation () {
  var list = document.querySelector('.section04_card_list');
  var wrp = document.querySelector('.section04_card_wrp');

  if (!list || !wrp) return;

  if (list.offsetWidth > wrp.offsetWidth) {
    sc4cardClone();
  } else {
    sc4cardRemove();
  }
}

function sc4cardClone () {
  var wrp = document.querySelector('.section04_card_wrp');
  if (!wrp) return;

  var cardList1 = document.querySelector('.section04_card_list.original');
  if (!cardList1) {
    cardList1 = wrp.querySelector('.section04_card_list');
    if (!cardList1) return;
    cardList1.classList.add('original');
  }
  
  if (wrp.querySelector('.section04_card_list.clone')) return;

  var clone = cardList1.cloneNode(true);
  clone.classList.add('clone');
  clone.setAttribute('tabindex', '-1');
  wrp.appendChild(clone);

  cardList1.style.left = '0px';
  clone.style.left = cardList1.offsetWidth + 'px';

  var dur = cardList1.childElementCount * 10 + 's';
  cardList1.style.animationDuration = dur;
  clone.style.animationDuration = dur;
}

function sc4cardRemove () {
  var wrp = document.querySelector('.section04_card_wrp');
  if (!wrp) return;

  var clone = wrp.querySelector('.section04_card_list.clone');
  if (clone) clone.remove();

  var original = wrp.querySelector('.section04_card_list.original');
  if (original) {
    original.classList.remove('original');
    original.style.left = '';
    original.style.animationDuration = '';
  }
}
