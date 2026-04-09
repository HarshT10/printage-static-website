import { useEffect } from "react";

const SEO = ({ title, description }: { title: string; description: string }) => {
  useEffect(() => {
    document.title = `${title} | Printage Press`;

    const setMeta = (attr: string, key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", `${title} | Printage Press`);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
  }, [title, description]);

  return null;
};

export default SEO;
