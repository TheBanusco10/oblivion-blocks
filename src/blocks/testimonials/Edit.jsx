/**
 * Edit Component - Testimonials Block
 */
import { InspectorControls, useBlockProps } from "@wordpress/block-editor";
import {
  Button,
  __experimentalDivider as Divider,
  PanelBody,
  __experimentalText as Text,
  TextareaControl,
  TextControl,
  __experimentalVStack as VStack,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";

const Edit = ({ attributes, setAttributes }) => {
  const { title, testimonials } = attributes;

  const blockProps = useBlockProps();

  const addTestimonial = () => {
    setAttributes({
      testimonials: [...testimonials, { name: "", testimonial: "", rating: 5 }],
    });
  };

  const updateTestimonial = (index, field, value) => {
    const newTestimonials = [...testimonials]; // Copia
    newTestimonials[index] = {
      ...newTestimonials[index], // Copia el objeto
      [field]: value, // Actualiza el campo
    };
    setAttributes({ testimonials: newTestimonials });
  };

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Content Settings", "oblivion-blocks")}>
          <TextControl
            label={__("Block title", "oblivion-blocks")}
            value={title}
            onChange={(newTitle) => setAttributes({ title: newTitle })}
          />

          {testimonials.map(({ name, testimonial, rating }, index) => (
            <VStack key={index} spacing="4px">
              <Text>Testimonial {index + 1}</Text>
              <TextControl
                label={__("User name", "oblivion-blocks")}
                value={name}
                onChange={(newName) =>
                  updateTestimonial(index, "name", newName)
                }
              />
              <TextareaControl
                label={__("User testimonial", "oblivion-blocks")}
                value={testimonial}
                onChange={(newTestimonial) =>
                  updateTestimonial(index, "testimonial", newTestimonial)
                }
              />
              <Divider />
            </VStack>
          ))}
          <Button isDefault onClick={addTestimonial}>
            Add Testimonial
          </Button>
        </PanelBody>
      </InspectorControls>

      <section {...blockProps}>
        <h1>{title}</h1>
        {testimonials.map(({ name, testimonial, rating }, index) => (
          <article key={index}>
            <p>{name}</p>
            <p>{testimonial}</p>
            <p>{rating}</p>
          </article>
        ))}
      </section>
    </>
  );
};

export default Edit;
