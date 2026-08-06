document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.liste li[data-target]');
    const contentSections = document.querySelectorAll('.contenu-section');
    function showSection(targetId) {
    
        navLinks.forEach(link => {
            link.classList.remove('active-link');
        });

        contentSections.forEach(section => {
            section.classList.remove('active');
            console.log('aaaa')
        });

        
        const targetSection = document.querySelector(`.contenu-section#${targetId}`);
        console.log(targetSection)
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('bbb')
        }
    
        const activeLink = document.querySelector(`li[data-target="${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active-link');
        }
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            
            const targetId = event.currentTarget.getAttribute('data-target');
            
            showSection(targetId);
            console.log(targetId)
        });
    });
 
    showSection('Calculo-carbone'); 
    console.log('bonjour')
});


// const btnCalculer = document.querySelector('.calculer');
// btnCalculer.addEventListener('click', () =>
// {
//     document.querySelector('.presentation-calcul').style.display = 'none';
//     document.querySelector('.box-calculer').style.display = 'block';
// });
if (graphiti.transport===0 && graphiti.Logement===0 && graphiti.Alimentation===0 && graphiti===0){
    const ctx = document.getElementById('monGraphique').getContext('2d');

    const myChart = new Chart(ctx, {
        type: 'doughnut', 
        data: {
            labels: ['Transport', 'Logement', 'Publicité', 'Emailing'],
            datasets: [{
                label: 'kg CO2/',
                data: [
                    graphiti.transport,
                    graphiti.Logement,
                    graphiti.Alimentation,
                    graphiti.Achat
                ],
                backgroundColor: [
                    'rgb(203, 224, 8)',
                    'rgb(3, 85, 3)',
                    'rgb(12, 150, 12)',
                    'rgba(95, 255, 95, 0.767)'
                ],
                hoverOffset: 4 
            }]
        },
        options: {
            plugins: {
                legend: {
                    display: false,
                    position: 'right', // Options: 'top', 'bottom', 'left', 'right'
                    align: 'center',  // Options: 'start', 'center', 'end'
                    labels: {
                        padding: 20,   // Espace entre les labels
                        usePointStyle: true // Transforme les carrés en cercles
                    }
                }
            }
        }
    });
}

    function calculate() {
        // Facteurs d'émission simplifiés (kg CO2e par unité)
        const housingFactor = 0.05; // par m2 par jour
        const transportFactor = 0.18; // par km (moyenne voiture/commun)
        const shoppingFactor = 0.12; // par euro dépensé

        const housing = parseFloat(document.getElementById('housing').value) || 0;
        const food = parseFloat(document.getElementById('food').value) || 0;
        const transport = parseFloat(document.getElementById('transport').value) || 0;
        const shopping = parseFloat(document.getElementById('shopping').value) || 0;

        const total = (housing * housingFactor) + food + (transport * transportFactor) + (shopping * shoppingFactor);
        document.querySelector('.response-calcul').innerHTML = total + "<span class=\"unit\">kg CO2/Jour</span>";
        
        let transport_GES = transport*transportFactor;
        let shopping_GES = shopping*shoppingFactor;
        let house_GES = housing*housingFactor
        let list_emission = [food, transport_GES, shopping_GES, house_GES];
        let GES_max = Math.max(...list_emission);

        const scoreElement = document.getElementById('total-score');
        scoreElement.innerText = total.toFixed(2);
        const feedback = document.getElementById('feedback');
        if (total === 0) {
            feedback.innerText = "Entrez vos données pour voir l'analyse.";
            feedback.style.color = "white";
        } else if (total < 10) {
            feedback.innerText = "Excellent ! Votre empreinte est très faible.";
            feedback.style.color = "#52b788";
        } else if (total < 25) {
            feedback.innerText = "C'est dans la moyenne, mais vous pouvez faire mieux.";
            feedback.style.color = "#ffd166";
        } else {
            feedback.style.color = "red";
            if (GES_max == food)
            {
                feedback.innerText = "Taux d'empreinte carbone élévé, pensez à modérer votre alimentation";
            }
            else if (GES_max == transport_GES)
            {
                feedback.innerText = "Taux d'empreinte carbone élévé, pensez à utiliser des vélos";
            }
            else if (GES_max == shopping_GES)
            {
                feedback.innerText = "Taux d'empreinte carbone élevé, pensez à diminuer vos achats";
            }
            else 
            {
                feedback.innerText = "Taux d'empreinte carbone élevé, place occupé élevée"
            }
        }
    }

// ------------------------------------------------------------------------------------------------------
//                pop_up Deconnexion
// ------------------------------------------------------------------------------------------------------
function up(){
    const modale = document.getElementById("maModale");
    modale.style.display='block';
}

function Cachee(){
    const btnOui= document.getElementById("btnOui");
    if (btnOui) {
        btnOui.onclick = (e) => {
            e.preventDefault();
            window.history.replaceState(null, "", "/Carbone");
            Window.location.href= "/DeconnexionOui";
        }
    }
}


document.querySelectorAll('.video-container').forEach(container =>
{
    const video = container.querySelector("#video");
    const playBtn = container.querySelector("#playBtn");

    playBtn.addEventListener('click', () =>
    {
        document.querySelectorAll('.video-container').forEach(otherContainer =>
        {
            const otherVideo = otherContainer.querySelector("#video");
            const otherPlayBtn = otherContainer.querySelector("#playBtn");

            if (otherVideo !== video)
            {
                otherVideo.pause();
                otherVideo.controls = false;
                otherPlayBtn.style.display = "flex";
            }
        }
        );
        video.play();
    })

    video.addEventListener("play",() =>
    {
        playBtn.style.display = "none";
        video.controls = true;
    }
    );
    video.addEventListener("pause", () =>
    {
        playBtn.style.display = "flex";
        video.controls = false;
    });
    video.addEventListener('ended', () =>
    {
        playBtn.style.display = "flex";
        video.controls = false;
    });
    document.addEventListener('keydown', (e) =>
    {
        if (e.code === "Space")
        {
            document.querySelectorAll('.video-container').forEach(otherContainer =>
            {
                const otherVideo = otherContainer.querySelector("#video");
                const otherPlayBtn = otherContainer.querySelector("#playBtn");

                if (otherVideo !== video)
                {
                    otherVideo.pause();
                    otherVideo.controls = false;
                    otherPlayBtn.style.display = "flex";
                }
            }
            );
        }
    })
}
)