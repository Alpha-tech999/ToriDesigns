// 0nscroll animation
const observer = new
IntersectionObserver(enteries => {enteries.forEach(entry => {if (entry.isIntersecting){
    entry.target.classList.add('appear');
    observer.unobserve(entry.target);
}
});
});
document.querySelectorAll('.main-1').forEach(el => observer.observe(el));


 const hamburger = document.getElementById("hamburger");
 const mobileMenu = document.getElementById("mobileMenu");
 hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
 });