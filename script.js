// La navbar 
  const menuToggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');

  // Gestion du menu burger
  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });

  // Gestion des dropdowns au clic sur mobile
  const dropdownLinks = document.querySelectorAll('.dropdown > a');

  dropdownLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Empêche le lien de rediriger directement
      if (window.innerWidth <= 1100) {
        e.preventDefault();
        const dropdownMenu = link.nextElementSibling;
        dropdownMenu.style.display =
          dropdownMenu.style.display === "block" ? "none" : "block";
      }
    });
  });


// on récupère tous les .faq-item qui sont à l’intérieur de la section avec l’id faq. Donc items est une liste de tous les blocs de question/réponse 
const items = document.querySelectorAll('#questions .faq-item');

items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    // on ajoute l’attribut d’accessibilité aria-expanded : false (la section n’est pas ouverte) **pas d’effet visuel**
    btn.setAttribute('aria-expanded', 'false');
    if (answer) answer.style.display = 'none'; // à l’ouverture de la page, toutes les questions soient fermées

    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open'); // wasOpen enregistre si l’item était déjà ouvert avant le clic (true ou false)
      items.forEach(i => {   // on parcourt chaque bloc, un par un, pour les remettre dans leur état « fermé »
        i.classList.remove('open');
        const b = i.querySelector('.faq-question');  // bouton de la question dans cet item
        const a = i.querySelector('.faq-answer');  // réponse correspondante
        const ic = b.querySelector('.faq-icon');  // icône (flèche) contenue dans le bouton
        if (a) a.style.display = 'none'; // Si une réponse existe, on la cache. Cela garantit qu’après ce passage, aucune réponse n’est visible
        if (b) b.setAttribute('aria-expanded', 'false');  // On met aria-expanded="false" sur la question → ça indique que la réponse est désormais fermée (accessibilité)
        if (ic) ic.setAttribute('name', 'caret-down-outline');  // Si une icône existe, on change son attribut name pour qu’elle redevienne une flèche vers le bas (caret-down-outline)
        });

    if (!wasOpen) {
        item.classList.add('open');
        answer.style.display = 'block';  // Rend la réponse visible
        btn.setAttribute('aria-expanded', 'true');
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.setAttribute('name', 'caret-up-outline');  // Si elle existe, on change son attribut name → ça transforme la flèche vers le bas (caret-down-outline) en flèche vers le haut (caret-up-outline)
    }
    });
});


// Section nos vehicules 
const vehicules = [
  {
    nom: "Mercedes Classe C",
    marque: "Mercedes-Benz",
    modele: "Classe C",
    annee: 2023,
    prix: "120€/jour",
    image: "modeles/modele1.png"
  },
  {
    nom: "BMW Série 3",
    marque: "BMW",
    modele: "Série 3",
    annee: 2022,
    prix: "110€/jour",
    image: "modeles/modele22.png"
  },
  {
    nom: "Audi RS5",
    marque: "Audi",
    modele: "RS5",
    annee: 2023,
    prix: "115€/jour",
    image: "modeles/modele3.png"
  },
  {
    nom: "Range Rover Evoque",
    marque: "Land Rover",
    modele: "Evoque",
    annee: 2023,
    prix: "150€/jour",
    image: "modeles/modele4.png"
  },
  {
    nom: "Volkswagen Golf",
    marque: "Volkswagen",
    modele: "Golf",
    annee: 2022,
    prix: "90€/jour",
    image: "modeles/modele555.png"
  },
  {
    nom: "Porsche Macan",
    marque: "Porsche",
    modele: "Macan",
    annee: 2023,
    prix: "200€/jour",
    image: "modeles/modele66.png"
  },
  {
  nom: "Peugeot 3008",
  marque: "Peugeot",
  modele: "3008",
  annee: 2023,
  prix: "95€/jour",
  image: "modeles/modele7.png"
 }, 
 {
  nom: "Tesla Model 3",
  marque: "Tesla",
  modele: "Model 3",
  annee: 2024,
  prix: "160€/jour",
  image: "modeles/modele8.png"
 }
];


const listItems = document.querySelectorAll(".vehicules-list li");
const photo = document.getElementById("vehicule-photo");
const nom = document.getElementById("vehicule-nom");
const marque = document.getElementById("vehicule-marque");
const modele = document.getElementById("vehicule-modele");
const annee = document.getElementById("vehicule-annee");
const prix = document.getElementById("vehicule-prix");

listItems.forEach(item => {
  item.addEventListener("click", () => {
    // Retirer l'état actif de tous les li
    listItems.forEach(li => li.classList.remove("active"));
    item.classList.add("active");

    const index = item.getAttribute("data-id");
    const v = vehicules[index];

    // Mise à jour du contenu
    photo.src = v.image;
    nom.textContent = v.nom;
    marque.textContent = v.marque;
    modele.textContent = v.modele;
    annee.textContent = v.annee;
    prix.textContent = v.prix;

    // Petite animation sur l'image
    photo.style.transform = "scale(1.05)";
    setTimeout(() => {
      photo.style.transform = "scale(1)";
    }, 300);
  });
});