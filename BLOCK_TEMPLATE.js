/**
 * PLANTILLA PARA NUEVOS BLOQUES
 * 
 * Copia esta estructura para crear nuevos bloques rápidamente.
 * Reemplaza 'BLOCK_NAME' con el nombre de tu bloque.
 */

// ============================================
// 1. block.json
// ============================================
/*
{
  "$schema": "https://schemas.wp.org/trunk/block.json",
  "apiVersion": 3,
  "name": "oblivion/BLOCK_NAME",
  "version": "1.0.0",
  "title": "Block Title",
  "category": "oblivion-blocks",
  "icon": "admin-generic",
  "description": "Block description",
  "keywords": ["keyword1", "keyword2"],
  "textdomain": "oblivion-blocks",
  "attributes": {
    "exampleAttribute": {
      "type": "string",
      "default": "Default value"
    }
  },
  "supports": {
    "html": false,
    "align": ["wide", "full"]
  }
}
*/

// ============================================
// 2. index.js
// ============================================
/*
import { registerBlockType } from '@wordpress/blocks';
import Edit from './Edit';
import save from './save';
import metadata from './block.json';

registerBlockType(metadata.name, {
    edit: Edit,
    save,
});
*/

// ============================================
// 3. Edit.jsx
// ============================================
/*
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Edit = ({ attributes, setAttributes }) => {
    const { exampleAttribute } = attributes;
    const blockProps = useBlockProps({
        className: 'oblivion-BLOCK_NAME',
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Settings', 'oblivion-blocks')}>
                    <TextControl
                        label={__('Example Attribute', 'oblivion-blocks')}
                        value={exampleAttribute}
                        onChange={(value) => setAttributes({ exampleAttribute: value })}
                    />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                {exampleAttribute}
            </div>
        </>
    );
};

export default Edit;
*/

// ============================================
// 4. save.jsx
// ============================================
/*
import { useBlockProps } from '@wordpress/block-editor';

const save = ({ attributes }) => {
    const { exampleAttribute } = attributes;
    const blockProps = useBlockProps.save({
        className: 'oblivion-BLOCK_NAME',
    });

    return (
        <div {...blockProps}>
            {exampleAttribute}
        </div>
    );
};

export default save;
*/

// ============================================
// 5. style.scss
// ============================================
/*
.oblivion-BLOCK_NAME {
    padding: 20px;
    
    // Tus estilos aquí
}
*/

// ============================================
// COMPONENTES ÚTILES DE WORDPRESS
// ============================================

/*
// Componentes de @wordpress/components que puedes usar:
- TextControl: Campo de texto
- TextareaControl: Área de texto
- SelectControl: Select/dropdown
- ToggleControl: Switch on/off
- RangeControl: Control deslizante
- ColorPicker: Selector de color
- ColorPalette: Paleta de colores
- RadioControl: Radio buttons
- CheckboxControl: Checkboxes
- DateTimePicker: Selector de fecha/hora
- Button: Botón
- IconButton: Botón con icono

// Componentes de @wordpress/block-editor:
- RichText: Editor de texto enriquecido
- MediaUpload: Subida de imágenes/archivos
- URLInput: Campo para URLs
- AlignmentToolbar: Alineación de texto
- BlockControls: Controles en la barra superior
- InspectorControls: Panel lateral de configuración
- InnerBlocks: Bloques anidados
*/
