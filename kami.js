document.addEventListener("DOMContentLoaded", () => {
    const textElement = document.querySelector('.wavy-text');
    if (textElement) {
        const text = textElement.textContent;
        textElement.innerHTML = '';

        for (let i = 0; i < text.length; i++) {
            const letterSpan = document.createElement('span');
            letterSpan.textContent = text[i] === ' ' ? '\u00A0' : text[i];
            letterSpan.style.animationDelay = `${i * 0.1}s`;
            textElement.appendChild(letterSpan);
        }
    }
});

let postCount = 0;

function publishPost() {
    const title = document.getElementById('titleInput').value;
    const category = document.getElementById('catInput').value;
    const author = document.getElementById('authorInput').value;
    const content = document.getElementById('contentInput').value;

    if(!title || !content) {
        alert("⚠️ Oups ! Il manque le titre ou le contenu.");
        return;
    }

    const now = new Date();
    const dateOptions = { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' };
    const dateString = now.toLocaleDateString('fr-FR', dateOptions);

    const emptyMsg = document.getElementById('empty-msg');
    if(emptyMsg) emptyMsg.style.display = 'none';

    const postHTML = `
        <div class="post-card" onclick="animateCard(this)">
            <div class="post-meta">
                <span>📂 ${category || 'Général'}</span>
                <span>👤 ${author || 'Kamelia'} &nbsp;•&nbsp; 🕒 ${dateString}</span>
            </div>
            <div class="post-title">${title}</div>
            <div class="post-content">${content}</div>
        </div>
    `;

    const container = document.getElementById('posts-container');
    container.insertAdjacentHTML('afterbegin', postHTML);

    postCount++;
    document.getElementById('total-posts').innerText = postCount;

    clearForm();
}

function clearForm() {
    document.getElementById('titleInput').value = '';
    document.getElementById('catInput').value = '';
    document.getElementById('authorInput').value = '';
    document.getElementById('contentInput').value = '';
}

function resetAll() {
    document.getElementById('posts-container').innerHTML = `
        <div class="empty-state" id="empty-msg">
            <span class="empty-icon">📝 Le bloc est vide</span>
            <span class="empty-text">Ajoutez votre première note à gauche !</span>
        </div>
    `;
    postCount = 0;
    document.getElementById('total-posts').innerText = '0';
    clearForm();
}

function animateCard(element) {
    element.classList.remove('anim-click');
    void element.offsetWidth;
    element.classList.add('anim-click');
}