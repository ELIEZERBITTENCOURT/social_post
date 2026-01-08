const posts = [];
const comments = {};
let postToDelete = null;

function publishPost() {
    const content = document.getElementById('postContent').value.trim();

    if (!content) {
        alert('Por favor, escreva algo antes de publicar!');
        return;
    }

    const post = {
        id: Date.now(),
        content: content,
        author: 'Usuário',
        timestamp: new Date(),
        likes: 0
    };

    posts.unshift(post);
    document.getElementById('postContent').value = '';
    renderFeed();
}

function formatTime(date) {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return 'Agora mesmo';
    if (diff < 3600) return `${Math.floor(diff / 60)} min atrás`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
    return date.toLocaleDateString('pt-BR');
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        renderFeed();
    }
}

function deletePost(postId) {
    postToDelete = postId;
    document.getElementById('deleteModal').classList.add('active');
}

function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    postToDelete = null;
}

function confirmDelete() {
    if (postToDelete !== null) {
        const index = posts.findIndex(p => p.id === postToDelete);
        if (index !== -1) {
            posts.splice(index, 1);
            delete comments[postToDelete];
            renderFeed();
        }
        closeDeleteModal();
    }
}

function toggleComments(postId) {
    const form = document.getElementById(`comment-form-${postId}`);
    const input = document.getElementById(`comment-input-${postId}`);

    if (form.classList.contains('active')) {
        form.classList.remove('active');
    } else {
        form.classList.add('active');
        input.focus();
    }
}

function addComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const text = input.value.trim();

    if (!text) {
        alert('Por favor, escreva um comentário!');
        return;
    }

    if (!comments[postId]) {
        comments[postId] = [];
    }

    const comment = {
        id: Date.now(),
        text: text,
        author: 'Usuário',
        timestamp: new Date()
    };

    comments[postId].push(comment);
    input.value = '';
    renderFeed();
}

function renderFeed() {
    const feedEl = document.getElementById('feed');

    if (posts.length === 0) {
        feedEl.innerHTML = `
                    <div class="empty-state">
                        <p>Nenhum post ainda. Seja o primeiro a publicar!</p>
                    </div>
                `;
        return;
    }

    feedEl.innerHTML = posts.map(post => {
        const postComments = comments[post.id] || [];
        const commentCount = postComments.length;

        return `
                <div class="post">
                    <div class="post-header">
                        <div class="avatar">${post.author.charAt(0)}</div>
                        <div class="post-info">
                            <div class="post-author">${post.author}</div>
                            <div class="post-time">${formatTime(post.timestamp)}</div>
                        </div>
                    </div>
                    <div class="post-content">${post.content}</div>
                    <div class="post-actions">
                        <button class="action-btn" onclick="likePost(${post.id})">
                            ❤️ ${post.likes > 0 ? post.likes : 'Curtir'}
                        </button>
                        <button class="action-btn" onclick="toggleComments(${post.id})">
                            💬 ${commentCount > 0 ? commentCount : 'Comentar'}
                        </button>
                        <button class="action-btn" onclick="deletePost(${post.id})">🗑️ Excluir</button>
                    </div>
                    
                    ${postComments.length > 0 ? `
                        <div class="comments-section">
                            ${postComments.map(comment => `
                                <div class="comment">
                                    <div class="comment-avatar">${comment.author.charAt(0)}</div>
                                    <div class="comment-content">
                                        <div class="comment-author">${comment.author}</div>
                                        <div class="comment-text">${comment.text}</div>
                                        <div class="comment-time">${formatTime(comment.timestamp)}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    <div class="comment-form" id="comment-form-${post.id}">
                        <input type="text" 
                               class="comment-input" 
                               id="comment-input-${post.id}"
                               placeholder="Escreva um comentário..."
                               onkeypress="if(event.key === 'Enter') addComment(${post.id})">
                        <button class="btn-comment" onclick="addComment(${post.id})">Enviar</button>
                    </div>
                </div>
            `}).join('');
}

// Permitir publicar com Enter (Ctrl+Enter ou Cmd+Enter)
document.getElementById('postContent').addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        publishPost();
    }
});

// Fechar modal ao clicar fora dele
document.getElementById('deleteModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeDeleteModal();
    }
});

// Fechar modal com tecla ESC
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeDeleteModal();
    }
});