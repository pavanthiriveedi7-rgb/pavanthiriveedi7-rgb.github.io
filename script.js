const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('show')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(s=>io.observe(s));
document.getElementById('y').textContent=new Date().getFullYear();
const b=document.body;if(localStorage.theme==='light')b.classList.add('light');
document.getElementById('theme').onclick=()=>{b.classList.toggle('light');localStorage.theme=b.classList.contains('light')?'light':'dark'};