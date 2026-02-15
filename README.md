# Oblivion Blocks

Plugin de WordPress para crear bloques de Gutenberg personalizados con React.

## 📦 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Compilar los bloques

Para desarrollo (con watch mode):
```bash
npm start
```

Para producción:
```bash
npm run build
```

### 3. Instalar el plugin en WordPress

1. Copia la carpeta `oblivion-blocks` a `wp-content/plugins/`
2. Activa el plugin desde el panel de WordPress

## 🎯 Bloques Incluidos

### Alert Block
Muestra mensajes de alerta con diferentes estilos (info, success, warning, error).

**Atributos:**
- `message`: Texto del mensaje
- `type`: Tipo de alerta (info, success, warning, error)

### Call to Action Block
Bloque de llamada a la acción con título, descripción y botón.

**Atributos:**
- `title`: Título principal
- `description`: Texto descriptivo
- `buttonText`: Texto del botón
- `buttonUrl`: URL del enlace
- `backgroundColor`: Color de fondo personalizable

## 📁 Estructura del Proyecto

```
oblivion-blocks/
├── build/                      # Archivos compilados (generados automáticamente)
├── src/
│   ├── blocks/                 # Carpeta de bloques
│   │   ├── alert/             # Bloque Alert
│   │   │   ├── block.json     # Configuración del bloque
│   │   │   ├── index.js       # Registro del bloque
│   │   │   ├── Edit.jsx       # Componente de edición
│   │   │   ├── save.jsx       # Función de guardado
│   │   │   └── style.scss     # Estilos del bloque
│   │   └── call-to-action/    # Bloque Call to Action
│   │       ├── block.json
│   │       ├── index.js
│   │       ├── Edit.jsx
│   │       ├── save.jsx
│   │       └── style.scss
│   ├── index.js               # Punto de entrada principal
│   ├── editor.scss            # Estilos del editor
│   └── style.scss             # Estilos frontend
├── oblivion-blocks.php        # Archivo principal del plugin
├── package.json
└── README.md
```

## ➕ Añadir Nuevos Bloques

Para añadir un nuevo bloque, sigue esta estructura:

### 1. Crear la carpeta del bloque

```bash
mkdir src/blocks/tu-nuevo-bloque
```

### 2. Crear los archivos necesarios

Crea los siguientes archivos en la carpeta del bloque:

**block.json** - Configuración del bloque
```json
{
  "$schema": "https://schemas.wp.org/trunk/block.json",
  "apiVersion": 3,
  "name": "oblivion/tu-nuevo-bloque",
  "title": "Tu Nuevo Bloque",
  "category": "oblivion-blocks",
  "icon": "smiley",
  "attributes": {
    // Define tus atributos aquí
  }
}
```

**index.js** - Registro del bloque
```javascript
import { registerBlockType } from '@wordpress/blocks';
import Edit from './Edit';
import save from './save';
import metadata from './block.json';

registerBlockType(metadata.name, {
    edit: Edit,
    save,
});
```

**Edit.jsx** - Componente de edición
```javascript
import { useBlockProps } from '@wordpress/block-editor';

const Edit = ({ attributes, setAttributes }) => {
    const blockProps = useBlockProps();
    
    return (
        <div {...blockProps}>
            {/* Tu componente de edición */}
        </div>
    );
};

export default Edit;
```

**save.jsx** - Función de guardado
```javascript
import { useBlockProps } from '@wordpress/block-editor';

const save = ({ attributes }) => {
    const blockProps = useBlockProps.save();
    
    return (
        <div {...blockProps}>
            {/* Estructura HTML guardada */}
        </div>
    );
};

export default save;
```

**style.scss** - Estilos
```scss
.wp-block-oblivion-tu-nuevo-bloque {
    // Tus estilos aquí
}
```

### 3. Registrar el bloque

Añade la importación en `src/index.js`:

```javascript
import './blocks/tu-nuevo-bloque';
```

Añade los estilos en `src/style.scss`:

```scss
@import './blocks/tu-nuevo-bloque/style.scss';
```

### 4. Recompilar

```bash
npm run build
```

## 🛠️ Scripts Disponibles

- `npm start` - Modo desarrollo con watch
- `npm run build` - Compilar para producción
- `npm run format` - Formatear código
- `npm run lint:js` - Linter JavaScript
- `npm run lint:css` - Linter CSS/SCSS

## 📚 Recursos

- [Gutenberg Block API](https://developer.wordpress.org/block-editor/)
- [WordPress Scripts Package](https://www.npmjs.com/package/@wordpress/scripts)
- [Block Editor Handbook](https://developer.wordpress.org/block-editor/reference-guides/)

## 📝 Notas

- Los bloques usan React y JSX
- La compilación genera archivos en `build/`
- Los estilos en `style.scss` se aplican tanto en editor como en frontend
- Los estilos en `editor.scss` solo se aplican en el editor

## 🔄 Desarrollo

1. Ejecuta `npm start` para compilar en modo desarrollo
2. Edita los archivos en `src/`
3. Los cambios se recompilarán automáticamente
4. Recarga el editor de WordPress para ver los cambios
