# Taste
- In admin CMS screens, don't expose raw URL text fields for content the owner manages; provide real image upload plus editable content fields instead. Confidence: 0.6
- Communicates in Bengali/Banglish and expects replies in Bengali. Confidence: 0.6
- Prefers visuals kept bright and clearly visible — don't over-darken banner/hero photography with heavy scrims or overlay tints, and avoid dark-on-dark text (e.g. deep maroon wordmarks) that ends up reading as black; darken only the narrow zone behind text if needed. Confidence: 0.7
- A visual/theme change should be applied consistently across the whole site (storefront pages, product listings/detail, footer/chrome, and admin screens) rather than to the single page or section mentioned. Confidence: 0.6
- In the admin, each content type is managed on its own dedicated sub-page: a list screen plus separate create/edit screens (e.g. `/admin/pages` list + `/admin/pages/[id]`), not one combined manager component. Confidence: 0.7
- Expects UI work to be benchmarked against professional reference sites — treat a "first working version" as too rough and refactor admin and public designs to production quality. Confidence: 0.6
- All admin-managed catalog content (products, categories, and similar) must be captured in both Bengali and English, and the storefront must render it in the visitor's chosen language while search matches either language regardless of active locale. Confidence: 0.75
