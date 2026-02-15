/**
 * Save Function - Call to Action Block
 */
import { useBlockProps } from '@wordpress/block-editor';
import { BlockSaveProps } from '@wordpress/blocks';

interface CallToActionAttributes {
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
    backgroundColor: string;
}

const Save: React.FC<BlockSaveProps<CallToActionAttributes>> = ({ attributes }) => {
    const { title, description, buttonText, buttonUrl, backgroundColor } = attributes;

    const blockProps = useBlockProps.save({
        className: 'oblivion-cta',
        style: {
            backgroundColor: backgroundColor,
        },
    });

    return (
        <div {...blockProps}>
            <div className="oblivion-cta__content">
                <h2 className="oblivion-cta__title">{title}</h2>
                <p className="oblivion-cta__description">{description}</p>
                <a href={buttonUrl} className="oblivion-cta__button">
                    {buttonText}
                </a>
            </div>
        </div>
    );
};

export default Save;
