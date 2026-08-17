import React from "react";

const PageHeader = ({ title, subtitle }) => {
  return (
    <div className="mb-16">
      <h1 className="text-white text-4xl font-semibold mb-4">
        <span className="text-[#C778DD]">/</span>
        {title}
      </h1>
      <p className="text-[#ABB2BF]">{subtitle}</p>
    </div>
  );
};

export default PageHeader;
