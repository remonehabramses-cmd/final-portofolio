var Allsections = document.querySelectorAll("section");
var AllLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function(){
  scrollRefresh();

})

scrollRefresh()
function scrollRefresh() {
  var goalSection ;
  

  for (var i = 0; i < Allsections.length; i++) {
    if (this.scrollY>= Allsections[i].offsetTop) {
      goalSection = Allsections[i].getAttribute("id");
    }
  }

  for (let i = 0; i < AllLinks.length; i++) {
    AllLinks[i].classList.remove("active");

    if (AllLinks[i].getAttribute("href")==`#${goalSection}`) {
      AllLinks[i].classList.add("active");
    }
    else{
      AllLinks[i].classList.remove("active")
    }
  }
}


if(localStorage.getItem("mode")){
if(localStorage.getItem("mode")=="dark"){
    document.querySelector("html").classList.add("dark")

}else{
      document.querySelector("html").classList.remove("dark")

}

}
else{
  localStorage.setItem("mode","dark")
}
document.getElementById("theme-toggle-button").addEventListener("click",function(){
  document.querySelector("html").classList.toggle("dark")
  if (localStorage.getItem("mode")== "dark"){
    localStorage.setItem("mode","light")
  }
  else{
    localStorage.setItem("mode","dark")
  }
})

document.getElementById("settings-toggle").addEventListener("click",function(){
  document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
  document.getElementById("settings-toggle").classList.toggle("show")
})







var AllFontsBtn = document.querySelectorAll(".myFonts button");


if (localStorage.getItem("font")) {
  var fontLocal = localStorage.getItem("font");

  
  document.body.classList.remove("font-alexandria");
  document.body.classList.remove("font-cairo");
  document.body.classList.remove("font-tajawal");

  
  if (fontLocal === "alexandria") {
    document.body.classList.add("font-alexandria");
  } else if (fontLocal === "cairo") {
    document.body.classList.add("font-cairo");
  } else if (fontLocal === "tajawal") {
    document.body.classList.add("font-tajawal");
  }

  
  for (let i = 0; i < AllFontsBtn.length; i++) {
    if (AllFontsBtn[i].getAttribute("data-font") === fontLocal) {
      AllFontsBtn[i].classList.add("active");
    } else {
      AllFontsBtn[i].classList.remove("active");
    }
  }
}


for (let i = 0; i < AllFontsBtn.length; i++) {
  AllFontsBtn[i].addEventListener("click", function () {

    
    for (let x = 0; x < AllFontsBtn.length; x++) {
      AllFontsBtn[x].classList.remove("active");
    }

    
    this.classList.add("active");

   
    var selectedFont = this.getAttribute("data-font");
    localStorage.setItem("font", selectedFont);

   
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");

   
    if (selectedFont === "alexandria") {
      document.body.classList.add("font-alexandria");
    } else if (selectedFont === "cairo") {
      document.body.classList.add("font-cairo");
    } else if (selectedFont === "tajawal") {
      document.body.classList.add("font-tajawal");
    }
  });
}





 var AllfiltersBtn= document.querySelectorAll("#portfolio-filters button");

for (let i = 0 ; i < AllfiltersBtn.length;i++){

AllfiltersBtn[i].addEventListener("click",function(){




  var allCardPort = document.querySelectorAll(".portfolio-item")

  var categ = AllfiltersBtn[i].getAttribute("data-filter")
  for(let x = 0 ; x < AllfiltersBtn.length;x++){
    AllfiltersBtn[x].classList.remove("active" ,"bg-linear-to-r","from-primary","to-secondry")
  }
  AllfiltersBtn[i].classList.add("active" ,"bg-linear-to-r","from-primary","to-secondry")
  
for (let i = 0; i < allCardPort.length; i++) {
  allCardPort[i].style.transition =" all  0.3s ease "
    
        allCardPort[i].style.transform="scale(0.6)"
        allCardPort[i].style.opacity ="0"
        setTimeout(function(){
           allCardPort[i].style.display="none"
        },400)
        
        setTimeout(function(){
     
      if(allCardPort[i].getAttribute("data-category")==categ){
        allCardPort[i].style.display="block"
       setTimeout(function(){
           allCardPort[i].style.transition =" all  0.3s ease "
    
        allCardPort[i].style.transform="scale(1)"
        allCardPort[i].style.opacity ="1"
       },100);
      }

        },400);


  
}

})


}

var scrollBtn = document.getElementById("scroll-to-top");


window.onscroll = function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
};


scrollBtn.onclick = function () {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
};
var widthCard = document.querySelector(".testimonial-card").offsetWidth
var index = 0

document.getElementById("next-testimonial").addEventListener("click",function(){
  index++
  if(index==4){
  index =0
}
update()
})

function update(){
    document.getElementById("testimonials-carousel").style.transform=`translateX(${widthCard*index}px)`

}
document.getElementById("prev-testimonial").addEventListener("click",function(){
  index--
  if(index<0){
  index =3
}
update()
})

var allIndecators = document.querySelectorAll(".carousel-indicator")
console.log(allIndecators)
for (let i = 0; i < allIndecators.length; i++) {
allIndecators[i].addEventListener("click",function(){
  index=i
  update()
});
  
}














// var filterButtons = document.querySelectorAll(".portfolio-filter");
// var portfolioItems = document.querySelectorAll(".portfolio-item");

// var i = 0;
// while (i < filterButtons.length) {
//   filterButtons[i].addEventListener("click", function () {

//     // remove active state from all buttons
//     var j = 0;
//     while (j < filterButtons.length) {
//       filterButtons[j].classList.remove("active");
//       filterButtons[j].setAttribute("aria-pressed", "false");
//       j++;
//     }

//     // activate clicked button
//     this.classList.add("active");
//     this.setAttribute("aria-pressed", "true");

//     var selectedFilter = this.getAttribute("data-filter");

//     // show / hide portfolio items
//     var k = 0;
//     while (k < portfolioItems.length) {
//       var itemType = portfolioItems[k].getAttribute("data-category");

//       if (selectedFilter === "all" || itemType === selectedFilter) {
//         portfolioItems[k].style.display = "";
//       } else {
//         portfolioItems[k].style.display = "none";
//       }

//       k++;
//     }
//   });

//   i++;
// }







// const carousel = document.getElementById("testimonials-carousel");
// const cards = document.querySelectorAll(".testimonial-card");
// const nextBtn = document.getElementById("next-testimonial");
// const prevBtn = document.getElementById("prev-testimonial");
// const indicators = document.querySelectorAll(".carousel-indicator");

// let currentSlide = 0;
// let visibleCount = getVisibleCount();

// function getVisibleCount() {
//   if (window.innerWidth >= 1024) return 3;
//   if (window.innerWidth >= 640) return 2;
//   return 1;
// }

// function renderSlide() {
//   const cardWidth = cards[0].offsetWidth;
//   carousel.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

//   indicators.forEach((dot, i) => {
//     dot.classList.toggle("bg-accent", i === currentSlide);
//     dot.setAttribute("aria-selected", i === currentSlide);
//   });
// }

// // Next
// nextBtn.addEventListener("click", () => {
//   const maxSlide = cards.length - visibleCount;
//   currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
//   renderSlide();
// });

// // Prev
// prevBtn.addEventListener("click", () => {
//   const maxSlide = cards.length - visibleCount;
//   currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
//   renderSlide();
// });

// // Indicators
// indicators.forEach((dot, i) => {
//   dot.addEventListener("click", () => {
//     currentSlide = i;
//     renderSlide();
//   });
// });

// // Resize
// window.addEventListener("resize", () => {
//   visibleCount = getVisibleCount();
//   renderSlide();
// });

// // Init
// renderSlide();

