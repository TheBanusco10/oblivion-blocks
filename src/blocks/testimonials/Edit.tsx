/**
 * Edit Component - Testimonials Block
 */
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import {
    PanelBody,
    TextControl,
    Button,
    TextareaControl,
    RangeControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import type { BlockEditProps } from '@wordpress/blocks';

// Define las interfaces
interface Testimonial {
    name: string;
    testimonial: string;
    rating: number;
}

interface TestimonialsAttributes {
    title: string;
    testimonials: Testimonial[];
}

const Edit: React.FC<BlockEditProps<TestimonialsAttributes>> = ({
    attributes,
    setAttributes
}) => {
    const { title, testimonials } = attributes;
    const blockProps = useBlockProps();

    const updateTestimonial = (index: number, field: keyof Testimonial, value: string | number) => {
        const newTestimonials = [...testimonials];
        newTestimonials[index] = {
            ...newTestimonials[index],
            [field]: value,
        };
        setAttributes({ testimonials: newTestimonials });
    };

    const addTestimonial = () => {
        setAttributes({
            testimonials: [
                ...testimonials,
                { name: '', testimonial: '', rating: 5 },
            ],
        });
    };

    const removeTestimonial = (index: number) => {
        const newTestimonials = testimonials.filter((_, i) => i !== index);
        setAttributes({ testimonials: newTestimonials });
    };

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Content Settings', 'oblivion-blocks')}>
                    <TextControl
                        label={__('Block title', 'oblivion-blocks')}
                        value={title}
                        onChange={(newTitle: string) => setAttributes({ title: newTitle })}
                    />

                    {testimonials.map((item, index) => (
                        <div key={index} style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <strong>Testimonial {index + 1}</strong>
                                {testimonials.length > 1 && (
                                    <Button
                                        isDestructive
                                        size='small'
                                        onClick={() => removeTestimonial(index)}
                                    >
                                        Remove
                                    </Button>
                                )}
                            </div>

                            <TextControl
                                label={__('Name', 'oblivion-blocks')}
                                value={item.name}
                                onChange={(value: string) => updateTestimonial(index, 'name', value)}
                            />

                            <TextareaControl
                                label={__('Testimonial', 'oblivion-blocks')}
                                value={item.testimonial}
                                onChange={(value: string) => updateTestimonial(index, 'testimonial', value)}
                            />

                            <RangeControl
                                label={__('Rating', 'oblivion-blocks')}
                                value={item.rating}
                                onChange={(value?: number) => updateTestimonial(index, 'rating', value ?? 5)}
                                min={1}
                                max={5}
                            />
                        </div>
                    ))}

                    <Button variant='primary' onClick={addTestimonial}>
                        + Add Testimonial
                    </Button>
                </PanelBody>
            </InspectorControls>

            <section {...blockProps}>
                <h1>{title}</h1>
                {testimonials.map((item, index) => (
                    <article key={index}>
                        <p><strong>{item.name}</strong></p>
                        <p>{item.testimonial}</p>
                        <p>{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</p>
                    </article>
                ))}
            </section>
        </>
    );
};

export default Edit;