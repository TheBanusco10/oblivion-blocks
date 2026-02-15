# 🔧 Solución de Problemas Comunes

## ❌ Error: "El bloque no aparece en el editor"

### Posibles causas y soluciones:

1. **El plugin no está activado**
   ```bash
   # Verifica en WordPress > Plugins que "Oblivion Blocks" esté activado
   ```

2. **No se compiló correctamente**
   ```bash
   npm run build
   # Verifica que se haya creado la carpeta build/
   ```

3. **Error en el registro del bloque**
   ```bash
   # Revisa la consola del navegador (F12) para errores JavaScript
   # Revisa los logs de PHP en WordPress
   ```

4. **Falta el archivo block.json**
   ```bash
   # Cada bloque debe tener su block.json
   ls src/blocks/tu-bloque/block.json
   ```

## ❌ Error: "Invalid block recovered"

Este error ocurre cuando cambia la estructura del bloque guardado.

**Soluciones:**

1. **Limpiar y reconstruir**
   ```bash
   rm -rf node_modules build
   npm install
   npm run build
   ```

2. **Verificar coherencia entre Edit y save**
   ```jsx
   // Ambos deben generar HTML similar
   // Edit.jsx
   <div className="mi-clase">{content}</div>
   
   // save.jsx
   <div className="mi-clase">{content}</div>
   ```

3. **Implementar deprecated si cambiaste atributos**
   ```jsx
   const deprecated = [{
       attributes: { /* estructura antigua */ },
       save: ({ attributes }) => { /* render antiguo */ }
   }];
   ```

## ❌ Error: "npm start no funciona"

1. **Verificar versión de Node.js**
   ```bash
   node --version  # Debe ser >= 14.0.0
   ```

2. **Limpiar caché de npm**
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Verificar puertos ocupados**
   ```bash
   # Si el puerto 8080 está ocupado
   # Mata el proceso o cambia el puerto en package.json
   ```

## ❌ Error: "Los estilos no se aplican"

1. **Verificar importación en style.scss**
   ```scss
   // src/style.scss debe incluir:
   @import './blocks/tu-bloque/style.scss';
   ```

2. **Limpiar caché del navegador**
   ```
   Ctrl + Shift + R (Windows/Linux)
   Cmd + Shift + R (Mac)
   ```

3. **Verificar enqueue de estilos**
   ```php
   // En oblivion-blocks.php debe haber:
   wp_enqueue_style('oblivion-blocks-style', ...);
   ```

## ❌ Error: "Cannot read properties of undefined"

Este error JavaScript indica que intentas acceder a un atributo no definido.

**Solución:**

```jsx
// Mal ❌
const { title } = attributes;
return <h2>{title.toUpperCase()}</h2>;

// Bien ✅
const { title = '' } = attributes;
return <h2>{title ? title.toUpperCase() : 'Sin título'}</h2>;

// Mejor ✅
const { title = '' } = attributes;
if (!title) return null;
return <h2>{title.toUpperCase()}</h2>;
```

## ❌ Error: "useBlockProps is not a function"

**Causa:** Versión incorrecta de @wordpress/block-editor

**Solución:**
```bash
npm install @wordpress/block-editor@latest
npm run build
```

## ❌ Bloque se rompe al guardar

1. **Verificar que save.jsx retorne JSX válido**
   ```jsx
   // Mal ❌
   const save = ({ attributes }) => {
       return attributes.title;  // Retorna string
   };
   
   // Bien ✅
   const save = ({ attributes }) => {
       return <div>{attributes.title}</div>;
   };
   ```

2. **Usar useBlockProps.save() correctamente**
   ```jsx
   const blockProps = useBlockProps.save();
   return <div {...blockProps}>Content</div>;
   ```

## ❌ Cambios no se reflejan en el editor

1. **Hard refresh del navegador**
   - Chrome/Firefox: Ctrl + Shift + R
   - Safari: Cmd + Option + R

2. **Verificar que npm start esté corriendo**
   ```bash
   npm start
   # Debe mostrar: "webpack compiled successfully"
   ```

3. **Limpiar build**
   ```bash
   rm -rf build/
   npm run build
   ```

## ⚠️ Warnings comunes (no críticos)

### "Component is missing display name"
```jsx
// Añade displayName al componente
const Edit = ({ attributes, setAttributes }) => { /* ... */ };
Edit.displayName = 'EditComponent';
export default Edit;
```

### "Received `true` for a non-boolean attribute"
```jsx
// Mal ❌
<div custom-attribute={true}>

// Bien ✅
<div data-custom-attribute="true">
```

## 🐛 Debugging Tips

### 1. Console.log estratégico
```jsx
const Edit = ({ attributes, setAttributes }) => {
    console.log('Attributes:', attributes);
    console.log('Props:', { attributes, setAttributes });
    
    useEffect(() => {
        console.log('Component mounted');
        return () => console.log('Component unmounted');
    }, []);
    
    return <div>...</div>;
};
```

### 2. Usar React DevTools
- Instala React DevTools en tu navegador
- Inspecciona el árbol de componentes
- Verifica props y state en tiempo real

### 3. WordPress Debug Mode
```php
// En wp-config.php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
define('SCRIPT_DEBUG', true);

// Los errores se guardan en wp-content/debug.log
```

### 4. Verificar registro del bloque
```jsx
// Añade al final de index.js del bloque
console.log('Block registered:', metadata.name);
```

## 🔍 Herramientas de Diagnóstico

### Verificar que el bloque está registrado
```javascript
// En la consola del navegador:
wp.blocks.getBlockTypes().filter(block => block.name.includes('oblivion'))
```

### Ver atributos del bloque seleccionado
```javascript
// En la consola del navegador:
wp.data.select('core/block-editor').getSelectedBlock()
```

### Ver todos los bloques en la página
```javascript
// En la consola del navegador:
wp.data.select('core/block-editor').getBlocks()
```

## 📞 ¿Aún tienes problemas?

1. **Revisa los logs**
   - Consola del navegador (F12)
   - wp-content/debug.log
   - Terminal donde corre npm start

2. **Verifica versiones**
   ```bash
   node --version
   npm --version
   npm list @wordpress/scripts
   ```

3. **Prueba con un bloque limpio**
   - Crea un bloque nuevo simple
   - Si funciona, el problema está en tu bloque específico

4. **Reinstala todo**
   ```bash
   rm -rf node_modules package-lock.json build/
   npm install
   npm run build
   ```

## 📚 Recursos Adicionales

- [WordPress Block Editor Handbook](https://developer.wordpress.org/block-editor/)
- [Gutenberg GitHub Issues](https://github.com/WordPress/gutenberg/issues)
- [WordPress StackExchange](https://wordpress.stackexchange.com/)
- [React DevTools](https://react.dev/learn/react-developer-tools)
