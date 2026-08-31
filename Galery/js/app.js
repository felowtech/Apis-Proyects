const API_KEY = 'RF2SSeUgR08tBAEIzt5PVRqrrInpj7z8a2w1iR7K4a4MvJPi4wmR6CGr';
const API_URL = 'https://api.pexels.com/v1/curated?per_page=10&page=1';
const FALLBACK_API_URL = 'https://jsonplaceholder.typicode.com/photos';

const gallery = document.getElementById('gallery');
const loading = document.getElementById('loading');
const error = document.getElementById('error');

function getPhotoData(photo) {
    if (photo.src) {
        return {
            image: photo.src.medium || photo.src.original,
            title: photo.alt || photo.photographer || 'Imagen de Pexels',
            id: photo.id,
            album: photo.photographer || 'Pexels'
        };
    }

    return {
        image: photo.thumbnailUrl || photo.url,
        title: photo.title || 'Imagen',
        id: photo.id,
        album: photo.albumId || 'JSONPlaceholder'
    };
}

async function fetchPexelsPhotos() {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: API_KEY
        }
    });

    if (!response.ok) {
        throw new Error(`Error en la API de Pexels: ${response.status}`);
    }

    const data = await response.json();
    return data.photos || [];
}

async function fetchFallbackPhotos() {
    const response = await fetch(FALLBACK_API_URL);

    if (!response.ok) {
        throw new Error(`Error en la API de respaldo: ${response.status}`);
    }

    return await response.json();
}

async function fetchAndDisplayPhotos() {
    try {
        loading.style.display = 'block';
        error.style.display = 'none';
        gallery.innerHTML = '';

        let photos = [];

        try {
            photos = await fetchPexelsPhotos();
        } catch (pexelsError) {
            console.warn('Fallo la API de Pexels, usando respaldo:', pexelsError.message);
            photos = await fetchFallbackPhotos();
        }

        const firstTenPhotos = photos.slice(0, 10);

        if (!firstTenPhotos.length) {
            throw new Error('No se recibieron imágenes.');
        }

        loading.style.display = 'none';

        firstTenPhotos.forEach((photo) => {
            const photoData = getPhotoData(photo);
            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <img src="${photoData.image}" alt="${photoData.title}" class="card-image">
                <div class="card-content">
                    <div class="card-id">
                        <span>ID: ${photoData.id}</span>
                        <span>Fuente: ${photoData.album}</span>
                    </div>
                    <p class="card-title">${photoData.title}</p>
                </div>
            `;

            gallery.appendChild(card);
        });
    } catch (err) {
        console.error('Error:', err.message);
        loading.style.display = 'none';
        error.style.display = 'block';
        gallery.innerHTML = '';
    }
}

document.addEventListener('DOMContentLoaded', fetchAndDisplayPhotos);
