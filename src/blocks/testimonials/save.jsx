/**
 * Save Function - Testimonials Block
 */

import { useBlockProps } from "@wordpress/block-editor";

const save = ({ attributes }) => {
  const { title, testimonials } = attributes;

  const blockProps = useBlockProps.save();

  return (
    <section {...blockProps}>
      <h1>{title}</h1>
      {testimonials.map((item, index) => (
        <article key={index}>
          <p>{item.name}</p>
          <p>{item.testimonial}</p>
        </article>
      ))}
    </section>
  );
};

export default save;
