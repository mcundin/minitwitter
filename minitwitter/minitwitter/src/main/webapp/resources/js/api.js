const BASE = 'api';

// Nota: las funciones de abajo repiten la misma lógica de fetch + comprobación
// de error + parseo JSON. Se podría extraer a una función auxiliar que reciba
// la ruta y las opciones y devuelva la respuesta ya parseada, evitando la
// duplicación. ¿Se te ocurre cómo implementarla?

// -- FUNCIÓN AUXILIAR ────────────────────────────────────────
async function request(ruta, opciones = {}){
    const response = await fetch(`${BASE}${ruta}`, opciones);
    if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    return response.json();
}

// ── DADO ────────────────────────────────────────
async function getPosts(limit = 20) {
    return request(`/posts?limit=${limit}`);
}

async function createPost(data) {
    return request(`/posts`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
}


// ── TODO ────────────────────────────────────────

async function getUsers() {
    // TODO: GET a /users, comprobar respuesta y devolver el JSON parseado.
    return request(`/users`);
}

async function updatePost(id, data) {
    // TODO: PUT a /posts/:id con Content-Type JSON y el body serializado,
    //       comprobar respuesta y devolver el JSON parseado.
    return request(`/posts/${id}`, {method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
}

async function deletePost(id) {
    // TODO: DELETE a /posts/:id, comprobar respuesta y devolver true.
    const respuesta = await request(`/posts/${id}`, {method: 'DELETE'});
    if (respuesta === true) {
        return true;
    }
}

async function getComments(postId) {
    // TODO: GET a /posts/:postId/comments, comprobar respuesta y devolver el JSON parseado.
    return request(`/posts/${postId}/comments`);
}
