import DOMPurify from "dompurify";
// src/components/ui/render-html-content.jsx
import * as React from 'react';
export function RenderHtmlContent({ htmlContent }) {
    const [isClient, setIsClient] = React.useState(false);
    React.useEffect(() => {
        setIsClient(true);
    }, []);
    if (!isClient) {
        return <p className="text-muted-foreground">Loading...</p>;
    }
    if (!htmlContent) {
        return <p className="text-muted-foreground">Not available.</p>;
    }
    // Use dangerouslySetInnerHTML to render the HTML from the CMS
    return (<div className="prose prose-sm max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(htmlContent) }}/>);
}
