(function(){
var d=document,h=d.documentElement;h.classList.add("js");
var mb=d.querySelector(".menu-btn"),nl=d.querySelector(".navlinks");
if(mb&&nl){mb.addEventListener("click",function(){var o=nl.classList.toggle("open");mb.setAttribute("aria-expanded",o?"true":"false");});}
d.querySelectorAll(".has-drop>button").forEach(function(b){b.addEventListener("click",function(e){var li=b.parentNode;var o=li.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");});});
d.addEventListener("click",function(e){if(!e.target.closest(".has-drop")){d.querySelectorAll(".has-drop.open").forEach(function(li){li.classList.remove("open");li.firstElementChild.setAttribute("aria-expanded","false");});}});
d.querySelectorAll(".faq-q button").forEach(function(b){var a=d.getElementById(b.getAttribute("aria-controls"));
b.addEventListener("click",function(){var o=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",o?"false":"true");a.style.maxHeight=o?"0px":a.scrollHeight+"px";});
if(b.dataset.open==="1"){b.setAttribute("aria-expanded","true");a.style.maxHeight=a.scrollHeight+"px";}});
})();
