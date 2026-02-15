/**
 * Edit Component - Call to Action Block
 */
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { BlockEditProps } from '@wordpress/blocks';
import { ColorPicker, PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

interface CallToActionAttributes {
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
    backgroundColor: string;
}

const Edit: React.FC<BlockEditProps<CallToActionAttributes>> = ({ attributes, setAttributes }) => {
    const { title, description, buttonText, buttonUrl, backgroundColor } = attributes;

    const blockProps = useBlockProps({
        className: 'oblivion-cta',
        style: {
            backgroundColor: backgroundColor,
        },
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Content Settings', 'oblivion-blocks')}>
                    <TextControl
                        label={__('Title', 'oblivion-blocks')}
                        value={title}
                        onChange={(newTitle) => setAttributes({ title: newTitle })}
                    />
                    <TextControl
                        label={__('Description', 'oblivion-blocks')}
                        value={description}
                        onChange={(newDescription) => setAttributes({ description: newDescription })}
                    />
                    <TextControl
                        label={__('Button Text', 'oblivion-blocks')}
                        value={buttonText}
                        onChange={(newButtonText) => setAttributes({ buttonText: newButtonText })}
                    />
                    <TextControl
                        label={__('Button URL', 'oblivion-blocks')}
                        value={buttonUrl}
                        onChange={(newButtonUrl) => setAttributes({ buttonUrl: newButtonUrl })}
                        type="url"
                    />
                </PanelBody>
                <PanelBody title={__('Style Settings', 'oblivion-blocks')} initialOpen={false}>
                    <p>{__('Background Color', 'oblivion-blocks')}</p>
                    <ColorPicker
                        color={backgroundColor}
                        onChange={(color) => setAttributes({ backgroundColor: color })}
                    />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                <div className="oblivion-cta__content">
                    <h2 className="oblivion-cta__title">{title}</h2>
                    <p className="oblivion-cta__description">{description}</p>
                    <a
                        href={buttonUrl}
                        className="oblivion-cta__button"
                        onClick={(e) => e.preventDefault()}
                    >
                        {buttonText}
                    </a>
                </div>
            </div>
        </>
    );
};

export default Edit;
