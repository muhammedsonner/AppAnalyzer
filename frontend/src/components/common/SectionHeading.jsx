const SectionHeading = ({
  title,
  description,
  as: HeadingTag = "h2",
  t_size = "text-4xl",
  d_size = "text-base",
  id,
}) => {
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <HeadingTag id={id} className={`${t_size} font-bold text-foreground`}>
          {title}
        </HeadingTag>
        <p className={`${d_size} flex mt-2 text-muted`}>{description}</p>
      </div>
    </>
  );
};

export default SectionHeading;
import React from "react";
