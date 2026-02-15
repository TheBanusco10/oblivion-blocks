/**
 * Save Function - Testimonials Block
 */

import { useBlockProps } from "@wordpress/block-editor";
import { BlockEditProps } from "@wordpress/blocks";

interface Testimonial {
  name: string;
  testimonial: string;
  rating: number;
}

interface TestimonialsAttributes {
  title: string;
  testimonials: Testimonial[];
}

const Save: React.FC<BlockEditProps<TestimonialsAttributes>> = ({ attributes }) => {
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

export default Save;
