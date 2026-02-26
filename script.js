const destinations = [
    { name: 'Paris, France', price: '$899', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80' },
    { name: 'Bali, Indonesia', price: '$1,200', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Kyoto, Japan', price: '$1,100', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80' }
];

function loadDestinations() {
    const container = document.getElementById('destination-container');
    
    destinations.forEach(place => {
        const cardHTML = `
            <div class="col-md-4">
                <div class="card h-100 shadow-sm">
                    <img src="${place.img}" class="card-img-top" alt="${place.name}">
                    <div class="card-body">
                        <h5 class="card-title">${place.name}</h5>
                        <p class="card-text text-muted">Starting from <span class="text-primary fw-bold">${place.price}</span></p>
                        <a href="#" class="btn btn-outline-primary btn-sm w-100">View Details</a>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', loadDestinations);