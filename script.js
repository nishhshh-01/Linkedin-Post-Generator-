async function generatePost() {
    const topic = document.getElementById('topic').value;
    const tone = document.getElementById('tone').value;
    const outputDiv = document.getElementById('output');
    const resultContainer = document.getElementById('result-container');
    const btnText = document.getElementById('btn-text');
    const loader = document.getElementById('loader');

    if (!topic) return alert("Please type a topic first!");

    // UI Loading State
    btnText.innerText = "Writing...";
    loader.classList.remove('hidden-loader');
    loader.classList.add('loader');
    resultContainer.classList.add('hidden');

    try {
        const response = await fetch('http://localhost:5000/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ topic, tone })
        });

        const data = await response.json();
        outputDiv.innerText = data.post;
        resultContainer.classList.remove('hidden');
    } catch (error) {
        alert("Make sure your server is running!");
    } finally {
        // Reset Button
        btnText.innerText = "Generate Content";
        loader.classList.remove('loader');
        loader.classList.add('hidden-loader');
    }
}

function copyPost() {
    const text = document.getElementById('output').innerText;
    navigator.clipboard.writeText(text);
    
    // Copy hone par visual feedback
    const copyBtn = document.querySelector('.copy-icon-btn i');
    copyBtn.classList.replace('fa-regular', 'fa-solid');
    setTimeout(() => {
        copyBtn.classList.replace('fa-solid', 'fa-regular');
    }, 2000);
}