const endpoint = 'https://dog.ceo/api/breeds/image/random';
const button = document.querySelector('#dog-button');
const image = document.querySelector('#dog-image');
const message = document.querySelector('#dog-message');

async function displayDog() {
  button.disabled = true;
  button.textContent = 'Chargement…';
  image.hidden = true;
  message.hidden = false;
  message.textContent = 'Recherche d’un chien…';

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    image.src = data.message;
    image.alt = 'Photo aléatoire de chien fournie par Dog CEO';
    image.hidden = false;
    message.hidden = true;
  } catch (error) {
    console.error(error);
    message.textContent = 'Impossible de charger un chien. Vérifie ta connexion puis réessaie.';
  } finally {
    button.disabled = false;
    button.textContent = 'Afficher un chien !';
  }
}

button.addEventListener('click', displayDog);
