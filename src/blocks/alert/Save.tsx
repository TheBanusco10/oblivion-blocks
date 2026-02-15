/**
 * Save Function - Alert Block
 */
import { useBlockProps } from '@wordpress/block-editor';
import type { BlockSaveProps } from '@wordpress/blocks';

interface AlertAttributes {
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
}

const Save: React.FC<BlockSaveProps<AlertAttributes>> = ({ attributes }) => {
    const { message, type } = attributes;

    const blockProps = useBlockProps.save({
        className: `oblivion-alert oblivion-alert--${type}`,
    });

    return (
        <div {...blockProps}>
            <span className="oblivion-alert__icon">
                {type === 'info' && 'ℹ️'}
                {type === 'success' && '✓'}
                {type === 'warning' && '⚠️'}
                {type === 'error' && '✕'}
            </span>
            <span className="oblivion-alert__message">{message}</span>
        </div>
    );
};

export default Save;