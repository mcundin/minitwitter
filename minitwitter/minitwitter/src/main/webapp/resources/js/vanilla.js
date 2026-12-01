// ══════════════════════════════════════════════
//  Estado de la aplicación
// ══════════════════════════════════════════════
let posts = [];
let users = {};

const container  = document.getElementById('posts-container');
const btnCreate  = document.getElementById('btn-create');
const inputTitle = document.getElementById('new-title');
const inputBody  = document.getElementById('new-body');
const postCount  = document.getElementById('post-count');

// ══════════════════════════════════════════════
//  Utilidades — ya implementadas
// ══════════════════════════════════════════════
function truncate(text, max = 100) {
    return text.length > max ? text.slice(0, max) + '…' : text;
}

function showToast(message) {
    //Muestra un mensaje temporal en pantalla. No es una notificación real, solo un div que se borra a los 2.5s.
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

function showSpinner() {
    container.innerHTML = '<div class="spinner">Cargando posts…</div>';
}

function showError(msg) {
    container.innerHTML = `<div class="error-msg">⚠ ${msg}</div>`;
}

function showEmpty() {
    container.innerHTML = '<div class="empty-msg">No hay posts para mostrar.</div>';
}

function updateCount() {
    postCount.textContent = `${posts.length} posts`;
}

// ══════════════════════════════════════════════
//  DADO: Construir la tarjeta DOM de un post
// ══════════════════════════════════════════════
function renderPost(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.dataset.id = post.id;

    const userName = users[post.userId] || `Usuario ${post.userId}`;

    card.innerHTML = `
        <div class="post-header">
            <span class="post-user">@${userName}</span>
            <div class="post-actions">
                <button class="btn btn-sm btn-edit"   data-action="edit">Editar</button>
                <button class="btn btn-sm btn-delete" data-action="delete">Eliminar</button>
            </div>
        </div>
        <div class="post-title">${post.title}</div>
        <div class="post-body">${truncate(post.body)}</div>
    `;

    card.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        if (action === 'edit')   handleEdit(card, post);
        if (action === 'delete') handleDelete(card, post);
        if (action === 'save')   handleSave(card, post);
        if (action === 'cancel') handleCancelEdit(card, post);
    });

    return card;
}

// ══════════════════════════════════════════════
//  TODO 1 — Listar todos los posts
// ══════════════════════════════════════════════
function renderAllPosts() {
    // TODO: Vaciar el contenedor antes de volver a pintarlo.
    //       En Vue esto ocurriría solo al cambiar el array; aquí hay que hacerlo a mano.
    container.innerHTML = '';

    // TODO: Si no hay posts, llamar showEmpty() y salir.
    if(posts.length === 0){
        showEmpty();
        return;
    }

    // TODO: Recorrer el array `posts`, llamar renderPost(post) por cada elemento
    //       y añadir la tarjeta devuelta al contenedor.
    posts.forEach(post => {
        const tarjeta = renderPost(post);
        container.appendChild(tarjeta);
    });

    // TODO: Actualizar el contador llamando a updateCount().
    updateCount();
}

// ══════════════════════════════════════════════
//  DADO: Crear un post nuevo
// ══════════════════════════════════════════════
btnCreate.addEventListener('click', async () => {
    const title = inputTitle.value.trim();
    const body  = inputBody.value.trim();

    if (!title || !body) {
        showToast('Completa título y contenido');
        return;
    }

    btnCreate.disabled = true;
    btnCreate.textContent = 'Publicando…';

    try {
        const newPost = await createPost({ title, body, userId: 1 });
        posts.unshift(newPost);

        // JS no es reactivo: hay que insertar la tarjeta manualmente en el DOM.
        const card = renderPost(newPost);
        container.insertBefore(card, container.firstChild);

        inputTitle.value = '';
        inputBody.value  = '';
        updateCount();
        showToast('Post publicado');
    } catch (err) {
        showToast('Error al publicar: ' + err.message);
    } finally {
        btnCreate.disabled = false;
        btnCreate.textContent = 'Publicar';
    }
});

// ══════════════════════════════════════════════
//  DADO: Mostrar el formulario de edición inline
// ══════════════════════════════════════════════
function handleEdit(card, post) {
    const titleEl   = card.querySelector('.post-title');
    const bodyEl    = card.querySelector('.post-body');
    const actionsEl = card.querySelector('.post-actions');

    // Guardamos los valores originales por si el usuario cancela.
    card.dataset.origTitle = post.title;
    card.dataset.origBody  = post.body;

    titleEl.outerHTML = `<input class="edit-input" data-field="title" value="${post.title}">`;
    bodyEl.outerHTML  = `<textarea class="edit-input" data-field="body">${post.body}</textarea>`;
    actionsEl.innerHTML = `
        <button class="btn btn-sm btn-save"   data-action="save">Guardar</button>
        <button class="btn btn-sm btn-cancel" data-action="cancel">Cancelar</button>
    `;
}

// ══════════════════════════════════════════════
//  TODO 2 — Guardar los cambios del post editado
// ══════════════════════════════════════════════
async function handleSave(card, post) {
    try{
    // TODO: Leer el nuevo título y cuerpo desde los <input> / <textarea>
    //       que tienen los atributos data-field="title" y data-field="body".
    const nuevoTitulo = card.querySelector('[data-field="title"]').value;
    const nuevoCuerpo = card.querySelector('[data-field="body"]').value;
    // TODO: Llamar a updatePost(post.id, { id, title, body, userId }) de api.js.
    await updatePost(post.id, {id: post.id, title: nuevoTitulo, body: nuevoCuerpo, userId: post.userId});
    // TODO: Actualizar post.title y post.body con los nuevos valores.
    // CLAVE: aunque el objeto post ya tiene los datos nuevos, la tarjeta en
    // pantalla NO cambia sola. JS no es reactivo: hay que actualizar el DOM
    // manualmente.
    post.title = nuevoTitulo;
    post.body = nuevoCuerpo;
    // TODO: Llamar a renderPost(post) para obtener la tarjeta actualizada
    //       y reemplazar la antigua con card.replaceWith(nuevaTarjeta).
    const nuevaTarjeta = renderPost(post);
    card.replaceWith(nuevaTarjeta);
    // TODO: Mostrar confirmación con showToast().
    showToast("Post actualizado");
    }
    catch(err){
        showToast("Error al guardar");
    }
}

// ══════════════════════════════════════════════
//  TODO 3 — Cancelar la edición y restaurar la tarjeta
// ══════════════════════════════════════════════
function handleCancelEdit(card, post) {
    // TODO: Recuperar los valores originales guardados en
    //       card.dataset.origTitle y card.dataset.origBody.
    const tituloOriginal = card.dataset.origTitle;
    const cuerpoOriginal = card.dataset.origBody;
    // TODO: Restaurar post.title y post.body con esos valores.
    post.title = tituloOriginal;
    post.body = cuerpoOriginal;

    // TODO: Llamar a renderPost(post) y reemplazar la tarjeta actual,
    //       igual que en handleSave.
    const tarjeta = renderPost(post);
    card.replaceWith(tarjeta);
}

// ══════════════════════════════════════════════
//  DADO: Eliminar un post
// ══════════════════════════════════════════════
async function handleDelete(card, post) {
    if (!confirm(`¿Eliminar "${truncate(post.title, 40)}"?`)) return;

    try {
        await deletePost(post.id);
        posts = posts.filter(p => p.id !== post.id);

        // JS no es reactivo: hay que eliminar la tarjeta del DOM manualmente.
        card.remove();
        if (posts.length === 0) showEmpty();
        updateCount();
        showToast('Post eliminado');
    } catch (err) {
        showToast('Error al eliminar: ' + err.message);
    }
}

// ══════════════════════════════════════════════
//  Inicialización
// ══════════════════════════════════════════════
async function init() {
    showSpinner();
    try {
        const [postsData, usersData] = await Promise.all([getPosts(20), getUsers()]);
        usersData.forEach(u => { users[u.id] = u.username; });
        posts = postsData;
        renderAllPosts();
    } catch (err) {
        showError('No se pudieron cargar los posts. Comprueba tu conexión.');
        console.error(err);
    }
}

init();
