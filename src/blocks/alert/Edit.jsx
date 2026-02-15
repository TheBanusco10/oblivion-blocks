/**
 * Edit Component - Alert Block
 */
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const Edit = ({ attributes, setAttributes }) => {
    const { message, type } = attributes;
    const blockProps = useBlockProps({
        className: `oblivion-alert oblivion-alert--${type}`,
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Alert Settings', 'oblivion-blocks')}>
                    <SelectControl
                        label={__('Alert Type', 'oblivion-blocks')}
                        value={type}
                        options={[
                            { label: __('Info', 'oblivion-blocks'), value: 'info' },
                            { label: __('Success', 'oblivion-blocks'), value: 'success' },
                            { label: __('Warning', 'oblivion-blocks'), value: 'warning' },
                            { label: __('Error', 'oblivion-blocks'), value: 'error' },
                        ]}
                        onChange={(newType) => setAttributes({ type: newType })}
                    />
                    <TextControl
                        label={__('Message', 'oblivion-blocks')}
                        value={message}
                        onChange={(newMessage) => setAttributes({ message: newMessage })}
                    />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                <span className="oblivion-alert__icon">
                    {type === 'info' && 'ℹ️'}
                    {type === 'success' && '✓'}
                    {type === 'warning' && '⚠️'}
                    {type === 'error' && '✕'}
                </span>
                <span className="oblivion-alert__message">{message}</span>
            </div>
        </>
    );
};

export default Edit;
