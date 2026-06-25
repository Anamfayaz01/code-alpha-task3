const images = [

{
title:"Modern Interior",
description:"Luxury living room with premium furniture and natural lighting.",
url:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200"
},

{
title:"Luxury Bedroom",
description:"Elegant bedroom interior design with modern decor.",
url:"https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200"
},

{
title:"Premium Lounge",
description:"Stylish hotel lounge designed for guest comfort.",
url:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
},

{
title:"Modern Suite",
description:"Beautiful suite with luxury interior architecture.",
url:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200"
},

{
title:"Hotel Living",
description:"Premium living area inspired by contemporary design.",
url:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200"
}

];

let current = 0;

function updateSlider(){

document.getElementById("mainImage").src =
images[current].url;

document.querySelector(".left1").src =
images[(current - 1 + images.length) % images.length].url;

document.querySelector(".left2").src =
images[(current - 2 + images.length) % images.length].url;

document.querySelector(".right1").src =
images[(current + 1) % images.length].url;

document.querySelector(".right2").src =
images[(current + 2) % images.length].url;

document.getElementById("imgTitle").textContent =
images[current].title;

document.getElementById("imgDescription").textContent =
images[current].description;
}

function nextSlide(){
current = (current + 1) % images.length;
updateSlider();
}

function prevSlide(){
current = (current - 1 + images.length) % images.length;
updateSlider();
}

updateSlider();

setInterval(nextSlide,4000);