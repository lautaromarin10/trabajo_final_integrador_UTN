# Cómo organizamos las carpetas

El código se organiza por dominio. Cada funcionalidad vive en su módulo con sus componentes, hooks, services y utils.

Lo que se comparte entre varios modulos va en `/globals` y las rutas de Next.js deben ir en `app/`

## `app/`

Páginas, layouts y providers de Next.js. No concentra lógica de dominio pero si puede importar desde `/globals` y la propia carpeta de dominio.

## `modules/`

Cada dominio tiene su carpeta donde se separa por responsabilidad:

- `components/`: formularios, cards y piezas propias de ese dominio.
- `hooks/`: hooks de ese dominio.
- `services/`: llamadas HTTP de ese dominio.
- `utils/`: helpers que solo usa ese dominio.

Si el módulo necesita otra carpeta propia, como `columns/` para las columnas de una tabla, puede vivir ahí. Lo que es de un solo dominio no se sube a `globals/`.

## `globals/`

Elementos compartidos a lo largo de toda la aplicación:

- `components/`: piezas que aparecen en distintas partes de la app, como el `Header`, los links, el `Logo` o el listado genérico.
- `components/ui/`: componentes visuales de shadcn/ui (`Button`, `Input`, `Select`, etc.). No deben contener lógica de negoció.
- `hooks/`, `services/`, `utils/`: código compartido, como `useListingState`, `apiFetch` o `getErrorMessage`.
- `types/`: tipos que usan varios módulos o el shell, como `Persona`, `Rol` o `ResponsePage`.
- `styles/`: estilos globales, incluido `globals.css`.

Las props y los tipos que usa un solo componente se dejan en el mismo archivo del componente.

`globals/` puede importar de un módulo cuando el shell lo necesita, por ejemplo el sidebar o el logout que dependen de la sesión.

## Imports

Usar los alias de `tsconfig`:

- `@modules/...` para código de un dominio, por ejemplo `@modules/person/components/CreatePersonForm`.
- `@globals/...` para código compartido, por ejemplo `@globals/components/ui/button`.
- `@/...` queda para lo que sigue en la raíz del frontend, como `app/`.
