jQuery(window).on("scroll touchmove", function () {
  $('.header').toggleClass('header-tiny', $(document).scrollTop() > 0);

});
$(document).ready(function (e) {
  $('.navbar-toggler').on('click', function () {
    $('.navbar').toggleClass('in');
    $('html').toggleClass('no-scroll');
    $('.navbar-collapse').toggleClass('show');
    $(this).toggleClass('open');
  });

  $(".navbar-collapse ul li a").click(function () {
    $('.navbar-toggler').toggleClass('open');
  });
  $("ul li:has(ul)").addClass("dropdown");

  $(".navbar-collapse").on("click", ".dropdown a", function () {
    if ($(this).width() < 800) {
      if ($(this).next("ul").is(":visible")) {
        $(this).next("ul").slideUp("fast");
        $(this).removeClass("active");
      } else {
        $(this)
          .closest("ul")
          .children(".dropdown")
          .children(".active")
          .next("ul")
          .slideUp("fast");
        $(this)
          .closest("ul")
          .children(".dropdown")
          .children(".active")
          .removeClass("active");
        $(this).next().slideToggle("fast");
        $(this).addClass("active");
      }
    }
  });

  $(".offer-close").on('click', function () {
    $('.offer-bar').slideUp();
  });


//   $('.split_text').each(function() {
//     var letters = $(this).text().split('');
//     $(this).empty().html(function() {
//         for (i = 0; i < letters.length; i++) {
//             if (i == 0) {
//                 $(this).append('<span>' + letters[i] + '</span>');
//             } else {
//                 $(this).append(' <span>' + letters[i] + '</span>');
//             }
//         }
//     });
// });


  $('.home-banner .container').slick({
		dots: true,
		arrows: false,
		loop: true,
		swipe: true,
		infinite: true,
		pauseOnHover: false,
		autoplay: true,
		cssEase: 'cubic-bezier(.52,.18,.27,.92)',
    autoplaySpeed: 6000,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
    responsive: [{
      breakpoint: 767,
      settings: {
        adaptiveHeight: true,
      }
    }]
	});

  $(".investors-slider").slick({
    dots: true,
    arrows: false,
    loop: true,
    draggable: true,
    infinite: true,
    pauseOnHover: false,
    autoplay: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [{
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    }],
  });

  $(".packages-slider").slick({
    dots: false,
    arrows: false,
    loop: false,
    draggable: false,
    infinite: true,
    pauseOnHover: false,
    autoplay: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: ".packages-slider-nav",
  });
  //nav slider
  $(".packages-slider-nav").slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    asNavFor: ".packages-slider",
    dots: false,
    arrows: false,
    focusOnSelect: true,
    verticalSwiping: true,
  });

  $(".testimonial-slider").slick({
    dots: false,
    arrows: true,
    centerMode: true,
    centerPadding: '60px',
    loop: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    responsive: [{
      breakpoint: 768,
      settings: {
        centerPadding: '40px',
        slidesToShow: 1
      }
    }]
  });

  $(".partners-slider").slick({
    dots: false,
    arrows: false,
    loop: true,
    draggable: true,
    infinite: true,
    pauseOnHover: false,
    autoplay: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '60px',
    responsive: [{
      breakpoint: 767,
      // settings: {
      //   slidesToShow: 2,
      //   slidesToScroll: 2,

      // },
      settings: "unslick"
    }],
  });

  $(".media-news-slider").slick({
    dots: false,
    arrows: true,
    loop: true,
    draggable: true,
    infinite: true,
    pauseOnHover: false,
    autoplay: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [{
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    }],
  });

  $('.others-package-slider').slick({
    dots: false,
    arrows: false,
    centerMode: false,
    centerPadding: '60px',
    loop: false,
    slidesToShow: 4,
    autoplay: true,
    responsive: [{
      breakpoint: 768,
      settings: {
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 1
      }
    }]
  });

  // $('.why-carnival-slider').slick({
  //   dots: false,
  //   arrows: true,
  //   centerMode: true,
  //   centerPadding: '60px',
  //   loop: false,
  //   slidesToShow: 3,
  //   autoplay: false,
  //   responsive: [{
  //     breakpoint: 768,
  //     settings: "unslick"
  //   }]
  // });

  $('.feedback-slider').slick({
    dots: false,
    arrows: true,
    centerMode: true,
    centerPadding: '60px',
    loop: false,
    slidesToShow: 1,
    autoplay: false,
    responsive: [{
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        arrows: false
      }
    }]
  });

  $(".trusted-slider").slick({
    dots: false,
    arrows: false,
    loop: true,
    draggable: true,
    infinite: true,
    pauseOnHover: false,
    autoplay: true,
    speed: 300,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [{
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    }],
  });

  // slider
  $slick_slider = $('.why-different-slider');
  settings_slider = {
    dots: false,
    arrows: false,
    centerMode: true,
    loop: false,
    speed: 500,
    autoplay: true,
    centerPadding: '60px',
  }
  slick_on_mobile($slick_slider, settings_slider);

  // slick on mobile
  function slick_on_mobile(slider, settings) {
    $(window).on('load resize', function () {
      if ($(window).width() > 767) {
        if (slider.hasClass('slick-initialized')) {
          slider.slick('unslick');
        }
        return
      }
      if (!slider.hasClass('slick-initialized')) {
        return slider.slick(settings);
      }
    });
  };
  
  // banner slider
  var move_position = [
    'right-center',
    'bottom-center',
    'left-top'
  ]
  var classIndex = 0;
  function loopClasses() {
    var currentClass = move_position[classIndex];
    for (var i = 0; i < move_position.length; i++) {
      $('.banner').removeClass(move_position[i]);
    }
    $('.banner').addClass(currentClass);
    classIndex = (classIndex + 1) % move_position.length
  }
  setInterval(loopClasses, 3000);

  //video popup
  setVideoEvent();
  function setVideoEvent() {
    $('.as-show-video').on('click', function () {
      playVideo(this);
      return false;
    });
    $('.as-close-video').on('click', function () {
      closeVideo();
      return false;
    });
  }

  function playVideo(obj) {
    var videoOptions = {
      width: 640,
      height: 360
    },
      size = getPlaySize(),
      videoKey = $(obj).attr('video-key'),
      source = $(obj).attr('data-source'),
      playerWidth = size.width,
      playerHeight = size.height;
    if (source == 'youku') {
      loadJs('http://player.youku.com/jsapi', function () {
        $('.video-container .video-area').css({
          height: size.height,
          width: size.width
        });
        $('.video-container').addClass('in');
        window.playerObj = new YKU.Player('videoplayer', {
          styleid: '0',
          client_id: 'ebab0e7d5e04b44d',
          vid: videoKey,
          autoplay: true
        });
      });
    } else {
      loadJs('https://www.youtube.com/player_api/', function () {
        if (window.player && window.player.loadVideoById) {
          window.player.loadVideoById(videoKey);
        } else {
          window.loadVideo =
            setInterval(function () {
              window.player && window.player.loadVideoById && window.player.loadVideoById(videoKey) && clearInterval(window.loadVideo);
            }, 300);
        }
        $('.video-container').addClass('in');
        $('.video-container .video-area').css({
          height: size.height,
          width: size.width
        });
        if (window.player && window.player.playVideo) {
          window.player.playVideo();
        } else {
          window.tryPlay =
            setInterval(function () {
              window.player && window.player.playVideo && window.player.playVideo() && clearInterval(window.tryPlay);
            }, 300);
        }
      });
    }

    function onPlayerStateChange(event) {
      if (event.data == YT.PlayerState.ENDED) {
        player && player.playVideo && player.playVideo();
      }
    }

    function getPlaySize() {
      var size = {
        height: 0,
        width: 0
      };
      if (window.innerWidth / (window.innerHeight - 80) > videoOptions.width / videoOptions.height) {
        size.height = window.innerHeight;
        size.width = (window.innerHeight - 80) * videoOptions.width / videoOptions.height;
      } else {
        size.width = window.innerWidth;
        size.height = window.innerWidth * videoOptions.height / videoOptions.width + 80;
      }
      return size;
    }

    function onYouTubePlayerAPIReady() {
      window.player = new YT.Player('videoplayer', {
        width: playerWidth,
        height: playerHeight,
        events: {
          'onStateChange': onPlayerStateChange
        }
      });
    }

    window.onYouTubePlayerAPIReady = onYouTubePlayerAPIReady;
  }

  function closeVideo() {
    clearInterval(window.tryPlay);
    clearInterval(window.loadVideo);
    window.player && window.player.pauseVideo && window.player.pauseVideo();
    $('.as-video-container').eq(0).removeClass('in');
  }

  function loadJs(src, callback) {
    var _doc = document.getElementsByTagName('head')[0];
    var script = document.createElement('script');
    if (!src) {
      alert('loadJså‡½æ•°çš„srcä¸èƒ½ä¸ºç©ºï¼');
      return false;
    }
    if (loadJs.isLoad) {
      if (typeof callback == 'function') {
        callback();
      }
    } else {
      script.setAttribute('type', 'text/javascript');
      script.setAttribute('src', src);
      _doc.appendChild(script);
    }
    script.onload = function () {
      loadJs.isLoad = true;
      if (typeof callback == 'function') {
        callback();
      }
    }
  }
  //wow script 
  new WOW().init();
});

function showModal(id) {
  $("#" + id).fadeIn(200);
  $("body").toggleClass("no-scroll");
}

function hideModal(id) {
  $("#" + id).fadeOut(400);
  $("body").toggleClass("no-scroll");
}


$('.contact-btn').on('click', function (e) {
  $('.contact-channel-mobile').toggleClass('show');
  $(this).toggleClass('close');
  e.stopPropagation();
});

//for mobile view
if ($(window).width() < 767) {
  //partners section collapse
  $(".partners-box ul").hide();
  $(".partners-heading").on('click', function () {
    $(this).toggleClass('active');
    var target = $(this).parent().children("ul");
    $(target).slideToggle();
  });
}

//blog list view more
// $(".blog-list .row div[class*=col-]:not(:nth-child(-n+3))").addClass("showhide");
// $('.blog-list .row div[class*=col-].showhide').hide();
// $('.btn-more').on('click', function (e) {
//     $('.blog-list .row div[class*=col-].showhide').slideToggle();
//     $(this).toggleClass('btn-less');
//     $('.btn-more.btn-less').hide();
//     e.preventDefault();
// });

(function(e) {
  e.fn.visible = function(t, n, r) {
      var i = e(this).eq(0)
        , s = i.get(0)
        , o = e(window)
        , u = o.scrollTop()
        , a = u + o.height()
        , f = o.scrollLeft()
        , l = f + o.width()
        , c = i.offset().top
        , h = c + i.height()
        , p = i.offset().left
        , d = p + i.width()
        , v = t === true ? h : c
        , m = t === true ? c : h
        , g = t === true ? d : p
        , y = t === true ? p : d
        , b = n === true ? s.offsetWidth * s.offsetHeight : true
        , r = r ? r : "both";
      if (r === "both")
          return !!b && m <= a && v >= u && y <= l && g >= f;
      else if (r === "vertical")
          return !!b && m <= a && v >= u;
      else if (r === "horizontal")
          return !!b && y <= l && g >= f
  }
}
)(jQuery)
var wholeWindow = $(window);
var box = $('.be-animated');
wholeWindow.scroll(function() {
  box.each(function(i, obj) {
      if ($(obj).visible(true)) {
          $(obj).addClass('in-view');
      }
  });
});