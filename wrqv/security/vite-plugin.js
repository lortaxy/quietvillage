import { META_CONTENT_SECURITY_POLICY } from './headers.js';

/** Production builds only: embeds a CSP <meta> so the policy still applies if the host drops the header. */
export function contentSecurityPolicyMeta() {
  return {
    name: 'content-security-policy-meta',
    apply: 'build',
    transformIndexHtml: (html) =>
      html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${META_CONTENT_SECURITY_POLICY}" />`),
  };
}
