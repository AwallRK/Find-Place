
async function loadGoogleMapsApi() {
    const res = await fetch('/api/maps-key');
    const data = await res.json();
    const apiKey = data.key;
    if (!apiKey) throw new Error('Google Maps API key not found');
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&v=weekly`;
        script.async = true;
        script.defer = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

loadGoogleMapsApi().catch(err => {
    alert('Failed to load Google Maps API.');
    console.error(err);
});

const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const chatMessages = document.getElementById('chat-messages');

messageForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const prompt = messageInput.value.trim();
    if (!prompt) return;

    addMessageToChat(prompt, 'user');
    messageInput.value = '';

    const loadingMessage = addMessageToChat('Searching...', 'bot');

    try {
        const response = await fetch('/api/find-places', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
        });

        if (!response.ok) {
            throw new Error('Failed to contact server');
        }

        const places = await response.json();

        chatMessages.removeChild(loadingMessage);

        if (places && places.length > 0) {
            addMapMessageToChat(places);
        } else {
            addMessageToChat('Sorry, I could not find any matching locations.', 'bot');
        }

    } catch (error) {
        chatMessages.removeChild(loadingMessage);
        addMessageToChat('Oops, something went wrong. Please try again.', 'bot');
        console.error('Error:', error);
    }
});

function addMessageToChat(text, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);

    const p = document.createElement('p');
    p.innerText = text;
    messageElement.appendChild(p);

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return messageElement;
}

function addMapMessageToChat(places) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', 'bot-message');

    const p = document.createElement('p');
    p.innerText = `I found ${places.length} locations for you! Here is the map:`;
    messageElement.appendChild(p);

    const mapContainer = document.createElement('div');
    const mapId = 'map-' + Date.now();
    mapContainer.id = mapId;
    mapContainer.classList.add('map-container');
    messageElement.appendChild(mapContainer);

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    const firstLocation = places[0].geometry.location;
    const map = new google.maps.Map(document.getElementById(mapId), {
        zoom: 15,
        center: firstLocation,
    });

    const bounds = new google.maps.LatLngBounds();

    places.forEach(place => {
        const marker = new google.maps.Marker({
            position: place.geometry.location,
            map: map,
            title: place.name,
        });

        const infowindow = new google.maps.InfoWindow({
            content: `<strong>${place.name}</strong><br>${place.formatted_address}`,
        });

        marker.addListener('click', () => {
            infowindow.open(map, marker);
        });

        bounds.extend(marker.getPosition());
    });

    map.fitBounds(bounds);
}
