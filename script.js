const btn = document.querySelector('#jokeBtn');
const jokeText = document.querySelector('#jokeText');

btn.addEventListener('click', async () => {
    jokeText.textContent = 'Loading...';

    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
        const data = await response.json();

        jokeText.textContent = `${data.setup} - ${data.delivery}`;
    } catch {
        jokeText.textContent = 'Failed to load. Please check connection.';
        console.error(error);
    }
    
});