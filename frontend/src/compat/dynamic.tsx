import React from "react";
export default function dynamic(loader: any, options: any = {}) {
  const Lazy = React.lazy(loader);
  return function Dynamic(props: any) {
    return (
      <React.Suspense
        fallback={options.loading ? React.createElement(options.loading) : null}
      >
        <Lazy {...props} />
      </React.Suspense>
    );
  };
}
