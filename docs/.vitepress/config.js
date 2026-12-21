import { defineConfig } from 'vitepress';
import languages from './languages';
import settings from './site.json' with { type: 'json' };

const { base, nav, sidebar } = settings;

export default defineConfig({
    base,
    title: 'SCI Developer Guide',
    description: 'Application development with the client libraries for SAP Cloud Identity Services',
    markdown: { languages, languageAlias: { cds: 'js' } },
    themeConfig: {
        search: { provider: 'local' },
        outline: { level: [2, 3] },
        nav,
        sidebar,
        footer: {
            message: `<a href="${base}resources/Privacy.html">Privacy</a> | <a href="https://www.sap.com/about/legal/impressum.html" target="_blank">Imprint</a> | <a href="https://www.sap.com/about/legal/terms-of-use.html" target="_blank">Terms of Use</a> | <a href="https://www.sap.com/about/legal/trademark.html" target="_blank">Trademarks</a>`,
            copyright: '© 2025-present SAP SE or an SAP affiliate company and cloud-identity-authorizations-libraries contributors'
        },
        socialLinks: [
            { icon: 'github', link: 'https://github.com/SAP/cloud-identity-developer-guide' },
        ]
    },
    head: [
        ['link', { rel: 'icon', href: `${base}favicon.png`, type: 'image/png' }]
    ]
});
