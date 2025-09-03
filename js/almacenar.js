document.addEventListener('DOMContentLoaded', () => {
    // obteniendo elementos
    const input = document.getElementById('item');
    const btnAgregar = document.getElementById('agregar');
    const btnLimpiar = document.getElementById('limpiar');
    const lista = document.getElementById('contenedor');



    // 1 - cargando datos de Local Storage --> String --> JSON PARSE = JSON
    let items
    try {
        items = JSON.parse(localStorage.getItem('listado')) || [];
    } catch {
        items = [];
    }


    // renderizar lista
    function render() {
        lista.innerHTML = ""

        if (!items.length) {
            const li = document.createElement('li')
            li.textContent = "No hay elementos en la lista"
            lista.appendChild(li)
            return
        }
    

    items.forEach((texto, idx) => {

        const li = document.createElement('li')
        li.className = "list-group-item "
        li.innerHTML = `
    <span>${texto}</span>
    <button  data-idx="${idx}" class="btn-eliminar" title="Eliminar">x</button>
    `
        lista.appendChild(li)
    })
}


    // agregar ítem + persistir en localSotrage con JSON.stringify

    function addItem() {
        const value = input.value.trim()

        if (!value) { input.focus(); return; }


        items.push(value)
        localStorage.setItem('listado', JSON.stringify(items))
        input.value = ""
        input.focus()
        render()
    }

    // quitar item individual + persistir 

    lista.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-idx]')

        if (!btn) return

        const idx = Number(btn.dataset.idx)
        items.splice(idx, 1)
        localStorage.setItem('listado', JSON.stringify(items))
        render()
    })


    // Limpiar todo: borrar del almacenamiento y refrescar

    btnLimpiar.addEventListener('click', () => {

        localStorage.removeItem('listado')
        items = []
        render()
        input.focus()
    })


    // atajo --> cargar con enter
    btnAgregar.addEventListener('click', addItem)
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addItem()
        }
    })

    // Carga inicial de las listas
    render()

})