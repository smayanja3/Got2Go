const editForm = document.querySelector('#editF')
const userLocation = document.querySelector('#userLocation')
// used to create sort restrooms rom nearest to me
const latInput = document.querySelector('#lat')
const lngInput = document.querySelector('#lng')
const savedLocation = sessionStorage.getItem('userLocation')
const errorMessage = document.querySelector('#locationMessage')

// PUT ======================================================================
//---- edit form on the edit page
if (editForm) {
    editForm.addEventListener('submit', (e) => {
        e.preventDefault()

        const id = editForm.dataset.id

        fetch(`/restrooms/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                //removed name because i dont want the user to change it
                isFree: document.getElementById('isFree').checked,
                is24Hours: document.getElementById('is24Hours').checked,
                hours: document.getElementById('hours').value,
                babyChanging: document.getElementById('babyChanging').checked
            }),
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                window.location.href = '/restrooms'
            })
            .catch(err => console.log(err))
    })
}

// GET LOCATION ===================================================================
//----
if (userLocation) {
    userLocation.addEventListener('click', () => {
        console.log('Hello User')
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const coords = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };// need stringify because localStorage can only store strings
                    // After (clears automatically when the tab or window closes)
                    sessionStorage.setItem('userLocation', JSON.stringify(coords));
                    console.log('Saved', coords);
                    if (errorMessage) {
                        errorMessage.textContent = ''
                    }

                    if (latInput && lngInput) {
                        latInput.value = coords.lat
                        lngInput.value = coords.lng
                    }
                },
                (error) => {
                    console.error("Location error:", error.message);
                    if (errorMessage) {
                        errorMessage.textContent = 'Location is off. Turn it on to sort by nearest.'
                    }
                }
            );
        }
    })
}

//SORT- NEAREST TO ME ===================================================================
//---- 
console.log('latInput', latInput)
console.log('lngInput', lngInput)
console.log('savedLocation', savedLocation)
if (latInput && lngInput && savedLocation) {
    const { lat, lng } = JSON.parse(savedLocation)
    latInput.value = lat
    lngInput.value = lng
}