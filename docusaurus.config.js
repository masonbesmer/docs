// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'latte.cx help',
  tagline: 'How to use the latte.cx apps',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'https://docs.latte.cx',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},

  // .md = plain CommonMark (no JSX escaping needed), .mdx = MDX
  markdown: {format: 'detect'},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {routeBasePath: '/', sidebarPath: './sidebars.js'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'latte.cx help',
        logo: {alt: 'logo', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Guides'},
          {href: 'https://identity.latte.cx', label: 'My account', position: 'right'},
        ],
      },
      footer: {style: 'dark', copyright: 'latte.cx'},
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
