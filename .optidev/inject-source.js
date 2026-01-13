import * as k from "@babel/core";
function L(N = {}) {
  const {
    exclude: w = ["node_modules", ".git", "dist"],
    skipElements: M = [
      "html",
      "body",
      "head",
      "meta",
      "link",
      "script",
      "style",
      "Fragment"
    ]
  } = N;
  function C(e, r, s) {
    let x;
    const f = [];
    if (s.isIdentifier(e))
      x = e.name;
    else if (s.isMemberExpression(e)) {
      let t = e;
      for (; s.isMemberExpression(t); )
        s.isIdentifier(t.property) && f.unshift(t.property.name), t = t.object;
      if (!s.isIdentifier(t)) return null;
      x = t.name;
    } else
      return null;
    const n = r.findIndex(
      (t) => t.itemVar === x
    );
    if (n === -1) return null;
    const i = [], a = [];
    for (let t = 0; t <= n; t++) {
      const c = r[t];
      if (!c || !c.arrayName || !c.indexVar) continue;
      let u = c.arrayName;
      if (t > 0 && u && u.includes(".")) {
        const h = u.split("."), P = h[0];
        for (let y = 0; y < t; y++)
          if (r[y]?.itemVar === P) {
            u = h.slice(1).join(".");
            break;
          }
      }
      t === 0 ? i.push(`${u}[`) : i.push(`].${u}[`), a.push(s.identifier(c.indexVar));
    }
    let m = "]";
    return f.length > 0 && (m += `.${f.join(".")}`), i.push(m), { templateElements: i.map((t, c) => s.templateElement(
      {
        raw: t,
        cooked: t
      },
      c === i.length - 1
    )), expressions: a };
  }
  function v(e, r, s) {
    const x = /* @__PURE__ */ new Set(), f = new Set(
      r.map((i) => i.itemVar).filter(Boolean)
    );
    function n(i) {
      if (s.isIdentifier(i))
        f.has(i.name) || x.add(i.name);
      else if (s.isMemberExpression(i)) {
        let a = i;
        for (; s.isMemberExpression(a); )
          a = a.object;
        s.isIdentifier(a) && !f.has(a.name) && x.add(a.name);
      } else if (s.isCallExpression(i)) {
        s.isIdentifier(i.callee) ? f.has(i.callee.name) || x.add(i.callee.name) : s.isMemberExpression(i.callee) && n(i.callee);
        for (const a of i.arguments)
          s.isExpression(a) && n(a);
      } else if (s.isTemplateLiteral(i))
        for (const a of i.expressions)
          s.isExpression(a) && n(a);
      else if (s.isBinaryExpression(i))
        n(i.left), n(i.right);
      else if (s.isLogicalExpression(i))
        n(i.left), n(i.right);
      else if (s.isConditionalExpression(i))
        n(i.test), n(i.consequent), n(i.alternate);
      else if (s.isUnaryExpression(i))
        n(i.argument);
      else if (s.isUpdateExpression(i))
        n(i.argument);
      else if (s.isSequenceExpression(i))
        for (const a of i.expressions)
          s.isExpression(a) && n(a);
    }
    return n(e), x;
  }
  const $ = function({
    types: e
  }) {
    return {
      visitor: {
        JSXOpeningElement(r, s) {
          if (r.node.attributes.some(
            (o) => e.isJSXAttribute(o) && o.name.name === "data-source"
          )) return;
          let f;
          if (e.isJSXIdentifier(r.node.name))
            f = r.node.name.name;
          else if (e.isJSXMemberExpression(r.node.name))
            f = r.node.name.property.name;
          else return;
          if (!f || M.includes(f) || f.includes("Fragment") || f.includes("Provider"))
            return;
          const n = r.node.loc?.start;
          if (!n) return;
          const a = (s.file.opts.filename || "").replace(process.cwd(), "");
          let m = r.parentPath, g = 0;
          const t = 20, c = [];
          for (; m && g < t; ) {
            if (e.isArrowFunctionExpression(m.node) || e.isFunctionExpression(m.node)) {
              const o = m.parentPath;
              if (o && e.isCallExpression(o.node)) {
                const l = o.node.callee;
                if (e.isMemberExpression(l) && e.isIdentifier(l.property)) {
                  const j = l.property.name;
                  if (["map", "forEach", "filter", "reduce"].includes(j)) {
                    const p = {
                      arrayName: null,
                      itemVar: null,
                      indexVar: null
                    };
                    if (e.isIdentifier(l.object))
                      p.arrayName = l.object.name;
                    else if (e.isMemberExpression(l.object)) {
                      const E = [];
                      let b = l.object;
                      for (; e.isMemberExpression(b); )
                        e.isIdentifier(b.property) && E.unshift(b.property.name), b = b.object;
                      e.isIdentifier(b) && E.unshift(b.name), p.arrayName = E.join(".");
                    } else if (e.isArrayExpression(l.object)) {
                      const E = l.object.loc?.start;
                      E && (p.arrayName = `$src:${E.line}:${E.column}`, p.isInlineArray = !0);
                    }
                    const d = m.node.params;
                    d.length > 0 && e.isIdentifier(d[0]) && (p.itemVar = d[0].name), d.length > 1 && e.isIdentifier(d[1]) && (p.indexVar = d[1].name), c.unshift(p);
                  }
                }
              }
            }
            m = m.parentPath, g++;
          }
          const u = `${a}:${n.line}:${n.column}`;
          let h;
          const y = (c.length > 0 ? c[c.length - 1] : null)?.indexVar;
          y ? h = e.jsxAttribute(
            e.jsxIdentifier("data-source"),
            e.jsxExpressionContainer(
              e.templateLiteral(
                [
                  e.templateElement({
                    raw: u + "[",
                    cooked: u + "["
                  }),
                  e.templateElement({
                    raw: "]",
                    cooked: "]"
                  })
                ],
                [e.identifier(y)]
              )
            )
          ) : h = e.jsxAttribute(
            e.jsxIdentifier("data-source"),
            e.stringLiteral(u)
          ), r.node.attributes.push(h);
          const S = r.parentPath;
          if (!S) return;
          const I = S.get("children");
          if (!Array.isArray(I)) return;
          const V = /* @__PURE__ */ new Set();
          for (const o of I) {
            if (!o.isJSXExpressionContainer()) continue;
            const l = o.node.expression;
            if (!e.isExpression(l)) continue;
            v(l, c, e).forEach((p) => V.add(p));
          }
          const A = I.find(
            (o) => o.isJSXExpressionContainer() && (e.isMemberExpression(o.node.expression) || e.isIdentifier(o.node.expression))
          );
          if (A && c.length > 0) {
            const o = A.node.expression;
            if (e.isMemberExpression(o) || e.isIdentifier(o)) {
              const l = C(o, c, e);
              if (l) {
                const { templateElements: j, expressions: p } = l, d = e.jsxAttribute(
                  e.jsxIdentifier("data-bind"),
                  e.jsxExpressionContainer(
                    e.templateLiteral(j, p)
                  )
                );
                r.node.attributes.push(d);
              }
            }
          }
          if (V.size > 0) {
            const o = Array.from(V).sort().join(","), l = e.jsxAttribute(
              e.jsxIdentifier("data-optidev-dynamic"),
              e.stringLiteral(o)
            );
            r.node.attributes.push(l);
          }
        }
      }
    };
  };
  return {
    name: "vite-plugin-inject-source",
    enforce: "pre",
    transform(e, r) {
      if (process.env.NODE_ENV !== "development" || w.some((s) => r.includes(s)) || !r.endsWith(".jsx") && !r.endsWith(".tsx")) return null;
      try {
        const s = k.transformSync(e, {
          filename: r,
          ast: !1,
          plugins: [
            ["@babel/plugin-syntax-jsx"],
            ["@babel/plugin-syntax-typescript", { isTSX: !0 }],
            $
          ],
          parserOpts: {
            sourceType: "module",
            plugins: ["jsx", "typescript"]
          },
          babelrc: !1,
          configFile: !1,
          sourceMaps: !1
        });
        if (s?.code)
          return { code: s.code, map: null };
      } catch (s) {
        throw s instanceof Error && (s.stack = ""), s;
      }
      return null;
    }
  };
}
export {
  L as default,
  L as injectSourcePlugin
};
