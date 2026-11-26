const SectionHeading = ({
  title,
  description,
  as: HeadingTag = "h2",
  t_size = "text-4xl",
  d_size = "text-base",
}) => {
  return (
    <>
      <div className="flex flex-col gap-0.5">
        <HeadingTag className={`${t_size} font-bold`}>{title}</HeadingTag>
        <p className={`${d_size} flex mt-2 text-gray-700`}>{description}</p>
      </div>
    </>
  );
};

export default SectionHeading;
import React from "react";

