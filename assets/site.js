// mobile menu toggle (staging does this in React)
(function(){var b=document.querySelector('.menu-btn'),m=document.getElementById('mobile-menu');if(!b||!m)return;
b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);m.hidden=!o;m.setAttribute('data-open',o);document.body.style.overflow=o?'hidden':'';});})();
