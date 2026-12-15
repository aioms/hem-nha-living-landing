import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { ROUTES, ORIGIN, routePaths, languageFromPath } from './seo/routes';
import { renderHead, routeSitemapImages } from './seo/metadata';

export const paths = ROUTES.filter(route => !route.noindex).flatMap(routePaths);
export const prerenderPaths = ROUTES.flatMap(routePaths);
export { ORIGIN, routeSitemapImages };
export function render(path: string) {
  const language = languageFromPath(path);
  const html = renderToString(<StrictMode><LanguageProvider initialLanguage={language}><App initialPath={path} /></LanguageProvider></StrictMode>);
  return { html, head: renderHead(path, language), language };
}
