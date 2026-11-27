import "server-only";

import sanitizeHtml from "sanitize-html";

/**
 * CMS content is written by authenticated admins in CKEditor, but it is still
 * rendered with `dangerouslySetInnerHTML`. Keep a strict allowlist so a
 * compromised admin session or pasted markup can never inject scripts,
 * event handlers or external frames into the public site.
 */
const ALLOWED_TAGS = [
  "p",
  "br",
  "div",
  "span",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "strike",
  "del",
  "mark",
  "sub",
  "sup",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "hr",
  "pre",
  "code",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
  "img",
];

export function sanitizeCmsHtml(value: string | null | undefined): string {
  if (!value) return "";

  return sanitizeHtml(value, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "width", "height", "loading"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
      table: ["class"],
      figure: ["class"],
      "*": ["class", "style"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["http", "https"],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        rel: "noopener noreferrer",
      }),
      img: sanitizeHtml.simpleTransform("img", {
        loading: "lazy",
      }),
    },
  });
}
