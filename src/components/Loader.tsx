import React from "react";

const Loader: React.FC = () => (
  <span
    role="status"
    aria-label="Loading"
    className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
  />
);

export default Loader;
