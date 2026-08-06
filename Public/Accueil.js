const cache = document.querySelector('.cache');
const header = document.querySelector('header');
const feuille1 = document.querySelector('.f1');
const feuilleMort =  document.querySelector('.morte');
const carbone = document.querySelector('.carbone');
const image =  document.querySelector('.image-illu');
const definition = document.querySelector('.box');
const main = document.querySelector('main');
const footer = document.querySelector('footer');
const title = document.querySelector('.title');
const title1 = document.querySelector('.title1');
const title2 = document.querySelector('.title2');

const chine = document.querySelector('.chine');
const usa = document.querySelector('.usa');
const inde = document.querySelector('.inde');
const russe = document.querySelector('.russe');
const japan = document.querySelector('.japan');
if(window.innerWidth  >768)
{
  document.querySelectorAll('.service').forEach(service => 
  {
    service.style.animationPlayState = 'running';
  }
  );
  document.querySelectorAll('.paire').forEach(paire => 
  {
    paire.style.animationPlayState = 'running';
  });
}

cache.addEventListener('click', () => 
{
    feuilleMort.style.transition = '1.5s ease-out';
    feuilleMort.style.top = '100%';
    feuilleMort.style.right = '0';
    feuille1.style.transition = '.5s ease';
    feuille1.style.top = '10%';
    feuille1.style.left = '0';
    setTimeout(()=> 
    {
        feuilleMort.style.display = 'none';
        feuille1.style.display = 'none';
        cache.style.transition = '1s linear';
        cache.style.transform = 'scaleY(0)';
        header.style.transition = '0.5s linear';
        carbone.classList.add('couleur');console.log('ok');
        definition.style.transition = '1s ease';
    }, 1600);
    setTimeout(()=> 
    {
        main.style.display = 'block';
        footer.style.display = 'block';
    }, 4500);
});

const target = document.querySelector('.usa');

function animateCount(el) {
  const target = +el.getAttribute("data-target");
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 500);

  const counter = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(counter);
    } else {
      el.textContent = current.toFixed(1);
    }
  }, 500);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {

      document.querySelectorAll('.emission')
        .forEach(div => div.classList.add('show'));

      document.querySelector('.progressChina').classList.add('fill-china');
      document.querySelector('.progressUsa').classList.add('fill-usa');
      document.querySelector('.progressInde').classList.add('fill-inde');
      document.querySelector('.progressRussia').classList.add('fill-russia');
      document.querySelector('.progressJapan').classList.add('fill-japan');

      document.querySelectorAll('.count')
        .forEach(el => animateCount(el));
    }
    else
    {
      document.querySelectorAll('.emission')
        .forEach(div => div.classList.remove('show'));

      document.querySelector('.progressChina').classList.remove('fill-china');
      document.querySelector('.progressUsa').classList.remove('fill-usa');
      document.querySelector('.progressInde').classList.remove('fill-inde');
      document.querySelector('.progressRussia').classList.remove('fill-russia');
      document.querySelector('.progressJapan').classList.remove('fill-japan');
    }
  });
});

observer.observe(target);

const targetIntro = document.querySelector('.pays')
const observer2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting)
    {
        document.querySelector('.title').style.animationPlayState = 'running';
        document.querySelector('.title1').style.animationPlayState = 'running';
        document.querySelector('.title2').style.animationPlayState = 'running';
        console.log('view entré')
    }
  });
});
observer2.observe(targetIntro);

const targetService = document.querySelector('.illu4');
const observer3 = new IntersectionObserver((entries) =>
{
  entries.forEach(entry => {
    if (entry.isIntersecting)
    {
      document.querySelector('.illu1').style.animationPlayState = 'running';
      document.querySelector('.illu3').style.animationPlayState = 'running';
      document.querySelector('.illu2').style.animationPlayState = 'running';
      document.querySelector('.illu').style.transition = "1.5s ease-out";
      document.querySelector('.illu').style.left = "75%";
      observer3.unobserve(entry.targetService)
    }
  });
});
observer3.observe(targetService);

const targetLog = document.querySelector('.section5_login');
const observerLog = new IntersectionObserver((entries) =>
{
  entries.forEach(entry =>
  {
    if(entry.isIntersecting)
    {
      document.querySelector('.nav-mobile').style.display ='none';
      console.log('log In')
    }
    else if( window.innerWidth <768 )
    {
      document.querySelector('.nav-mobile').style.display ='block';
      console.log('log out')
    }
  }
  )
})
observerLog.observe(targetLog)

function togglePasswordVisibility()
{
  const passwordInput = document.querySelector('#password');
  const toggle = document.getElementById('toggle');

  if (passwordInput.type === 'password')
  {
    console.log('ca marche')
    passwordInput.type = 'text';
    toggle.classList.replace('fa-lock', 'fa-lock-open');
  }
  else
  {
    passwordInput.type = 'password';
    toggle.classList.replace('fa-lock-open', 'fa-lock');
  }
}

// ------------------------------------------------------------------------------------------------------
//                pop_up Mot de passe
// ------------------------------------------------------------------------------------------------------

const params= new URLSearchParams(window.location.search);

const modale = document.getElementById("maModale");
const spanFermer = document.querySelector(".fermer");
const btnOK = document.getElementById("btnOK");

if (params.get('error')==='Mot_de_passe'){
  modale.style.display='block';
  const fermerModale = () => modale.style.display = "none";
  spanFermer.onclick = fermerModale;
  btnOK.onclick = fermerModale;
  window.onclick = (event) => {
    if (event.target === modale) fermerModale();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modale.style.display === "block") {
      fermerModale();
    }
  });
  window.history.replaceState({}, document.title, '/Carbone');
};