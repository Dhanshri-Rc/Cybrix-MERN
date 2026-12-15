import React from "react";
export default function dynamic(loader, options = {}) {
    const Lazy = React.lazy(loader);
    return function Dynamic(props) {
        return (<React.Suspense fallback={options.loading ? React.createElement(options.loading) : null}>
        <Lazy {...props}/>
      </React.Suspense>);
    };
}
