(function (t) {
  function e(e) {
    for (var a, i, o = e[0], c = e[1], l = e[2], d = 0, p = []; d < o.length; d++)
      ((i = o[d]), Object.prototype.hasOwnProperty.call(r, i) && r[i] && p.push(r[i][0]), (r[i] = 0));
    for (a in c) Object.prototype.hasOwnProperty.call(c, a) && (t[a] = c[a]);
    u && u(e);
    while (p.length) p.shift()();
    return (s.push.apply(s, l || []), n());
  }
  function n() {
    for (var t, e = 0; e < s.length; e++) {
      for (var n = s[e], a = !0, o = 1; o < n.length; o++) {
        var c = n[o];
        0 !== r[c] && (a = !1);
      }
      a && (s.splice(e--, 1), (t = i((i.s = n[0]))));
    }
    return t;
  }
  var a = {},
    r = { app: 0 },
    s = [];
  function i(e) {
    if (a[e]) return a[e].exports;
    var n = (a[e] = { i: e, l: !1, exports: {} });
    return (t[e].call(n.exports, n, n.exports, i), (n.l = !0), n.exports);
  }
  ((i.m = t),
    (i.c = a),
    (i.d = function (t, e, n) {
      i.o(t, e) || Object.defineProperty(t, e, { enumerable: !0, get: n });
    }),
    (i.r = function (t) {
      ("undefined" !== typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(t, "__esModule", { value: !0 }));
    }),
    (i.t = function (t, e) {
      if ((1 & e && (t = i(t)), 8 & e)) return t;
      if (4 & e && "object" === typeof t && t && t.__esModule) return t;
      var n = Object.create(null);
      if ((i.r(n), Object.defineProperty(n, "default", { enumerable: !0, value: t }), 2 & e && "string" != typeof t))
        for (var a in t)
          i.d(
            n,
            a,
            function (e) {
              return t[e];
            }.bind(null, a),
          );
      return n;
    }),
    (i.n = function (t) {
      var e =
        t && t.__esModule
          ? function () {
              return t["default"];
            }
          : function () {
              return t;
            };
      return (i.d(e, "a", e), e);
    }),
    (i.o = function (t, e) {
      return Object.prototype.hasOwnProperty.call(t, e);
    }),
    (i.p = ""));
  var o = (window["webpackJsonp"] = window["webpackJsonp"] || []),
    c = o.push.bind(o);
  ((o.push = e), (o = o.slice()));
  for (var l = 0; l < o.length; l++) e(o[l]);
  var u = c;
  (s.push([0, "chunk-vendors"]), n());
})({
  0: function (t, e, n) {
    t.exports = n("56d7");
  },
  "002e": function (t, e, n) {},
  "034f": function (t, e, n) {
    "use strict";
    n("85ec");
  },
  1: function (t, e) {},
  "13eb": function (t, e, n) {
    (function (t) {
      var a,
        r,
        s = n("7037").default;
      (n("d9e2"),
        n("ac1f"),
        n("5319"),
        n("466d"),
        n("00b4"),
        n("fb6a"),
        n("8ba4"),
        n("a9e3"),
        n("d3b7"),
        (function (n, i) {
          "use strict";
          "object" === s(t) && "object" === s(t.exports)
            ? (t.exports = n.document
                ? i(n)
                : function (t) {
                    if (!t.document) throw new Error("initNECaptchaWithFallback requires a window with a document");
                    return i(t);
                  })
            : ((a = []),
              (r = function () {
                return i(n);
              }.apply(e, a)),
              void 0 === r || (t.exports = r));
        })("undefined" !== typeof window ? window : this, function (t) {
          "use strict";
          var e = 0,
            n =
              "QjGAuvoHrcpuxlbw7cp4WnIbbjzG4rtSlpc7EDovNHQS._ujzPZpeCInSxIT4WunuDDh8dRZYF2GbBGWyHlC6q5uEi9x-TXT9j7J705vSsBXyTar7aqFYyUltKYJ7f4Y2TXm_1Mn6HFkb4M7URQ_rWtpxQ5D6hCgNJYC0HpRE7.2sttqYKLoi7yP1KHzK-PptdHHkVwb77cwS2EJW7Mj_PsOtnPBubTmTZLpnRECJR99dWTVC11xYG0sx8dJNLUxUFxEyzTfX4nSmQz_T5sXATRKHtVAz7nmV0De5unmflfAlUwMGKlCT1khBtewlgN5nHvyxeD8Z1_fPVzi9oznl-sbegj6lKfCWezmLcwft8.4yaVh6SlzXJq-FnSK.euq9OBd5jYc82ge2_hEca1fGU--SkPRzgwkzew4O4qjdS2utdPwFONnhKAIMJRPUmCV4lPHG1OeRDvyNV8sCnuFMw7leasxIhPoycl4pm5bNy70Z1laozEGJgItVNr3",
            a = { "zh-CN": "前方拥堵，已自动跳过验证", en: "captcha error，Verified automatically" },
            r = 6e4,
            s = 502,
            i = {};
          function o(t, e) {
            var n = document.head || document.getElementsByTagName("head")[0],
              a = document.createElement("script");
            ((e = e || function () {}),
              (a.type = "text/javascript"),
              (a.charset = "utf8"),
              (a.async = !0),
              (a.src = t),
              "onload" in a ||
                (a.onreadystatechange = function () {
                  ("complete" !== this.readyState && "loaded" !== this.readyState) ||
                    ((this.onreadystatechange = null), e(null, a));
                }),
              (a.onload = function () {
                ((this.onerror = this.onload = null), e(null, a));
              }),
              (a.onerror = function () {
                ((this.onerror = this.onload = null), e(new Error("Failed to load " + this.src), a));
              }),
              n.appendChild(a));
          }
          function c(t, e, n) {
            if (((t = t || ""), (e = e || ""), (n = n || ""), t && (t = t.replace(/:?\/{0,2}$/, "://")), e)) {
              var a = e.match(/^([-0-9a-zA-Z.:]*)(\/.*)?/);
              ((e = a[1]), (n = (a[2] || "") + "/" + n));
            }
            return (!e && (t = ""), t + e + n);
          }
          function l(t, e) {
            if (void 0 !== e) {
              var n = t.nodeType;
              (1 !== n && 11 !== n && 9 !== n) ||
                ("string" === typeof t.textContent ? (t.textContent = e) : (t.innerText = e));
            }
          }
          function u(t, e) {
            if (((e = e || document), e.querySelectorAll)) return e.querySelectorAll(t);
            if (!/^\.[^.]+$/.test(t)) return [];
            if (e.getElementsByClassName) return e.getElementsByClassName(t);
            for (var n, a = e.getElementsByTagName("*"), r = [], s = t.slice(1), i = 0, o = a.length; i < o; i++)
              ((n = a[i]), ~(" " + n.className + " ").indexOf(" " + s + " ") && r.push(n));
            return r;
          }
          function d(t, e) {
            if (!t) throw new Error("[NECaptcha] " + e);
          }
          function p(t) {
            return Number.isInteger ? Number.isInteger(t) : "number" === typeof t && isFinite(t) && Math.floor(t) === t;
          }
          function h(t) {
            return Array.isArray ? Array.isArray(t) : "[object Array]" === Object.prototype.toString.call(t);
          }
          function f() {
            if (Object.assign) return Object.assign.apply(null, arguments);
            for (var t = {}, e = 1; e < arguments.length; e++) {
              var n = arguments[e];
              if (null != n) for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
            }
            return t;
          }
          function g(t) {
            return ((t = t || 0 === t ? 1 : t), parseInt(new Date().valueOf() / t, 10));
          }
          function m(e) {
            var n = t.location.protocol.replace(":", ""),
              a = { protocol: "http" === n ? "http" : "https", lang: "zh-CN", errorFallbackCount: 3 },
              r = f({}, a, e),
              s = r.errorFallbackCount;
            return (
              d(
                void 0 === s || (p(s) && s >= 1),
                "errorFallbackCount must be an integer, and it's value greater than or equal one",
              ),
              r
            );
          }
          function v(e, n) {
            if (t.initNECaptcha)
              setTimeout(function () {
                n(null);
              }, 0);
            else {
              var a = s(e.staticServer || ["cstaticdun.126.net", "cstaticdun1.126.net", "cstatic.dun.163yun.com"]);
              i(0);
            }
            function s(t) {
              var n = "load.min.js",
                a = [];
              if (h(t)) for (var r = 0, s = t.length; r < s; r++) a.push(c(e.protocol, t[r], n));
              else {
                var i = c(e.protocol, t, n);
                a = [i, i];
              }
              return a;
            }
            function i(e) {
              var s = a[e] + "?v=" + g(r);
              o(s, function (r) {
                return r || !t.initNECaptcha
                  ? ((e += 1),
                    e === a.length
                      ? n(new Error("Failed to load script(" + s + ")." + (r ? r.message : "unreliable script")))
                      : i(e))
                  : n(null);
              });
            }
          }
          function _(r, o, c) {
            var d = null,
              p = m(r),
              h = !1 !== p.defaultFallback,
              f = a["zh-CN" === p.lang ? p.lang : "en"],
              g = t.location.pathname + "_" + p.captchaId + "_NECAPTCHA_ERROR_COUNTS";
            try {
              e = parseInt(localStorage.getItem(g) || 0, 10);
            } catch (j) {}
            var _ = h
                ? function (t) {
                    function e(t) {
                      if (t && (e(t._captchaIns), t.$el)) {
                        var n = u(".yidun-fallback__tip", t.$el);
                        n.length &&
                          setTimeout(function () {
                            for (var t = 0, e = n.length; t < e; t++) l(n[t], f);
                          }, 0);
                      }
                    }
                    (e(d), p.onVerify && p.onVerify(null, { validate: t }));
                  }
                : p.onFallback || function () {},
              b = !h && !p.onFallback,
              w = function (t) {
                if ((e++, e < p.errorFallbackCount)) {
                  try {
                    localStorage.setItem(g, e);
                  } catch (a) {}
                  c(t);
                } else (_(n), y(), b && c(t));
              },
              y = function () {
                e = 0;
                try {
                  localStorage.setItem(g, 0);
                } catch (t) {}
              },
              k = function (t) {
                C && C.isError() ? C.resetError() : (C && C.resetTimer(), b ? c(t) : w(t));
              };
            ((p.onError = function (t) {
              (C && C.isError() && C.resetError(), w(t));
            }),
              (p.onDidRefresh = function () {
                (C && C.isError() && C.resetError(), y());
              }));
            var C = r.initTimeoutError ? r.initTimeoutError(w) : null,
              x = function () {
                t.initNECaptcha(
                  p,
                  function (t) {
                    (C && C.isError()) || (C && C.resetTimer(), (d = t), o && o(t));
                  },
                  k,
                );
              },
              S = "load-queue";
            (i[S] || (i[S] = { rejects: [], resolves: [], status: "error" }),
              "error" === i[S].status
                ? ((i[S].status = "pending"),
                  v(p, function (t) {
                    if (t) {
                      var e = new Error();
                      ((e.code = s), (e.message = p.staticServer + "/load.min.js error"));
                      for (var n = i[S].rejects, a = 0, r = n.length; a < r; a++) n.pop()(e);
                      i[S].status = "error";
                    } else {
                      i[S].status = "done";
                      for (var o = i[S].resolves, c = 0, l = o.length; c < l; c++) o.pop()();
                    }
                  }))
                : "done" === i[S].status && x(),
              "pending" === i[S].status &&
                (i[S].rejects.push(function (t) {
                  k(t);
                }),
                i[S].resolves.push(x)));
          }
          return _;
        }));
    }).call(this, n("62e4")(t));
  },
  2: function (t, e) {},
  2392: function (t, e, n) {
    "use strict";
    n("e7d4");
  },
  4280: function (t, e, n) {},
  "49d7": function (t, e, n) {
    "use strict";
    n("c159");
  },
  "56d7": function (t, e, n) {
    "use strict";
    n.r(e);
    (n("e260"), n("e6cf"), n("cca6"), n("a79d"));
    var a = n("2b0e"),
      r = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n("router-view");
      },
      s = [],
      i = (n("034f"), n("2877")),
      o = {},
      c = Object(i["a"])(o, r, s, !1, null, null, null),
      l = c.exports,
      u = n("8c4f"),
      d = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n(
          "div",
          [
            n("div", { staticClass: "head" }, [
              t._m(0),
              n("div", { staticClass: "c" }),
              n("div", { staticClass: "r" }, [
                n(
                  "a",
                  {
                    directives: [
                      { name: "show", rawName: "v-show", value: t.accessibleIsShow, expression: "accessibleIsShow" },
                    ],
                    staticClass: "accessible",
                    attrs: { href: "#" },
                    on: { click: t.accessible },
                  },
                  [t._v("切换无障碍")],
                ),
                t._m(1),
              ]),
            ]),
            n("div", { staticClass: "container" }, [
              n("div", [
                n("a", { staticClass: "left", attrs: { href: "http://a.dangdang.com/api/data/cpx/link/38930001/1" } }),
                n("div", { staticClass: "right" }, [
                  n(
                    "div",
                    { staticClass: "con" },
                    [
                      1 == t.pop
                        ? n("login", {
                            ref: "login",
                            on: {
                              tab: function (e) {
                                t.pop = e;
                              },
                            },
                          })
                        : t._e(),
                      2 == t.pop
                        ? n("register", {
                            ref: "register",
                            on: {
                              tab: function (e) {
                                t.pop = e;
                              },
                            },
                          })
                        : t._e(),
                    ],
                    1,
                  ),
                  n("div", { staticClass: "third" }, [
                    n(
                      "a",
                      {
                        attrs: { href: "javascript:void(0);", ddaccregion: "1", title: "第三方微信帐号登录" },
                        on: {
                          click: function (e) {
                            return t.open(
                              "//login.dangdang.com/login_third_weixin/login_weixin.php?returnurl=" + t.returnurl,
                            );
                          },
                        },
                      },
                      [
                        n("img", {
                          attrs: {
                            noignore: "1",
                            title: "第三方微信帐号登录",
                            src: "//img63.ddimg.cn/upload_img/00862/web/wechat-1628496723.png",
                          },
                        }),
                      ],
                    ),
                    n(
                      "a",
                      {
                        attrs: { href: "javascript:void(0);", ddaccregion: "1", title: "第三方支付宝帐号登录" },
                        on: {
                          click: function (e) {
                            return t.openAlipay(
                              "//login.dangdang.com/login_third_alipay/login_alipay.php?returnurl=" + t.returnurl,
                            );
                          },
                        },
                      },
                      [
                        n("img", {
                          attrs: {
                            noignore: "1",
                            title: "第三方支付宝帐号登录",
                            src: "//img60.ddimg.cn/upload_img/00862/web/alipay-1628496855.png",
                          },
                        }),
                      ],
                    ),
                    n(
                      "a",
                      {
                        attrs: { href: "javascript:void(0);", ddaccregion: "1", title: "第三方QQ帐号登录" },
                        on: {
                          click: function (e) {
                            return t.open(
                              "//login.dangdang.com/login_third_qqoauth/login_qq_oauth.aspx?returnurl=" + t.returnurl,
                            );
                          },
                        },
                      },
                      [
                        n("img", {
                          attrs: {
                            noignore: "1",
                            title: "第三方QQ帐号登录",
                            src: "//img61.ddimg.cn/upload_img/00862/web/qq-1628496796.png",
                          },
                        }),
                      ],
                    ),
                    n(
                      "a",
                      {
                        attrs: { href: "javascript:void(0);", ddaccregion: "1", title: "第三方微博帐号登录" },
                        on: {
                          click: function (e) {
                            return t.open(
                              "//login.dangdang.com/login_third_sina/login_weibo.aspx?returnurl=" + t.returnurl,
                            );
                          },
                        },
                      },
                      [
                        n("img", {
                          attrs: {
                            noignore: "1",
                            title: "第三方微博帐号登录",
                            src: "//img63.ddimg.cn/upload_img/00862/web/weibo-1628496903.png",
                          },
                        }),
                      ],
                    ),
                    n(
                      "a",
                      {
                        attrs: { href: "javascript:void(0);", ddaccregion: "1", title: "第三方百度帐号登录" },
                        on: {
                          click: function (e) {
                            return t.open(
                              "//login.dangdang.com/login_third_baidu/login_baidu.aspx?returnurl=" + t.returnurl,
                            );
                          },
                        },
                      },
                      [
                        n("img", {
                          attrs: {
                            noignore: "1",
                            title: "第三方百度帐号登录",
                            src: "//img63.ddimg.cn/upload_img/00873/web/baidu-1628496931.png",
                          },
                        }),
                      ],
                    ),
                  ]),
                ]),
              ]),
            ]),
            n("div", { staticClass: "accrect-transparent", attrs: { ddaccregion: "mutual" } }, [
              n("div", { staticClass: "yidunDescript" }, [t._v("适老化语音验证工具")]),
              n("div", { class: { show: t.yidunStatus }, attrs: { id: "yidunCaptcha" } }, [
                n("div", { attrs: { id: "captcha" } }),
              ]),
            ]),
            n("footers"),
          ],
          1,
        );
      },
      p = [
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("a", { staticClass: "home", attrs: { href: "https://www.dangdang.com" } }, [
            n("img", {
              attrs: { alt: "Vue logo", src: "http://img62.ddimg.cn/upload_img/00873/web/logo-1628229920.png" },
            }),
          ]);
        },
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n(
            "a",
            { staticClass: "improve", attrs: { href: "http://survey.dangdang.com/html/2526.html", target: "_blank" } },
            [
              n("img", { attrs: { src: "http://img61.ddimg.cn/upload_img/00862/web/icon-1-1628495800.png" } }),
              n("span", [t._v("“登录页面“改进建议")]),
            ],
          );
        },
      ],
      h =
        (n("ac1f"),
        n("5319"),
        n("99af"),
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", { staticClass: "footer" }, [
            n("div", { staticClass: "footer_nav" }, [
              n("a", { attrs: { href: "http://t.dangdang.com/companyInfo", target: "_blank", rel: "nofollow" } }, [
                t._v("公司简介"),
              ]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n("a", { attrs: { href: "http://zhaopin.dangdang.com", target: "_blank" } }, [t._v("诚聘英才")]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n("a", { attrs: { href: "http://union.dangdang.com/", target: "_blank" } }, [t._v("网站联盟")]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n("a", { attrs: { href: "http://outlets.dangdang.com/merchants_open", target: "_blank" } }, [
                t._v("当当招商"),
              ]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n(
                "a",
                { attrs: { href: "http://giftcard.dangdang.com/giftcardCompany", target: "_blank", rel: "nofollow" } },
                [t._v("机构销售")],
              ),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n("a", { attrs: { href: "http://static.dangdang.com/topic/744/200778.shtml", target: "_blank" } }, [
                t._v("手机当当"),
              ]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n("a", { attrs: { href: "http://blog.dangdang.com/", target: "_blank" } }, [t._v("官方Blog")]),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n(
                "a",
                { attrs: { href: "http://t.dangdang.com/intellectualProperty", target: "_blank", rel: "nofollow" } },
                [t._v("知识产权")],
              ),
              n("span", { staticClass: "sep" }, [t._v("|")]),
              n(
                "div",
                {
                  staticClass: "footer_hot_search",
                  on: {
                    mouseenter: function (e) {
                      t.pop = 1;
                    },
                    mouseleave: function (e) {
                      t.pop = -1;
                    },
                  },
                },
                [
                  n(
                    "a",
                    {
                      staticClass: "footer_a",
                      attrs: { href: "http://www.dangdang.com/sales/brands/", target: "_blank" },
                    },
                    [t._v("热词搜索")],
                  ),
                  n(
                    "div",
                    {
                      directives: [{ name: "show", rawName: "v-show", value: 1 == t.pop, expression: "pop == 1" }],
                      staticClass: "pos_a_box",
                    },
                    [
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/a-1.html", target: "_blank" } }, [
                        t._v("A"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/b-1.html", target: "_blank" } }, [
                        t._v("B"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/c-1.html", target: "_blank" } }, [
                        t._v("C"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/d-1.html", target: "_blank" } }, [
                        t._v("D"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/e-1.html", target: "_blank" } }, [
                        t._v("E"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/f-1.html", target: "_blank" } }, [
                        t._v("F"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/g-1.html", target: "_blank" } }, [
                        t._v("G"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/h-1.html", target: "_blank" } }, [
                        t._v("H"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/i-1.html", target: "_blank" } }, [
                        t._v("I"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/j-1.html", target: "_blank" } }, [
                        t._v("J"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/k-1.html", target: "_blank" } }, [
                        t._v("K"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/l-1.html", target: "_blank" } }, [
                        t._v("L"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/m-1.html", target: "_blank" } }, [
                        t._v("M"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/n-1.html", target: "_blank" } }, [
                        t._v("N"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/o-1.html", target: "_blank" } }, [
                        t._v("O"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/p-1.html", target: "_blank" } }, [
                        t._v("P"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/q-1.html", target: "_blank" } }, [
                        t._v("Q"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/r-1.html", target: "_blank" } }, [
                        t._v("R"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/s-1.html", target: "_blank" } }, [
                        t._v("S"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/t-1.html", target: "_blank" } }, [
                        t._v("T"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/u-1.html", target: "_blank" } }, [
                        t._v("U"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/v-1.html", target: "_blank" } }, [
                        t._v("V"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/w-1.html", target: "_blank" } }, [
                        t._v("W"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/x-1.html", target: "_blank" } }, [
                        t._v("X"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/y-1.html", target: "_blank" } }, [
                        t._v("Y"),
                      ]),
                      n("a", { attrs: { href: "http://www.dangdang.com/sales/brands/z-1.html", target: "_blank" } }, [
                        t._v("Z"),
                      ]),
                      n(
                        "a",
                        { attrs: { href: "http://www.dangdang.com/sales/brands/other-1.html", target: "_blank" } },
                        [t._v("0-9")],
                      ),
                      n("i"),
                    ],
                  ),
                ],
              ),
            ]),
            t._m(0),
            t._m(1),
            t._m(2),
          ]);
        }),
      f = [
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", { staticClass: "footer_copyright" }, [
            n("span", [t._v("Copyright (C) 当当网 2004-2021, All Rights Reserved")]),
          ]);
        },
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", { staticClass: "footer_copyright" }, [
            n("span", [t._v("京ICP证041189号")]),
            n("span", { staticClass: "sep" }, [t._v("|")]),
            n(
              "a",
              {
                attrs: { href: "http://img61.ddimg.cn/upload_img/00797/myoder/cbw2-1548208562.jpg", target: "_blank" },
              },
              [n("span", [t._v("出版物经营许可证 新出发京批字第直0673号")])],
            ),
            n("span", { staticClass: "sep" }, [t._v("|")]),
            n(
              "a",
              {
                attrs: { href: "http://img63.ddimg.cn/upload_img/00797/myoder/food-1548208670.jpg", target: "_blank" },
              },
              [n("span", [t._v("食品经营许可证：JY11101050363440")])],
            ),
            n("br"),
            n("a", { attrs: { href: "http://beian.miit.gov.cn", target: "_blank" } }, [
              n("span", [t._v("京ICP备17043473号-1")]),
            ]),
            n("span", { staticClass: "sep" }, [t._v("|")]),
            n(
              "a",
              {
                attrs: {
                  href: "http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11010502037644",
                  target: "_blank",
                },
              },
              [
                n("img", {
                  staticStyle: { "vertical-align": "middle", "/* vertical-align": "middle" },
                  attrs: {
                    src: "https://img60.ddimg.cn/assets/pc_image/jinggongwanganbei.png",
                    alt: "京公网安备 11010502037644号",
                  },
                }),
                n("span", { staticStyle: { "margin-left": "5px" } }, [t._v("京公网安备11010502037644号")]),
              ],
            ),
            n("span", { staticClass: "sep" }, [t._v("|")]),
            n(
              "a",
              {
                attrs: {
                  href: "http://img63.ddimg.cn/upload_img/00803/UED/4B9E4C6A73C58D55D84166295B032535-1561518789.jpg",
                  target: "_blank",
                },
              },
              [n("span", [t._v("经营许可证编号：合字B2-20160011")])],
            ),
            n("span", { staticClass: "sep" }, [t._v("|")]),
            n("span", [t._v("互联网药品信息服务资格证")]),
            n("br"),
            n("span", [
              t._v("互联网违法和不良信息举报电话：4001066666-5 邮箱："),
              n("a", { attrs: { href: "mailto:service@cs.dangdang.com" } }, [t._v("service@cs.dangdang.com")]),
            ]),
            n("br"),
            n("span", [
              n(
                "a",
                {
                  attrs: {
                    href: "http://img63.ddimg.cn/upload_img/00550/zhengjian/wlfwcbxkz_2017.jpg",
                    target: "_blank",
                  },
                },
                [t._v("网络出版服务许可证（总）网出证（京）字第049号")],
              ),
            ]),
            n("span", [
              n(
                "a",
                {
                  attrs: {
                    href: "http://img63.ddimg.cn/upload_img/00797/myoder/kewen2-1554881751.jpg",
                    target: "_blank",
                  },
                },
                [t._v("北京当当科文电子商务有限公司")],
              ),
              t._v("，公司地址：北京市朝阳区北三环东路8号静安中心21层"),
            ]),
          ]);
        },
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", { staticClass: "footer_icon" }, [
            n("div", { staticClass: "validator logo3" }, [
              n("a", { staticClass: "footer_img", attrs: { target: "_blank" } }, [
                n("img", { attrs: { src: "http://img61.ddimg.cn/7d593c48-48f6-4fc9-85e0-7d6e10dfc2a2.hpvgUvc9" } }),
              ]),
            ]),
            n("div", { staticClass: "validator logo4" }, [
              n(
                "a",
                {
                  attrs: {
                    id: "_pingansec_bottomimagesmall_brand",
                    href: "http://si.trustutn.org/info?sn=302161014024825726885&certType=1",
                    target: "_blank",
                  },
                },
                [n("img", { attrs: { src: "http://img63.ddimg.cn/upload_img/00111/home/brand_128_47.png" } })],
              ),
            ]),
            n("div", { staticClass: "validator logo5" }, [
              n("a", { attrs: { href: "http://www.12377.cn/", target: "_blank" } }, [
                n("img", { attrs: { src: "http://img60.ddimg.cn/upload_img/00459/home/hlwjbzx_182.png" } }),
              ]),
            ]),
            n("div", { staticClass: "validator logo6" }, [
              n(
                "a",
                {
                  attrs: {
                    href: "https://ss.knet.cn/verifyseal.dll?sn=e171222110106707892fbp000000&ct=df&a=1&pa=0.6746452838389019",
                    target: "_blank",
                  },
                },
                [
                  n("img", {
                    attrs: { src: "http://img60.ddimg.cn/upload_img/00459/home/cnnic.png", alt: "可信网站" },
                  }),
                ],
              ),
            ]),
          ]);
        },
      ],
      g = {
        name: "footers",
        props: {},
        data: function () {
          return { pop: -1 };
        },
      },
      m = g,
      v = (n("f525"), Object(i["a"])(m, h, f, !1, null, "542d1b3a", null)),
      _ = v.exports,
      b = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n(
          "div",
          [
            n("div", { staticClass: "login" }, [
              n("div", { staticClass: "switchOut" }, [
                n("div", { staticClass: "switch" }, [
                  n(
                    "a",
                    {
                      directives: [
                        {
                          name: "show",
                          rawName: "v-show",
                          value: 0 === (t.pop + "").indexOf("1"),
                          expression: "(pop + '').indexOf('1') === 0",
                        },
                      ],
                      attrs: { href: "#" },
                      on: {
                        click: function (e) {
                          t.pop = 2;
                        },
                      },
                    },
                    [n("img", { attrs: { src: "http://img62.ddimg.cn/upload_img/00862/web/pass-1628497953.png" } })],
                  ),
                  n(
                    "a",
                    {
                      directives: [
                        {
                          name: "show",
                          rawName: "v-show",
                          value: 0 === (t.pop + "").indexOf("2"),
                          expression: "(pop + '').indexOf('2') === 0",
                        },
                      ],
                      attrs: { href: "#" },
                      on: {
                        click: function (e) {
                          t.pop = 1;
                        },
                      },
                    },
                    [n("img", { attrs: { src: "http://img60.ddimg.cn/upload_img/00862/web/code-1628497980.png" } })],
                  ),
                ]),
              ]),
              n(
                "div",
                {
                  directives: [
                    {
                      name: "show",
                      rawName: "v-show",
                      value: 0 === (t.pop + "").indexOf("1"),
                      expression: "(pop + '').indexOf('1') === 0",
                    },
                  ],
                  staticClass: "code",
                },
                [
                  n("h3", [t._v("扫码登录")]),
                  1 == t.pop || 11 == t.pop
                    ? n("div", { staticClass: "s1" }, [
                        n("div", [
                          n("img", { attrs: { src: t.qrcodeUrl } }),
                          n(
                            "div",
                            {
                              directives: [
                                { name: "show", rawName: "v-show", value: 11 == t.pop, expression: "pop == 11" },
                              ],
                              staticClass: "invalid",
                            },
                            [
                              n("h4", [t._v("二维码已失效")]),
                              n(
                                "a",
                                {
                                  on: {
                                    click: function (e) {
                                      t.pop = 1;
                                    },
                                  },
                                },
                                [t._v("点击刷新")],
                              ),
                            ],
                          ),
                        ]),
                        t._m(0),
                      ])
                    : t._e(),
                  12 == t.pop
                    ? n("div", { staticClass: "s2" }, [
                        n("img", {
                          attrs: { src: "http://img61.ddimg.cn/upload_img/00873/web/tel_modle-1628823057.png" },
                        }),
                        n("h4", [t._v("扫描成功!")]),
                        n("h5", [t._v("请在手机上确认登录")]),
                        n(
                          "a",
                          {
                            on: {
                              click: function (e) {
                                t.pop = 11;
                              },
                            },
                          },
                          [t._v("返回二维码登录")],
                        ),
                      ])
                    : t._e(),
                ],
              ),
              n(
                "div",
                {
                  directives: [
                    {
                      name: "show",
                      rawName: "v-show",
                      value: 0 === (t.pop + "").indexOf("2"),
                      expression: "(pop + '').indexOf('2') === 0",
                    },
                  ],
                  staticClass: "pass",
                },
                [
                  n("h3", [
                    n(
                      "a",
                      {
                        class: { on: 2 == t.pop },
                        attrs: { href: "#" },
                        on: {
                          click: function (e) {
                            t.pop = 2;
                          },
                        },
                      },
                      [t._v("密码登录")],
                    ),
                    n("i"),
                    n(
                      "a",
                      {
                        class: { on: 21 == t.pop },
                        attrs: { href: "#" },
                        on: {
                          click: function (e) {
                            t.pop = 21;
                          },
                        },
                      },
                      [t._v("验证码登录")],
                    ),
                  ]),
                  2 == t.pop
                    ? n(
                        "div",
                        { staticClass: "form1" },
                        [
                          n("inputs", {
                            staticClass: "mt38",
                            attrs: { placeholder: "手机号/昵称/邮箱" },
                            model: {
                              value: t.loginForm.username,
                              callback: function (e) {
                                t.$set(t.loginForm, "username", e);
                              },
                              expression: "loginForm.username",
                            },
                          }),
                          n("inputs", {
                            staticClass: "mt22",
                            attrs: { type: "password", placeholder: "密码" },
                            on: { cr: t.slideVerify },
                            model: {
                              value: t.loginForm.password,
                              callback: function (e) {
                                t.$set(t.loginForm, "password", e);
                              },
                              expression: "loginForm.password",
                            },
                          }),
                          n(
                            "div",
                            {
                              directives: [
                                { name: "show", rawName: "v-show", value: t.errorMsg, expression: "errorMsg" },
                              ],
                              staticClass: "error",
                            },
                            [n("i", { staticClass: "iconfont" }), t._v(t._s(t.errorMsg) + " ")],
                          ),
                          n("agreement"),
                          n("a", { staticClass: "btn", attrs: { href: "#" }, on: { click: t.slideVerify } }, [
                            t._v("登录"),
                          ]),
                          n("div", { staticClass: "other" }, [
                            n("a", { attrs: { href: "#" }, on: { click: t.toRegister } }, [t._v("立即注册")]),
                            n("i"),
                            n(
                              "a",
                              { attrs: { target: "_blank", href: "https://safe.dangdang.com/find_password.php" } },
                              [t._v("忘记密码")],
                            ),
                          ]),
                        ],
                        1,
                      )
                    : t._e(),
                  21 == t.pop
                    ? n(
                        "div",
                        { staticClass: "form1" },
                        [
                          n("inputs", {
                            staticClass: "mt38",
                            attrs: { placeholder: "手机号" },
                            model: {
                              value: t.codeForm.mobile_phone,
                              callback: function (e) {
                                t.$set(t.codeForm, "mobile_phone", e);
                              },
                              expression: "codeForm.mobile_phone",
                            },
                          }),
                          n(
                            "div",
                            { staticClass: "mt22" },
                            [
                              n("inputc", {
                                ref: "inputC",
                                attrs: { placeholder: "验证码", phone: t.codeForm.mobile_phone },
                                on: {
                                  cr: t.codeLogin,
                                  updateErrorMsg: function (e) {
                                    t.errorMsg = e;
                                  },
                                },
                                model: {
                                  value: t.codeForm.vcode,
                                  callback: function (e) {
                                    t.$set(t.codeForm, "vcode", e);
                                  },
                                  expression: "codeForm.vcode",
                                },
                              }),
                            ],
                            1,
                          ),
                          n(
                            "div",
                            {
                              directives: [
                                { name: "show", rawName: "v-show", value: t.errorMsg, expression: "errorMsg" },
                              ],
                              staticClass: "error",
                            },
                            [n("i", { staticClass: "iconfont" }), t._v(t._s(t.errorMsg) + " ")],
                          ),
                          n("agreement"),
                          n("a", { staticClass: "btn", attrs: { href: "#" }, on: { click: t.codeLogin } }, [
                            t._v("登录"),
                          ]),
                          n("div", { staticClass: "other" }, [
                            n("a", { attrs: { href: "#" }, on: { click: t.toRegister } }, [t._v("立即注册")]),
                            n("i"),
                            n(
                              "a",
                              { attrs: { target: "_blank", href: "https://safe.dangdang.com/find_password.php" } },
                              [t._v("忘记密码")],
                            ),
                          ]),
                        ],
                        1,
                      )
                    : t._e(),
                ],
              ),
            ]),
            t.slideVerifyShow
              ? n("slideVerify", {
                  on: {
                    success: t.slideVerifySuccess,
                    fail: function () {},
                    close: function () {
                      t.slideVerifyShow = !1;
                    },
                  },
                })
              : t._e(),
          ],
          1,
        );
      },
      w = [
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("h6", [
            t._v(" 打开"),
            n("a", { attrs: { href: "https://t.dangdang.com/20130220_ydmr", target: "_blank" } }, [t._v("手机当当")]),
            t._v(" 扫一扫登录 "),
          ]);
        },
      ],
      y = n("c7eb"),
      k = n("1da1"),
      C =
        (n("00b4"),
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", { staticClass: "inputs", class: { on: t.foc || t.value } }, [
            n("div", { staticClass: "l" }, [
              n("label", { on: { click: t.labelClick } }, [t._v(t._s(t.placeholder))]),
              n("input", {
                ref: "inp",
                attrs: { type: t.type_, autofocus: "autofocus" },
                domProps: { value: t.value },
                on: {
                  input: t.handle,
                  change: t.handlChange,
                  focus: function (e) {
                    t.foc = !0;
                  },
                  blur: function (e) {
                    t.foc = !1;
                  },
                  keyup: function (e) {
                    return !e.type.indexOf("key") && t._k(e.keyCode, "enter", 13, e.key, "Enter")
                      ? null
                      : t.cr.apply(null, arguments);
                  },
                },
              }),
            ]),
            n(
              "div",
              { staticClass: "r" },
              [
                n(
                  "i",
                  {
                    directives: [{ name: "show", rawName: "v-show", value: t.value, expression: "value" }],
                    staticClass: "iconfont clear",
                    on: { click: t.clear },
                  },
                  [t._v("")],
                ),
                "password" == t.type
                  ? [
                      "password" == t.type_
                        ? n(
                            "i",
                            {
                              staticClass: "iconfont eye",
                              on: {
                                click: function (e) {
                                  t.type_ = "text";
                                },
                              },
                            },
                            [t._v("")],
                          )
                        : t._e(),
                      "text" == t.type_
                        ? n(
                            "i",
                            {
                              staticClass: "iconfont eye",
                              on: {
                                click: function (e) {
                                  t.type_ = "password";
                                },
                              },
                            },
                            [t._v("")],
                          )
                        : t._e(),
                    ]
                  : t._e(),
              ],
              2,
            ),
          ]);
        }),
      x = [],
      S = {
        props: {
          type: { type: String, default: "text" },
          placeholder: { type: String, default: "" },
          value: { type: String },
        },
        data: function () {
          return { type_: "", foc: !1 };
        },
        mounted: function () {
          this.type_ = this.type;
        },
        methods: {
          handle: function (t) {
            this.$emit("input", t.target.value);
          },
          handlChange: function (t) {
            this.$emit("change", t.target.value);
          },
          clear: function () {
            this.$emit("input", "");
          },
          labelClick: function () {
            this.$refs.inp.focus();
          },
          cr: function (t) {
            this.$emit("cr", t);
          },
        },
      },
      j = S,
      M = (n("49d7"), Object(i["a"])(j, C, x, !1, null, "5aeb0eae", null)),
      O = M.exports,
      E = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n(
          "div",
          [
            n("div", { staticClass: "inputc", class: { on: t.foc || t.value } }, [
              n("div", { staticClass: "l" }, [
                n("label", { on: { click: t.labelClick } }, [t._v(t._s(t.placeholder))]),
                n("input", {
                  ref: "inp",
                  attrs: { type: t.type },
                  domProps: { value: t.value },
                  on: {
                    input: t.handle,
                    focus: function (e) {
                      t.foc = !0;
                    },
                    blur: function (e) {
                      t.foc = !1;
                    },
                    keyup: function (e) {
                      return !e.type.indexOf("key") && t._k(e.keyCode, "enter", 13, e.key, "Enter")
                        ? null
                        : t.cr.apply(null, arguments);
                    },
                  },
                }),
              ]),
              n("div", { staticClass: "r" }, [
                120 == t.second
                  ? n("a", { attrs: { href: "#" }, on: { click: t.slideVerifyIsShow } }, [t._v(" 发送验证码 ")])
                  : n("span", [t._v(t._s(t.second) + "S后重新发送")]),
              ]),
            ]),
            t.slideVerifyShow
              ? n("slideVerify", {
                  on: {
                    success: t.slideVerifySuccess,
                    fail: function () {},
                    close: function () {
                      t.slideVerifyShow = !1;
                    },
                  },
                })
              : t._e(),
          ],
          1,
        );
      },
      F = [],
      I = (n("d3b7"), n("a15b"), n("d81d"), n("4e82"), n("b64b"), n("bc3a")),
      P = n.n(I),
      $ = n("f2e8"),
      T = n.n($),
      V = n("4328"),
      N = n.n(V),
      q = n("852e"),
      A = n.n(q),
      R = n("2f62");
    a["a"].use(R["a"]);
    var B = 10,
      D = new R["a"].Store({
        state: { rankey: "", requestId: "" },
        mutations: {
          setRankey: function (t, e) {
            t.rankey = e;
          },
          setRequestId: function (t, e) {
            t.requestId = e;
          },
        },
        actions: {
          setRankey: function (t) {
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (!(B < 1)) {
                          e.next = 2;
                          break;
                        }
                        return e.abrupt("return", !1);
                      case 2:
                        return ((e.next = 4), X("/api/customer/loginapi/getRankey"));
                      case 4:
                        ((n = e.sent),
                          (a = n.errorCode),
                          (r = n.requestId),
                          (s = n.rankey),
                          0 == a
                            ? (console.log("rankey+requestId:", s, r),
                              t.commit("setRankey", s),
                              t.commit("setRequestId", r),
                              (B = 10))
                            : (B--, t.dispatch("setRankey")));
                      case 9:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
        },
        modules: {},
      }),
      z = (n("25f0"), n("3452")),
      H = n.n(z),
      U = H.a.enc.Utf8.parse("0102030405060708"),
      Y = function (t, e) {
        e = H.a.enc.Utf8.parse(e);
        var n = H.a.enc.Utf8.parse(t);
        return H.a.AES.encrypt(n, e, { iv: U }).toString();
      },
      J = function (t) {
        return H.a.MD5(t).toString();
      },
      L = function (t) {
        var e = H.a.enc.Base64.parse(t),
          n = e.toString(H.a.enc.Utf8);
        return n;
      };
    window.axiosmq = [];
    var W = P.a.CancelToken,
      K = function (t, e) {
        return new Promise(function (n) {
          T()(t + "?" + N.a.stringify(e), { param: "jsoncallback" }, function (t, e) {
            n(e);
          });
        });
      },
      X = (function () {
        var t = Object(k["a"])(
          Object(y["a"])().mark(function t(e, n, a) {
            var r;
            return Object(y["a"])().wrap(function (t) {
              while (1)
                switch ((t.prev = t.next)) {
                  case 0:
                    return (
                      (n = Q(n)),
                      (t.next = 3),
                      P.a.post(e, N.a.stringify(n), {
                        params: a,
                        headers: { "Content-Type": "application/x-www-form-urlencoded" },
                        cancelToken: new W(function (t) {
                          window.axiosmq.push(t);
                        }),
                      })
                    );
                  case 3:
                    return ((r = t.sent), t.abrupt("return", r.data));
                  case 5:
                  case "end":
                    return t.stop();
                }
            }, t);
          }),
        );
        return function (e, n, a) {
          return t.apply(this, arguments);
        };
      })();
    function G() {
      var t = "DDClick521",
        e = new Date(),
        n = e.getFullYear() + "",
        a = e.getMonth() + 1;
      a < 10 && (a = "0" + a);
      var r = e.getDate();
      r < 10 && (r = "0" + r);
      var s = e.getHours();
      s < 10 && (s = "0" + s);
      var i = e.getMinutes();
      i < 10 && (i = "0" + i);
      var o = e.getSeconds();
      o < 10 && (o = "0" + o);
      var c = "00" + e.getMilliseconds();
      c = c.substr(c.length - 3, 3);
      var l = Math.floor(1e5 + 9e5 * Math.random()),
        u = Math.floor(1e5 + 9e5 * Math.random()),
        d = n + a + r + s + i + o + c + l + u + t,
        p = J(d),
        h = function (t) {
          var e = function (t, e) {
              return new Array(e + 1).join(t);
            },
            n = parseInt(t.substr(0, 8), 16),
            a = String(n).substr(0, 6),
            r = a.length;
          return (r < 6 && (a += e("0", Math.abs(6 - r))), a);
        };
      return ((p = h(p)), n + a + r + s + i + o + c + p + l + u);
    }
    function Q(t) {
      var e = A.a.get("__permanent_id") || "";
      e || ((e = G()), A.a.set("__permanent_id", e, { expires: 1, path: "/", domain: ".dangdang.com" }));
      var n = { t: new Date().getTime(), ct: "pc", permanent_id: e, requestId: D.state.requestId };
      n = Object.assign(n, t);
      var a = {};
      Object.keys(n)
        .sort()
        .map(function (t) {
          (("sign" != t && n[t]) || 0 === n[t]) && (a[t] = n[t]);
        });
      var r = N.a.stringify(a);
      return ((r = decodeURIComponent(r)), (r = J(r)), (r = Y(r, D.state.rankey)), (n.sign = r), n);
    }
    var Z = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n("div", { staticClass: "slideVerify", on: { mousemove: t.mousemove, mouseup: t.mouseup } }, [
          n("div", { staticClass: "sliderModel" }, [
            n("div", { staticClass: "title" }, [
              t._m(0),
              n("a", { staticClass: "iconfont", attrs: { href: "#", title: "关闭安全验证" }, on: { click: t.close } }, [
                t._v(""),
              ]),
            ]),
            n("div", { staticClass: "con" }, [
              n("div", { staticClass: "imgWrap", attrs: { id: "imgWrap" } }, [
                n(
                  "a",
                  {
                    staticClass: "iconfont",
                    attrs: { id: "sliderRefresh", href: "#", title: "刷新验证码" },
                    on: { click: t.refresh },
                  },
                  [t._v("  ")],
                ),
                n("img", { staticClass: "img", attrs: { src: t.json.bgImg, id: "bgImg" } }),
                n("img", {
                  staticClass: "simg",
                  style: {
                    left: t.simgStyle.left + "px",
                    height: t.simgStyle.height + "px",
                    top: t.simgStyle.top + "px",
                  },
                  attrs: { src: t.json.slideImg, id: "simg" },
                }),
                t.verifyed
                  ? n("div", { staticClass: "showMessage", class: { err: "验证成功" != t.verifyed } }, [
                      t._v(" " + t._s(t.verifyed) + " "),
                    ])
                  : t._e(),
              ]),
              n("div", { staticClass: "sliderBox" }, [
                n("div", { staticClass: "sliderF", attrs: { id: "slider" } }),
                n("div", { staticClass: "sliderA", style: { width: t.left + "px" } }),
                n("div", {
                  staticClass: "sliderS",
                  style: { transform: "translateX(" + t.left + "px)" },
                  attrs: { id: "sliderBtn" },
                  on: { mousedown: t.mousedown },
                }),
              ]),
            ]),
          ]),
        ]);
      },
      tt = [
        function () {
          var t = this,
            e = t.$createElement,
            n = t._self._c || e;
          return n("div", [
            n("span", [t._v("安全验证")]),
            n("span", [t._v("请用键盘左右键横向滑动验证码进行安全验证")]),
          ]);
        },
      ],
      et =
        (n("e9c4"),
        {
          props: {},
          data: function () {
            return { isMousedown: !1, preEvent: "", left: 0, startTime: 0, json: {}, verifying: !1, verifyed: "" };
          },
          computed: {
            simgStyle: function () {
              return { left: this.left, height: 175 * this.json.heightRatio, top: 175 * this.json.y };
            },
          },
          mounted: function () {
            this.load();
            var t = this;
            ((document.onkeydown = function (e) {
              var n = e || window.event;
              switch (n.keyCode) {
                case 37:
                case 100:
                  ((t.left -= 10), (t.startTime = new Date().getTime()));
                  break;
                case 38:
                case 104:
                  break;
                case 39:
                case 102:
                  ((t.left += 10), (t.startTime = new Date().getTime()));
                  break;
                case 40:
                case 98:
                  break;
                default:
                  console.log("请按上下左右键");
                  break;
              }
            }),
              (document.onkeyup = function (e) {
                var n = e || window.event;
                switch (n.keyCode) {
                  case 37:
                  case 100:
                    t.verify();
                    break;
                  case 38:
                  case 104:
                    break;
                  case 39:
                  case 102:
                    t.verify();
                    break;
                  case 40:
                  case 98:
                    break;
                  default:
                    console.log("请按上下左右键");
                    break;
                }
              }));
          },
          methods: {
            mousedown: function () {
              ((this.isMousedown = !0), (this.startTime = new Date().getTime()));
            },
            mouseup: function () {
              1 == this.isMousedown && ((this.isMousedown = !1), this.verify());
            },
            mousemove: function (t) {
              if (this.isMousedown) {
                var e = t.movementX || t.screenX - this.preEvent.screenX;
                ((this.left += e), this.left < 0 && (this.left = 0), this.left > 300 && (this.left = 300));
              }
              this.preEvent = t;
            },
            close: function () {
              this.$emit("close");
            },
            refresh: function () {
              ((this.isMousedown = !1),
                (this.preEvent = ""),
                (this.left = 0),
                (this.startTime = 0),
                (this.verifyed = ""),
                this.load());
            },
            load: function () {
              var t = this;
              return Object(k["a"])(
                Object(y["a"])().mark(function e() {
                  var n, a, r, s, i;
                  return Object(y["a"])().wrap(function (e) {
                    while (1)
                      switch ((e.prev = e.next)) {
                        case 0:
                          return (
                            (n = { situation: "login" }),
                            (e.next = 3),
                            X("/api/customer/loginapi/getSlidingVerifyCode", n, "")
                          );
                        case 3:
                          ((a = e.sent),
                            (r = a.errorCode),
                            (s = a.data),
                            (i = a.errorMsg),
                            0 == r ? (t.json = s) : (t.verifyed = i));
                        case 8:
                        case "end":
                          return e.stop();
                      }
                  }, e);
                }),
              )();
            },
            verify: function () {
              var t = this;
              return Object(k["a"])(
                Object(y["a"])().mark(function e() {
                  var n, a;
                  return Object(y["a"])().wrap(function (e) {
                    while (1)
                      switch ((e.prev = e.next)) {
                        case 0:
                          if (!t.verifying) {
                            e.next = 2;
                            break;
                          }
                          return e.abrupt("return", !1);
                        case 2:
                          return (
                            (t.verifying = !0),
                            (n = {
                              situation: "login",
                              verifyToken: t.json.token,
                              slide_cost_time: new Date().getTime() - t.startTime,
                              need_new_verifydata: 0,
                              point_json: Y(JSON.stringify({ x: t.left / 350, y: t.json.y }), t.json.encryptKey),
                            }),
                            (e.next = 6),
                            X("/api/customer/loginapi/checkSlidingVerifyCode", n)
                          );
                        case 6:
                          ((a = e.sent),
                            0 == a.errorCode
                              ? ((t.verifyed = "验证成功"),
                                setTimeout(function () {
                                  t.$emit("success", { token: t.json.token, check_code: a.data.checkCode });
                                }, 1e3))
                              : ((t.verifyed = "验证失败"),
                                setTimeout(function () {
                                  t.refresh();
                                }, 1e3),
                                t.$emit("fail")),
                            (t.verifying = !1));
                        case 9:
                        case "end":
                          return e.stop();
                      }
                  }, e);
                }),
              )();
            },
          },
        }),
      nt = et,
      at = (n("e88f"), Object(i["a"])(nt, Z, tt, !1, null, "72dfa45e", null)),
      rt = at.exports,
      st = n("2a95"),
      it = function (t, e) {
        var n = new st["a"](t);
        return new Promise(function (t) {
          n.validate(e, function (e) {
            t(e);
          });
        });
      },
      ot = {
        props: {
          type: { type: String, default: "text" },
          placeholder: { type: String, default: "" },
          phone: { type: String, default: "" },
          value: { type: String },
          verify_type: { type: String, default: "7" },
          errorMsg: { type: String, default: "" },
        },
        components: { slideVerify: rt },
        emits: ["updateErrorMsg"],
        inject: [
          "captchaIns",
          "getVerifyStatus",
          "setVerifyStatus",
          "setYidunStatus",
          "getPolicyStatus",
          "setPolicyStatus",
        ],
        data: function () {
          return {
            val: "",
            second: "120",
            slideVerifyShow: !1,
            sendForm: {
              verify_type: this.verify_type,
              effective_time: 5,
              custid: 0,
              mobile_phone: "",
              max_send_time: 5,
              token: "",
              check_code: "",
              check_code_type: "1",
              time_unit: "m",
            },
            foc: !1,
          };
        },
        methods: {
          handle: function (t) {
            this.$emit("input", t.target.value);
          },
          slideVerifyIsShow: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s, i, o, c, l, u, d, p, h, f;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (120 == t.second && "手机号已经被注册" != t.errorMsg) {
                          e.next = 2;
                          break;
                        }
                        return e.abrupt("return", !1);
                      case 2:
                        if (!t.getPolicyStatus()) {
                          e.next = 6;
                          break;
                        }
                        (t.$emit("updateErrorMsg", ""), (e.next = 8));
                        break;
                      case 6:
                        return (t.$emit("updateErrorMsg", "请阅读并同意协议"), e.abrupt("return"));
                      case 8:
                        return (
                          (t.sendForm.mobile_phone = t.phone),
                          (e.next = 11),
                          it(
                            {
                              mobile_phone: [
                                { required: !0, pattern: /^[1]([3-9])[0-9]{9}$/, message: "请输入正确的手机号" },
                              ],
                            },
                            t.sendForm,
                          )
                        );
                      case 11:
                        if (((n = e.sent), !(n && n.length > 0))) {
                          e.next = 15;
                          break;
                        }
                        return (t.$emit("updateErrorMsg", n[0].message), e.abrupt("return", !1));
                      case 15:
                        if (7 != t.verify_type) {
                          e.next = 31;
                          break;
                        }
                        return (
                          (e.next = 18),
                          X("/api/customer/loginapi/verifyMobilePhone", { mobile_phone: t.phone })
                        );
                      case 18:
                        if (
                          ((a = e.sent),
                          (r = a.errorCode),
                          (s = a.if_exist),
                          (i = a.statusCode),
                          (o = a.errorMsg),
                          0 != r || s)
                        ) {
                          e.next = 28;
                          break;
                        }
                        return (t.$emit("updateErrorMsg", "手机号还没有注册，请注册后再登录"), e.abrupt("return", !1));
                      case 28:
                        if (1 != r || 0 == i) {
                          e.next = 31;
                          break;
                        }
                        return (t.$emit("updateErrorMsg", o), e.abrupt("return", !1));
                      case 31:
                        if (5 != t.verify_type) {
                          e.next = 40;
                          break;
                        }
                        return (
                          (e.next = 34),
                          X("/api/customer/loginapi/verifyMobilePhone", { mobile_phone: t.phone })
                        );
                      case 34:
                        if (((c = e.sent), (l = c.errorCode), (u = c.if_exist), 0 != l || !u)) {
                          e.next = 40;
                          break;
                        }
                        return (t.$emit("updateErrorMsg", "手机号已经被注册"), e.abrupt("return", !1));
                      case 40:
                        return (t.$emit("updateErrorMsg", ""), (e.next = 43), X("/api/customer/loginapi/isShowSlide"));
                      case 43:
                        ((d = e.sent),
                          (p = d.showSlide),
                          (h = d.errorCode),
                          0 == h &&
                            (1 == p
                              ? "undefined" === typeof window.hidebar
                                ? (t.slideVerifyShow = !0)
                                : ((f = t.captchaIns()),
                                  f &&
                                    (t.getVerifyStatus() && (f.refresh(), t.setVerifyStatus(!1)), t.setYidunStatus(!0)))
                              : t.send()));
                      case 47:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          slideVerifySuccess: function (t) {
            ((this.slideVerifyShow = !1),
              (this.sendForm.token = t.token),
              (this.sendForm.check_code = t.check_code),
              this.send());
          },
          send: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return (
                          "undefined" !== typeof window.hidebar
                            ? (t.sendForm.check_code_type = 2)
                            : (t.sendForm.check_code_type = 1),
                          (e.next = 3),
                          X("/api/customer/loginapi/sendSmsCode", t.sendForm)
                        );
                      case 3:
                        ((n = e.sent),
                          (a = n.errorCode),
                          (r = n.statusCode),
                          0 == a
                            ? (s = setInterval(function () {
                                ((t.second -= 1), t.second <= 1 && (clearInterval(s), (t.second = 120)));
                              }, 1e3))
                            : (1 == a && -1 == r) || (1 == a && -2 == r)
                              ? t.$emit("updateErrorMsg", "验证码发送过于频繁，明天再来吧")
                              : 1 == a && -7 == r
                                ? t.$emit("updateErrorMsg", "120秒内只能发送一次验证码")
                                : t.$emit("updateErrorMsg", "出错啦，请重试"));
                      case 7:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          labelClick: function () {
            this.$refs.inp.focus();
          },
          captchaSuccess: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            ((this.sendForm.check_code = t), this.send());
          },
          cr: function (t) {
            this.$emit("cr", t);
          },
        },
      },
      ct = ot,
      lt = (n("d9ed"), Object(i["a"])(ct, E, F, !1, null, "7193d07f", null)),
      ut = lt.exports,
      dt = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n(
          "div",
          { staticClass: "agreement", class: { "error-status": t.errorStatus }, on: { click: t.changePolicyStatus } },
          [
            n("input", {
              staticClass: "iconfont radio",
              class: { checked: !t.status },
              attrs: { type: "radio", title: "同意用户协议、隐私政策选择框" },
              on: {
                keyup: function (e) {
                  return !e.type.indexOf("key") && t._k(e.keyCode, "enter", 13, e.key, "Enter")
                    ? null
                    : (e.stopPropagation(), e.preventDefault(), t.changePolicyStatus.apply(null, arguments));
                },
              },
            }),
            t._v(" 同意 "),
            n(
              "a",
              {
                attrs: { target: "_blank", href: "https://help.dangdang.com/details/page254" },
                on: {
                  click: function (e) {
                    return (e.stopPropagation(), t.emptyFn.apply(null, arguments));
                  },
                },
              },
              [t._v("用户协议、")],
            ),
            n(
              "a",
              {
                attrs: { target: "_blank", href: "https://help.dangdang.com/details/page258" },
                on: {
                  click: function (e) {
                    return (e.stopPropagation(), t.emptyFn.apply(null, arguments));
                  },
                },
              },
              [t._v("隐私政策")],
            ),
          ],
        );
      },
      pt = [],
      ht = {
        name: "loginAgreementa",
        inject: ["getPolicyStatus", "setPolicyStatus"],
        props: { errorStatus: { type: Boolean, default: !0 } },
        data: function () {
          return { status: !1 };
        },
        mounted: function () {
          this.status = this.getPolicyStatus();
        },
        methods: {
          changePolicyStatus: function () {
            (this.status ? (this.status = !1) : (this.status = !0), this.setPolicyStatus(this.status));
          },
          emptyFn: function () {},
        },
      },
      ft = ht,
      gt = (n("8ffc"), Object(i["a"])(ft, dt, pt, !1, null, "551b3d6e", null)),
      mt = gt.exports,
      vt = (n("466d"), navigator.userAgent),
      _t = navigator.platform,
      bt = {},
      wt = {},
      yt = vt.match(/Web[kK]it[\\/]{0,1}([\d.]+)/),
      kt = vt.match(/(Android);?[\s\\/]+([\d.]+)?/),
      Ct = !!vt.match(/\(Macintosh\\; Intel /),
      xt = vt.match(/(iPad).*OS\s([\d_]+)/),
      St = vt.match(/(iPod)(.*OS\s([\d_]+))?/),
      jt = !xt && vt.match(/(iPhone\sOS)\s([\d_]+)/),
      Mt = vt.match(/(webOS|hpwOS)[\s\\/]([\d.]+)/),
      Ot = /Win\d{2}|Windows/.test(_t),
      Et = vt.match(/Windows Phone ([\d.]+)/),
      Ft = Mt && vt.match(/TouchPad/),
      It = vt.match(/Kindle\/([\d.]+)/),
      Pt = vt.match(/Silk\/([\d._]+)/),
      $t = vt.match(/(BlackBerry).*Version\/([\d.]+)/),
      Tt = vt.match(/(BB10).*Version\/([\d.]+)/),
      Vt = vt.match(/(RIM\sTablet\sOS)\s([\d.]+)/),
      Nt = vt.match(/PlayBook/),
      qt = vt.match(/Chrome\/([\d.]+)/) || vt.match(/CriOS\/([\d.]+)/),
      At = vt.match(/Firefox\/([\d.]+)/),
      Rt = vt.match(/\((?:Mobile|Tablet); rv:([\d.]+)\).*Firefox\/[\d.]+/),
      Bt = vt.match(/MSIE\s([\d.]+)/) || vt.match(/Trident\/[\d](?=[^\\?]+).*rv:([0-9.].)/),
      Dt = !qt && vt.match(/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/),
      zt = Dt || vt.match(/Version\/([\d.]+)([^S](Safari)|[^M]*(Mobile)[^S]*(Safari))/);
    ((wt.webkit = !!yt) && (wt.version = yt[1]),
      kt && ((bt.android = !0), (bt.version = kt[2])),
      jt && !St && ((bt.ios = bt.iphone = !0), (bt.version = jt[2].replace(/_/g, "."))),
      xt && ((bt.ios = bt.ipad = !0), (bt.version = xt[2].replace(/_/g, "."))),
      St && ((bt.ios = bt.ipod = !0), (bt.version = St[3] ? St[3].replace(/_/g, ".") : null)),
      Et && ((bt.wp = !0), (bt.version = Et[1])),
      Mt && ((bt.webos = !0), (bt.version = Mt[2])),
      Ft && (bt.touchpad = !0),
      $t && ((bt.blackberry = !0), (bt.version = $t[2])),
      Tt && ((bt.bb10 = !0), (bt.version = Tt[2])),
      Vt && ((bt.rimtabletos = !0), (bt.version = Vt[2])),
      Nt && (wt.playbook = !0),
      It && ((bt.kindle = !0), (bt.version = It[1])),
      Pt && ((wt.silk = !0), (wt.version = Pt[1])),
      !Pt && bt.android && vt.match(/Kindle Fire/) && (wt.silk = !0),
      qt && ((wt.chrome = !0), (wt.version = qt[1])),
      At && ((wt.firefox = !0), (wt.version = At[1])),
      Rt && ((bt.firefoxos = !0), (bt.version = Rt[1])),
      Bt && ((wt.ie = !0), (wt.version = Bt[1])),
      zt && (Ct || bt.ios || Ot) && ((wt.safari = !0), bt.ios || (wt.version = zt[1])),
      Dt && (wt.webview = !0),
      (bt.tablet = !!(
        xt ||
        Nt ||
        (kt && !vt.match(/Mobile/)) ||
        (At && vt.match(/Tablet/)) ||
        (Bt && !vt.match(/Phone/) && vt.match(/Touch/))
      )),
      (bt.phone = !(
        bt.tablet ||
        bt.ipod ||
        !(
          kt ||
          jt ||
          Mt ||
          $t ||
          Tt ||
          (qt && vt.match(/Android/)) ||
          (qt && vt.match(/CriOS\/([\d.]+)/)) ||
          (At && vt.match(/Mobile/)) ||
          (Bt && vt.match(/Touch/))
        )
      )));
    var Ht = {
        name: "login",
        components: { inputs: O, inputc: ut, slideVerify: rt, agreement: mt },
        emits: ["tab"],
        inject: ["captchaIns", "getVerifyStatus", "setVerifyStatus", "setYidunStatus", "getPolicyStatus"],
        data: function () {
          return {
            pop: 2,
            slideVerifyShow: !1,
            qrcodeUrl: "",
            timer: "",
            loginForm: { username: "", password: "", autokey: "off", token: "", check_code: "", check_code_type: "1" },
            errorMsg: "",
            codeForm: { mobile_phone: "", vcode: "", autokey: "off" },
          };
        },
        computed: {
          returnurl: function () {
            var t = this.$route.query.returnurl;
            return (t && wt.firefox && (t = t.replace("http://", "https://")), t || "https://www.dangdang.com");
          },
        },
        mounted: function () {},
        beforeUnmount: function () {
          (clearInterval(this.timer), (this.timer = null));
        },
        methods: {
          toRegister: function () {
            this.$emit("tab", 2);
          },
          qrcodeRefresh: function () {
            this.qrcodeUrl = "/p/get_qrcode.php?t=".concat(new Date().getTime());
          },
          qrcodeAuth: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        (clearInterval(t.timer),
                          (t.timer = setInterval(
                            Object(k["a"])(
                              Object(y["a"])().mark(function e() {
                                var n;
                                return Object(y["a"])().wrap(function (e) {
                                  while (1)
                                    switch ((e.prev = e.next)) {
                                      case 0:
                                        return ((e.next = 2), K("/p/qrcode_auth.php"));
                                      case 2:
                                        ((n = e.sent),
                                          n && 1002 == n.returnval
                                            ? (t.pop = 12)
                                            : n && 1003 == n.returnval
                                              ? (clearInterval(t.timer),
                                                setTimeout(function () {
                                                  window.location.href = t.returnurl;
                                                }, 200))
                                              : n && 1004 == n.returnval && /^1/.test(t.pop) && (t.pop = 11));
                                      case 4:
                                      case "end":
                                        return e.stop();
                                    }
                                }, e);
                              }),
                            ),
                            1e3,
                          )));
                      case 2:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          slideVerifySuccess: function (t) {
            ((this.slideVerifyShow = !1),
              (this.loginForm.token = t.token),
              (this.loginForm.check_code = t.check_code),
              this.login());
          },
          slideVerify: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s, i;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (!t.getPolicyStatus()) {
                          e.next = 4;
                          break;
                        }
                        ((t.errorMsg = ""), (e.next = 6));
                        break;
                      case 4:
                        return ((t.errorMsg = "请阅读并同意协议"), e.abrupt("return"));
                      case 6:
                        return (
                          (e.next = 8),
                          it({ username: { required: !0 }, password: { required: !0 } }, t.loginForm)
                        );
                      case 8:
                        if (((n = e.sent), !(n && n.length > 0))) {
                          e.next = 12;
                          break;
                        }
                        return ((t.errorMsg = "请输入用户名和密码"), e.abrupt("return", !1));
                      case 12:
                        return ((t.errorMsg = ""), (e.next = 15), X("/api/customer/loginapi/isShowSlide"));
                      case 15:
                        ((a = e.sent),
                          (r = a.showSlide),
                          (s = a.errorCode),
                          0 == s &&
                            (1 == r
                              ? "undefined" === typeof window.hidebar
                                ? (t.slideVerifyShow = !0)
                                : ((i = t.captchaIns()),
                                  i &&
                                    (t.getVerifyStatus() && (i.refresh(), t.setVerifyStatus(!1)), t.setYidunStatus(!0)))
                              : t.login()));
                      case 19:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          login: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s, i, o, c;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return (
                          (t.errorMsg = ""),
                          (n = Object.assign({}, t.loginForm)),
                          (n.password = Y(n.password, L("cXJjb2RlX3BAc3N3MHJkSw=="))),
                          "undefined" !== typeof window.hidebar && (n.check_code_type = 2),
                          (e.next = 6),
                          X("/api/customer/loginapi/accountLogin", n)
                        );
                      case 6:
                        ((a = e.sent),
                          (r = a.errorCode),
                          (s = a.statusCode),
                          (i = a.errorMsg),
                          (o = a.bindMobileFlag),
                          (c = a.pwd_err_left_count),
                          0 == r
                            ? 0 == o
                              ? setTimeout(function () {
                                  window.location.href = t.returnurl;
                                }, 200)
                              : setTimeout(function () {
                                  var e = "https://login.dangdang.com/mobile_bind.php?bind_from=pc";
                                  ((e += "&returnurl=" + t.returnurl), (window.location.href = e));
                                }, 200)
                            : (t.errorMsg =
                                -15 == s || -16 == s || -29 == s
                                  ? i
                                  : c <= 0
                                    ? "您的密码输入错误次数过多，为了保证安全请使用验证码登录"
                                    : "用户名或密码输入错误，请核对后重新输入"));
                      case 13:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          codeLogin: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (!t.getPolicyStatus()) {
                          e.next = 4;
                          break;
                        }
                        ((t.errorMsg = ""), (e.next = 6));
                        break;
                      case 4:
                        return ((t.errorMsg = "请阅读并同意协议"), e.abrupt("return"));
                      case 6:
                        return (
                          (e.next = 8),
                          it(
                            {
                              mobile_phone: [
                                { required: !0, pattern: /^[1]([3-9])[0-9]{9}$/, message: "请输入正确的手机号" },
                              ],
                              vcode: [{ required: !0, pattern: /^\d{6}$/, message: "请输入六位数字验证码" }],
                            },
                            t.codeForm,
                          )
                        );
                      case 8:
                        if (((n = e.sent), !(n && n.length > 0))) {
                          e.next = 13;
                          break;
                        }
                        ((t.errorMsg = n[0].message), (e.next = 20));
                        break;
                      case 13:
                        return (
                          (t.errorMsg = ""),
                          (e.next = 16),
                          X("/api/customer/loginapi/accountSmsLogin", t.codeForm)
                        );
                      case 16:
                        ((a = e.sent),
                          (r = a.errorCode),
                          (s = a.statusCode),
                          0 == r
                            ? setTimeout(function () {
                                window.location.href = t.returnurl;
                              }, 200)
                            : (t.errorMsg =
                                -28 == s ? "您的操作太频繁，请稍后再试" : "验证码输入错误，请核对后重新输入"));
                      case 20:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          captchaSuccess: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            21 === this.pop
              ? this.$refs.inputC && this.$refs.inputC.captchaSuccess(t)
              : ((this.loginForm.check_code = t), this.login());
          },
        },
        watch: {
          pop: {
            handler: function (t) {
              ((this.errorMsg = ""),
                1 == t && (this.qrcodeRefresh(), this.qrcodeAuth()),
                (11 == t || /^2/.test(t)) && clearInterval(this.timer));
            },
            immediate: !0,
          },
        },
      },
      Ut = Ht,
      Yt = (n("2392"), Object(i["a"])(Ut, b, w, !1, null, "0841e785", null)),
      Jt = Yt.exports,
      Lt = function () {
        var t = this,
          e = t.$createElement,
          n = t._self._c || e;
        return n("div", [
          1 == t.pop
            ? n(
                "div",
                { staticClass: "register" },
                [
                  n("h2", [
                    n(
                      "a",
                      {
                        staticClass: "iconfont",
                        attrs: { href: "#" },
                        on: {
                          click: function () {
                            t.$emit("tab", 1);
                          },
                        },
                      },
                      [t._v("")],
                    ),
                    n("span", [t._v("立即注册")]),
                  ]),
                  n("inputs", {
                    staticClass: "mt38",
                    attrs: { placeholder: "手机号" },
                    on: { change: t.handleChange },
                    model: {
                      value: t.regForm.mobilephone,
                      callback: function (e) {
                        t.$set(t.regForm, "mobilephone", e);
                      },
                      expression: "regForm.mobilephone",
                    },
                  }),
                  n(
                    "div",
                    { staticClass: "mt22" },
                    [
                      n("inputc", {
                        ref: "inputC",
                        attrs: { placeholder: "验证码", phone: t.regForm.mobilephone, verify_type: "5" },
                        on: {
                          cr: t.reg,
                          updateErrorMsg: function (e) {
                            t.errorMsg = e;
                          },
                        },
                        model: {
                          value: t.regForm.sms_vcode,
                          callback: function (e) {
                            t.$set(t.regForm, "sms_vcode", e);
                          },
                          expression: "regForm.sms_vcode",
                        },
                      }),
                    ],
                    1,
                  ),
                  n(
                    "div",
                    {
                      directives: [{ name: "show", rawName: "v-show", value: t.errorMsg, expression: "errorMsg" }],
                      staticClass: "error",
                    },
                    [n("i", { staticClass: "iconfont" }), t._v(t._s(t.errorMsg) + " ")],
                  ),
                  n("agreement"),
                  n(
                    "a",
                    {
                      staticClass: "btn",
                      class: { prohibit: 1 == t.loading },
                      attrs: { href: "#" },
                      on: { click: t.reg },
                    },
                    [t._v("同意并注册")],
                  ),
                  n("div", { staticClass: "other" }),
                ],
                1,
              )
            : t._e(),
          2 == t.pop
            ? n(
                "div",
                { staticClass: "success" },
                [
                  n("h2", [t._v("恭喜你，注册成功！")]),
                  n("inputs", {
                    attrs: { placeholder: "设置登录密码 (可跳过)", type: "password" },
                    model: {
                      value: t.password,
                      callback: function (e) {
                        t.password = e;
                      },
                      expression: "password",
                    },
                  }),
                  n(
                    "div",
                    {
                      directives: [{ name: "show", rawName: "v-show", value: t.errorMsg, expression: "errorMsg" }],
                      staticClass: "error",
                    },
                    [n("i", { staticClass: "iconfont" }), t._v(t._s(t.errorMsg) + " ")],
                  ),
                  n("a", { staticClass: "btn", attrs: { href: "#" }, on: { click: t.setPass } }, [t._v("完成")]),
                ],
                1,
              )
            : t._e(),
        ]);
      },
      Wt = [],
      Kt = {
        name: "login",
        components: { inputs: O, inputc: ut, agreement: mt },
        inject: ["getPolicyStatus", "setPolicyStatus"],
        emits: ["tab"],
        data: function () {
          return {
            pop: 1,
            regForm: {
              mobilephone: "",
              registion_type: 1,
              situation: "register",
              verify_type: 5,
              sms_vcode: "",
              change_status_flg: 1,
              registertype: 1,
            },
            loading: !1,
            errorMsg: "",
            password: "",
            custid: "",
          };
        },
        computed: {
          returnurl: function () {
            var t = this.$route.query.returnurl;
            return (t && wt.firefox && (t = t.replace("http://", "https://")), t || "https://www.dangdang.com");
          },
        },
        mounted: function () {},
        methods: {
          handleChange: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s, i;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        return (
                          (n = t.regForm.mobilephone),
                          (e.next = 3),
                          it(
                            {
                              mobilephone: [
                                { required: !0, pattern: /^[1]([3-9])[0-9]{9}$/, message: "请输入正确的手机号" },
                              ],
                            },
                            { mobilephone: n },
                          )
                        );
                      case 3:
                        if (((a = e.sent), !(a && a.length > 0))) {
                          e.next = 9;
                          break;
                        }
                        return ((t.errorMsg = a[0].message), e.abrupt("return", !1));
                      case 9:
                        return (
                          (t.errorMsg = ""),
                          (e.next = 12),
                          X("/api/customer/loginapi/verifyMobilePhone", { mobile_phone: n })
                        );
                      case 12:
                        ((r = e.sent),
                          (s = r.errorCode),
                          (i = r.if_exist),
                          0 == s && i && (t.errorMsg = "手机号已经被注册"));
                      case 16:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          reg: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s, i;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if ("手机号已经被注册" != t.errorMsg) {
                          e.next = 2;
                          break;
                        }
                        return e.abrupt("return", !1);
                      case 2:
                        if (!t.getPolicyStatus()) {
                          e.next = 6;
                          break;
                        }
                        ((t.errorMsg = ""), (e.next = 8));
                        break;
                      case 6:
                        return ((t.errorMsg = "请阅读并同意协议"), e.abrupt("return"));
                      case 8:
                        return (
                          (e.next = 10),
                          it(
                            {
                              mobilephone: [
                                { required: !0, pattern: /^[1]([3-9])[0-9]{9}$/, message: "请输入正确的手机号" },
                              ],
                              sms_vcode: [{ required: !0, pattern: /^\d{6}$/, message: "请输入六位数字验证码" }],
                            },
                            t.regForm,
                          )
                        );
                      case 10:
                        if (((n = e.sent), !(n && n.length > 0))) {
                          e.next = 16;
                          break;
                        }
                        return ((t.errorMsg = n[0].message), e.abrupt("return", !1));
                      case 16:
                        return ((t.loading = !0), (e.next = 19), X("/api/customer/loginapi/custRegister", t.regForm));
                      case 19:
                        ((a = e.sent),
                          (r = a.errorCode),
                          (s = a.statusCode),
                          (i = a.custid),
                          0 == r
                            ? ((t.pop = 2), (t.custid = i))
                            : (t.errorMsg =
                                -3 == s
                                  ? "手机号已经被注册"
                                  : -28 == s
                                    ? "您的操作太频繁，请稍后再试"
                                    : "验证码输入错误，请核对后重新输入"),
                          (t.loading = !1));
                      case 25:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          setPass: function () {
            var t = this;
            return Object(k["a"])(
              Object(y["a"])().mark(function e() {
                var n, a, r, s;
                return Object(y["a"])().wrap(function (e) {
                  while (1)
                    switch ((e.prev = e.next)) {
                      case 0:
                        if (!t.password && 0 !== t.password) {
                          e.next = 18;
                          break;
                        }
                        return (
                          (e.next = 3),
                          it(
                            {
                              password: [
                                {
                                  required: !0,
                                  pattern: /^[\da-zA-Z!@#$%^&*]{6,20}$/,
                                  message: "密码为6到20字符，由英文，数字及符号组成",
                                },
                              ],
                            },
                            { password: t.password },
                          )
                        );
                      case 3:
                        if (((n = e.sent), !(n && n.length > 0))) {
                          e.next = 7;
                          break;
                        }
                        return ((t.errorMsg = n[0].message), e.abrupt("return", !1));
                      case 7:
                        return (
                          (t.errorMsg = ""),
                          (a = {
                            encry_new_password: Y(t.password, L("cXJjb2RlX3BAc3N3MHJkSw==")),
                            rsa_encrypted: 0,
                            custid: t.custid,
                            authCode: 1e3,
                            mobilephone: t.regForm.mobilephone,
                            sms_vcode: t.regForm.sms_vcode,
                          }),
                          (e.next = 11),
                          X("/api/customer/loginapi/setRegisterPassword", a)
                        );
                      case 11:
                        return ((e.next = 13), e.sent);
                      case 13:
                        ((r = e.sent),
                          (s = r.errorCode),
                          0 == s
                            ? setTimeout(function () {
                                window.location.href = t.returnurl;
                              }, 200)
                            : (t.errorMsg = "出错拉，请重试"),
                          (e.next = 19));
                        break;
                      case 18:
                        setTimeout(function () {
                          window.location.href = t.returnurl;
                        }, 200);
                      case 19:
                      case "end":
                        return e.stop();
                    }
                }, e);
              }),
            )();
          },
          captchaSuccess: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            this.$refs.inputC && this.$refs.inputC.captchaSuccess(t);
          },
        },
      },
      Xt = Kt,
      Gt = (n("5b8a"), Object(i["a"])(Xt, Lt, Wt, !1, null, "45c7130b", null)),
      Qt = Gt.exports,
      Zt = n("13eb"),
      te = n.n(Zt);
    document.domain = "dangdang.com";
    var ee = {
        name: "Home",
        components: { footers: _, login: Jt, register: Qt },
        data: function () {
          return {
            pop: 1,
            accessibleIsShow: !0,
            timer: "",
            captchaIns: null,
            captchaVerifyStatus: !1,
            yidunStatus: !1,
            policyStatus: !1,
          };
        },
        provide: function () {
          return {
            captchaIns: this.getCaptchaIns,
            getVerifyStatus: this.getVerifyStatus,
            setVerifyStatus: this.setVerifyStatus,
            setYidunStatus: this.setYidunStatus,
            setPolicyStatus: this.setPolicyStatus,
            getPolicyStatus: this.getPolicyStatus,
          };
        },
        computed: {
          returnurl: function () {
            var t = this.$route.query.returnurl;
            return (t && wt.firefox && (t = t.replace("http://", "https://")), t || "https://www.dangdang.com");
          },
          blind: function () {
            return "undefined" !== typeof A.a.get("acchidebar") || this.$route.query.blind;
          },
        },
        mounted: function () {
          var t = this;
          ((this.pop = this.$route.query.type || 1),
            this.blind && this.accessible(),
            (this.timer = setInterval(function () {
              document.querySelector("#accface") ? (t.accessibleIsShow = !1) : (t.accessibleIsShow = !0);
            }, 500)));
        },
        destroyed: function () {
          clearInterval(this.timer);
        },
        methods: {
          open: function (t) {
            var e = 900,
              n = 640,
              a = (window.screen.width - e) / 2,
              r = (window.screen.height - n) / 2;
            window.open(
              t,
              "newwindow",
              "height="
                .concat(n, ", width=")
                .concat(e, ", top=")
                .concat(r, ", left=")
                .concat(a, ", toolbar=no, menubar=no, scrollbars=no, resizable=no,location=no, status=no"),
            );
          },
          openAlipay: function (t) {
            window.location.href = t;
          },
          accessible: function () {
            var t = function (t, e) {
              var n = document.createElement("script");
              ((n.type = "text/javascript"),
                "undefined" != typeof e &&
                  (n.readyState
                    ? (n.onreadystatechange = function () {
                        ("loaded" != n.readyState && "complete" != n.readyState) ||
                          ((n.onreadystatechange = null), e());
                      })
                    : (n.onload = function () {
                        e();
                      })),
                (n.src = t),
                document.head.appendChild(n));
            };
            this.initCaptcha(function () {
              return t(
                "//static.dangdang.com/fed/accessbility/1.0.0/accessbility.min.js?t=1670317665030&blind=1&key=1",
                function () {},
              );
            });
          },
          initCaptcha: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function () {};
            this.initNECCaptcha({ verifySuccess: this.NECCaptchaSuccess, onReady: t });
          },
          initNECCaptcha: function () {
            var t = this,
              e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              n = e.verifySuccess,
              a = void 0 === n ? function () {} : n,
              r = e.onReady,
              s = void 0 === r ? function () {} : r,
              i = e.onLoad,
              o = void 0 === i ? function () {} : i,
              c = e.onError,
              l = void 0 === c ? function () {} : c;
            this.captchaIns ||
              te()(
                {
                  element: "#captcha",
                  captchaId: "cd3543dcc5e64d0898d56a4e7ed25b56",
                  width: "320px",
                  mode: "popup",
                  appendTo: "#yidunCaptcha",
                  onReady: function (e) {
                    (t.yidunDom(), "function" === typeof s && s(e));
                  },
                  onClose: function () {
                    (t.setYidunStatus(!1), t.captchaIns && t.captchaIns.popUp());
                  },
                  onVerify: function (e, n) {
                    e ||
                      (n && n.validate
                        ? setTimeout(function () {
                            (t.setVerifyStatus(!0), "function" === typeof a && a(n.validate));
                          }, 1e3)
                        : (alert("验证失败，请重试"), t.captchaIns && t.captchaIns.refresh()));
                  },
                },
                function (e) {
                  ((t.captchaIns = e), t.captchaIns && t.captchaIns.popUp(), "function" === typeof o && o(e));
                },
                function (t) {
                  (console.warn(t), "function" === typeof l && l(t));
                },
              );
          },
          NECCaptchaSuccess: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            1 == this.pop ? this.$refs.login.captchaSuccess(t) : 2 == this.pop && this.$refs.register.captchaSuccess(t);
          },
          getCaptchaIns: function () {
            return this.captchaIns;
          },
          setVerifyStatus: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this.captchaVerifyStatus = t;
          },
          getVerifyStatus: function () {
            return this.captchaVerifyStatus;
          },
          setYidunStatus: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this.yidunStatus = t;
          },
          yidunDom: function () {
            var t = document.getElementById("yidunCaptcha"),
              e = t.getElementsByClassName("yidun_popup")[0],
              n = e.getElementsByClassName("yidun_modal__close")[0],
              a = e.getElementsByClassName("yidun_audio__play")[0],
              r = e.getElementsByClassName("yidun_audio__refresh")[0],
              s = e.getElementsByClassName("yidun_voice__refresh")[0],
              i = e.getElementsByClassName("yidun_voice__input")[0],
              o = e.getElementsByClassName("yidun_control")[0];
            (n.setAttribute("ddacctabindex", 1),
              n.setAttribute("title", n.getElementsByClassName("yidun_icon-close")[0].innerHTML),
              a.setAttribute("ddacctabindex", 1),
              a.setAttribute("title", a.getElementsByClassName("yidun_audio__txt")[0].innerHTML),
              r.setAttribute("ddacctabindex", 1),
              r.setAttribute("title", r.getElementsByClassName("yidun_audio__txt")[0].innerHTML),
              s.setAttribute("ddacctabindex", 1),
              s.setAttribute("title", s.getElementsByClassName("yidun_voice__txt")[0].innerHTML),
              i.setAttribute("title", "语音验证输入框"),
              o.setAttribute("ddacctabindex", 1),
              o.setAttribute("title", o.getElementsByClassName("yidun_tips__text")[0].innerHTML));
          },
          setPolicyStatus: function () {
            var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            this.policyStatus = t;
          },
          getPolicyStatus: function () {
            return this.policyStatus;
          },
        },
      },
      ne = ee,
      ae = (n("d948"), Object(i["a"])(ne, d, p, !1, null, "c3797c3e", null)),
      re = ae.exports;
    a["a"].use(u["a"]);
    var se = [{ path: "/", name: "home", component: re }],
      ie = new u["a"]({ mode: "history", base: "./", routes: se }),
      oe = ie;
    ((a["a"].config.productionTip = !1),
      (console.log = function () {}),
      D.dispatch("setRankey"),
      setInterval(function () {
        D.dispatch("setRankey");
      }, 18e5),
      new a["a"]({
        router: oe,
        store: D,
        render: function (t) {
          return t(l);
        },
      }).$mount("#app"));
  },
  "5a9e": function (t, e, n) {},
  "5b8a": function (t, e, n) {
    "use strict";
    n("4280");
  },
  "85ec": function (t, e, n) {},
  "8ffc": function (t, e, n) {
    "use strict";
    n("002e");
  },
  abaa: function (t, e, n) {},
  c159: function (t, e, n) {},
  ca66: function (t, e, n) {},
  d948: function (t, e, n) {
    "use strict";
    n("5a9e");
  },
  d9ed: function (t, e, n) {
    "use strict";
    n("abaa");
  },
  daf9: function (t, e, n) {},
  e7d4: function (t, e, n) {},
  e88f: function (t, e, n) {
    "use strict";
    n("daf9");
  },
  f525: function (t, e, n) {
    "use strict";
    n("ca66");
  },
});
