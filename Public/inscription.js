const logIn = document.getElementById('logIn');
const titre = document.querySelector('.titre');
const SignIn = document.getElementById('signIn');
const btnLog = document.querySelector('.btnLog');
const btnsignIn = document.querySelector('.btnInscri');
function moveToSingIn()
{
  logIn.style.transition = "1s ease-in-out";
  logIn.classList.toggle('moveLogIn');
  titre.style.transition = "1s ease-in-out";
  titre.classList.toggle('moveLogIn');
  btnLog.style.transition = "1s ease-in-out";
  btnLog.classList.toggle('disappearBtn');
  btnsignIn.style.transition = "1s ease-in-out";
  SignIn.style.transition = "1s ease-in-out";
  SignIn.classList.toggle('moveLogIn');
}

function appear()
{
  btnsignIn.style.opacity= '1';
}
function disappear()
{
  btnsignIn.style.opacity = '0'
}

function togglePasswordVisibility(input,id)
{
  const passwordInput = document.getElementById(input)
  const toggle = document.getElementById(id);

  if (passwordInput.type === 'password')
  {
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
//                pop_up Emal
// ------------------------------------------------------------------------------------------------------

const params= new URLSearchParams(window.location.search);

const modale = document.getElementById("maModale");
const spanFermer = document.querySelector(".fermer");
const btnOK = document.getElementById("btnOK");

if (params.get('error')==='Email'){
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
  window.history.replaceState({}, document.title, '/insription');
};

// ------------------------------------------------------------------------------------------------------
//                pop_up Confirmaton
// ------------------------------------------------------------------------------------------------------

const Confirm = document.getElementById("Confirmation");
if (params.get('success')==='Email'){
  Confirm.style.display='block';
}

// ------------------------------------------------------------------------------------------------------
//                pop_up Mot de passe
// ------------------------------------------------------------------------------------------------------
const Mdp1 = document.getElementById("MdpModale");
const SpanFermer = document.querySelector(".fermer");
const BtnOK = document.getElementById("btnOK");
if (params.get('error')==='Mot_de_passe'){
  Mdp1.style.display='block';
  const fermerModale = () => Mdp1.style.display = "none";
  SpanFermer.onclick = fermerModale;
  BtnOK.onclick = fermerModale;
  window.onclick = (event) => {
    if (event.target === Mdp1) fermerModale();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && Mdp1.style.display === "block") {
      fermerModale();
    }
  });
  window.history.replaceState({}, document.title, '/insription');
};
