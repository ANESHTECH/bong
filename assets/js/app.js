






let mobilesearch = document.querySelector('.mobile_search');
let close = document.querySelector('.close');
let searchbody = document.querySelector('#mobile_search');

mobilesearch.addEventListener('click', function(){
    searchbody.classList.add('mobile_search_active');
});

close.addEventListener('click', function(){
    searchbody.classList.remove('mobile_search_active');
});

//* BANNER (Slick Slider)
$(document).ready(function(){
  $('.parent_slider').slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    adaptiveHeight: true,
    autoplay: false,
    autoplaySpeed: 2000,
    nextArrow: '<span class="right"><iconify-icon icon="lets-icons:arrow-right-light" width="24" height="24"></iconify-icon></span>',
    prevArrow: '<span class="left"><iconify-icon icon="lets-icons:arrow-left-light" width="24" height="24"></iconify-icon></span>',
  });
});
