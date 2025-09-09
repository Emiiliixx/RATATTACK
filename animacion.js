document.addEventListener("DOMContentLoaded", () => {
    const titles = document.querySelectorAll("h1, h2");
  
    titles.forEach((title, index) => {
      setTimeout(() => {
        title.classList.add("pratica");
      }, index * 300); 
    });
  });
  
  document.addEventListener("DOMContentLoaded", () => {
    const imagen = document.querySelector("img");
  
    const checkVisibility = () => {
      const rect = imagen.getBoundingClientRect();
      const windowHeight = window.innerHeight;
  
      if (rect.top < 0 || rect.bottom > windowHeight) {
        imagen.classList.add("img-hidden"); 
      } else {
        imagen.classList.remove("img-hidden"); 
        imagen.classList.add("img-animation"); 
      }
    };
  
 
    window.addEventListener("scroll", checkVisibility);
  
    
    checkVisibility();
  });