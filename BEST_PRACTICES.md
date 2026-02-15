# Guía de Mejores Prácticas

## 🎨 Estructura de Componentes

### Edit.jsx - Componente de Edición
Este componente se renderiza en el editor de WordPress:

```jsx
const Edit = ({ attributes, setAttributes, clientId }) => {
    const { atributo1, atributo2 } = attributes;
    const blockProps = useBlockProps();
    
    return (
        <>
            <InspectorControls>
                {/* Controles del panel lateral */}
            </InspectorControls>
            
            <BlockControls>
                {/* Controles de la barra superior */}
            </BlockControls>
            
            <div {...blockProps}>
                {/* Contenido del bloque */}
            </div>
        </>
    );
};
```

### save.jsx - Función de Guardado
Este componente genera el HTML que se guarda en la base de datos:

```jsx
const save = ({ attributes }) => {
    const { atributo1, atributo2 } = attributes;
    const blockProps = useBlockProps.save();
    
    return (
        <div {...blockProps}>
            {/* Estructura HTML final */}
        </div>
    );
};
```

## 📋 Atributos Comunes

### Tipos de Atributos

```json
{
  "attributes": {
    "texto": {
      "type": "string",
      "default": "Valor por defecto"
    },
    "numero": {
      "type": "number",
      "default": 0
    },
    "booleano": {
      "type": "boolean",
      "default": false
    },
    "array": {
      "type": "array",
      "default": []
    },
    "objeto": {
      "type": "object",
      "default": {}
    },
    "html": {
      "type": "string",
      "source": "html",
      "selector": "p"
    }
  }
}
```

## 🎯 Patrones Comunes

### 1. RichText (Texto Enriquecido)

```jsx
import { RichText } from '@wordpress/block-editor';

// En Edit.jsx
<RichText
    tagName="h2"
    value={title}
    onChange={(value) => setAttributes({ title: value })}
    placeholder="Escribe el título..."
/>

// En save.jsx
<RichText.Content tagName="h2" value={title} />
```

### 2. MediaUpload (Subir Imágenes)

```jsx
import { MediaUpload } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';

<MediaUpload
    onSelect={(media) => setAttributes({ imageUrl: media.url, imageId: media.id })}
    type="image"
    value={imageId}
    render={({ open }) => (
        <Button onClick={open}>
            {imageUrl ? 'Cambiar imagen' : 'Seleccionar imagen'}
        </Button>
    )}
/>
```

### 3. Color Picker

```jsx
import { ColorPalette } from '@wordpress/block-editor';

<ColorPalette
    value={backgroundColor}
    onChange={(color) => setAttributes({ backgroundColor: color })}
/>
```

### 4. InnerBlocks (Bloques Anidados)

```jsx
import { InnerBlocks } from '@wordpress/block-editor';

// En Edit.jsx
<InnerBlocks
    allowedBlocks={['core/paragraph', 'core/heading']}
    template={[
        ['core/heading', { level: 2 }],
        ['core/paragraph', { placeholder: 'Escribe algo...' }],
    ]}
/>

// En save.jsx
<InnerBlocks.Content />
```

## 🔧 Utilidades Útiles

### useSelect - Obtener datos del editor

```jsx
import { useSelect } from '@wordpress/data';

const { isSelected } = useSelect((select) => ({
    isSelected: select('core/block-editor').isBlockSelected(clientId),
}));
```

### useDispatch - Despachar acciones

```jsx
import { useDispatch } from '@wordpress/data';

const { createNotice } = useDispatch('core/notices');

createNotice('success', '¡Guardado!', {
    isDismissible: true,
    type: 'snackbar',
});
```

## 🎭 Dynamic Blocks

Para bloques que necesitan renderizado dinámico en PHP:

```jsx
// En block.json, añade:
{
  "render": "file:./render.php"
}

// Crea render.php:
<?php
$message = $attributes['message'] ?? 'Default';
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
    <?php echo esc_html($message); ?>
</div>
```

## 🚀 Optimización

### 1. Lazy Loading de Componentes

```jsx
import { lazy, Suspense } from '@wordpress/element';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Spinner />}>
    <HeavyComponent />
</Suspense>
```

### 2. Memoización

```jsx
import { useMemo, useCallback } from '@wordpress/element';

const ExpensiveComponent = ({ data }) => {
    const processedData = useMemo(() => {
        return data.map(item => /* proceso costoso */);
    }, [data]);
    
    const handleClick = useCallback(() => {
        // Manejar click
    }, []);
    
    return <div onClick={handleClick}>{processedData}</div>;
};
```

## 📱 Responsive Design

```scss
.mi-bloque {
    // Mobile first
    padding: 20px;
    
    // Tablet
    @media (min-width: 768px) {
        padding: 40px;
    }
    
    // Desktop
    @media (min-width: 1024px) {
        padding: 60px;
    }
}
```

## 🔒 Validación

```jsx
const Edit = ({ attributes, setAttributes }) => {
    const { email } = attributes;
    
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };
    
    return (
        <TextControl
            label="Email"
            value={email}
            onChange={(value) => setAttributes({ email: value })}
            className={!isValidEmail(email) ? 'has-error' : ''}
            help={!isValidEmail(email) ? 'Email inválido' : ''}
        />
    );
};
```

## 🐛 Debugging

```jsx
// Añade esto para debug en desarrollo
import { useEffect } from '@wordpress/element';

useEffect(() => {
    console.log('Attributes:', attributes);
    console.log('BlockProps:', blockProps);
}, [attributes]);
```

## 📦 Iconos Disponibles

WordPress incluye Dashicons por defecto. Algunos útiles:

- `admin-generic` - Icono genérico
- `editor-bold` - Negrita
- `editor-alignleft` - Alinear izquierda
- `format-image` - Imagen
- `admin-users` - Usuarios
- `admin-settings` - Configuración
- `star-filled` - Estrella
- `heart` - Corazón
- `megaphone` - Megáfono
- `lightbulb` - Bombilla

Lista completa: https://developer.wordpress.org/resource/dashicons/

## 🔄 Migración de Atributos

Si cambias la estructura de atributos, usa `deprecated`:

```jsx
const deprecated = [
    {
        attributes: {
            oldAttribute: { type: 'string' }
        },
        migrate(attributes) {
            return {
                newAttribute: attributes.oldAttribute
            };
        },
        save({ attributes }) {
            return <div>{attributes.oldAttribute}</div>;
        }
    }
];

registerBlockType('oblivion/mi-bloque', {
    edit: Edit,
    save,
    deprecated,
});
```

## ✅ Checklist para Nuevos Bloques

- [ ] block.json configurado correctamente
- [ ] Edit.jsx con InspectorControls
- [ ] save.jsx con estructura final
- [ ] style.scss con estilos responsive
- [ ] Importado en src/index.js
- [ ] Estilos importados en src/style.scss
- [ ] Probado en editor
- [ ] Probado en frontend
- [ ] Verificado en mobile
- [ ] Documentado en README si es necesario
