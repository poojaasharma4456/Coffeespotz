// Toggle Menu Functionaliy Start
$(document).ready(function () {
  $(".hamburger-menu").click(function () {
    $("body").addClass("menuToggle");
  });
  $(".close-menu").click(function () {
    $("body").removeClass("menuToggle");
  });
});  
// Toggle Menu Functionaliy End

// Header Scroll JS Start
$(document).ready(function () {
  $(window).scroll(function () {
    var header = $("header");
    header.toggleClass("fixed-header", $(window).scrollTop() > 0);
  });
});
// Header Scroll JS End



// Read More Functionality JS Start
$('.subpage-readmore-btn').click(function (e) {
  e.preventDefault();
  const $this = $(this); 
  const content = $this.parent().prev(); 
  content.stop(true, true).slideToggle(500); 
  $this.html(function (_, currentHtml) {
    return currentHtml.includes('Read More') 
      ? 'Read Less <i class="fa-solid fa-angle-up"></i>' 
      : 'Read More <i class="fa-solid fa-angle-down"></i>';
  });
});
// Read More Functionality JS end

AOS.init({
  duration:1200,
});




// Flip Card JS Start
$(".flip").click(function(){
  $(this).parents(".card").toggleClass("flipped");
});
$(".clickcard").click(function(){
  $(this).toggleClass("flipped");
});
// Flip Card JS End