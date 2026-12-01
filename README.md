# Lista de la Compra — React

Aplicación de prueba ASIGNACION #3 - Lista de Compra (React) de Programación Web

## Tecnologías:

- React 19
- JavaScript (JSX)
- Vite
- CSS (Estilo personal)
- localStorage del navegador

## Requisitos:

- Node.js compatible con la versión de Vite instalada
- npm.

## Instalación y ejecución:

1. Descomprime el archivo ZIP.
2. Abrir una terminal dentro de la carpeta `ASIGNACION 3 - LISTA DE COMPRA - REACT`
3. Instalar las dependencias:

```bash
   npm install
```

4. Iniciar el servidor de desarrollo:

```bash
   npm run dev
```

5. Abrir en el navegador la dirección local que aparece en la terminal (normalmente `http://localhost:5173`).

Para generar una versión de producción:

```bash
npm run build
```

## Estructura del proyecto:

```
ASIGNACION 3 - LISTA DE COMPRA - REACT/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── components/
        ├── ProductItem.jsx
        └── PurchaseHistory.jsx
```

## Componentes principales:

- App.jsx: administra el estado, el formulario, el orden, el contador, el almacenamiento y acciones principales.
- ProductItem.jsx: representa un producto. Recibe el producto y las funciones para marcarlo o eliminarlo mediante `props`.
- PurchaseHistory.jsx: muestra las compras registradas. Recibe el historial mediante `props`.

## Funcionalidades:

- Agregar productos con el botón o con Enter.
- Validar que el nombre no esté vacío y limpiar el formulario.
- Elegir una cantidad con los botones + y −.
- Marcar y desmarcar productos como comprados.
- Marcar o desmarcar todos los productos.
- Eliminar productos.
- Ordenar A-Z y Z-A alternando el botón.
- Mostrar el total, los comprados y los pendientes.
- Guardar la lista y el historial en `localStorage`.
- Registrar una compra con los productos marcados y conservar los pendientes.

## Almacenamiento:

La aplicación guarda la lista en `localStorage` con la clave `listaCompraReact` y el historial con `historialCompraReact`. Los datos permanecen en el navegador utilizado. Si se borran los datos del navegador, también se elimina esta información.
