var _____WB$wombat$assign$function_____ = function(name) {
    return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name)) || self[name];
};
if (!self.__WB_pmw) {
    self.__WB_pmw = function(obj) {
        this.__WB_source = obj;
        return this;
    }
} {
    let window = _____WB$wombat$assign$function_____("window");
    let self = _____WB$wombat$assign$function_____("self");
    let document = _____WB$wombat$assign$function_____("document");
    let location = _____WB$wombat$assign$function_____("location");
    let top = _____WB$wombat$assign$function_____("top");
    let parent = _____WB$wombat$assign$function_____("parent");
    let frames = _____WB$wombat$assign$function_____("frames");
    let opener = _____WB$wombat$assign$function_____("opener");

    (function() {
        function i(a, b) {
            return a.className.indexOf(b) !== -1
        }

        function f(a, b) {
            if (!i(a, b)) a.className = a.className + " " + b;
            return a
        }

        function g(a, b) {
            a.className = a.className.replace(b, "");
            return a
        }

        function t() {
            var a = c("#container")[0];
            if (screen.width > 600) {
                f(a, "landscape");
                g(a, "portrait")
            } else {
                f(a, "portrait");
                g(a, "landscape")
            }
            setTimeout(function() {
                scrollTo(0, 1)
            }, 250)
        }

        function D(a, b) {
            var e = this;
            this.el = a;
            this.index = b;
            this.value = -1;
            this.clazz = "";
            this.click = function(h) {
                h.stopPropagation();
                h.preventDefault();
                E(e, b)
            };
            this.destroy = function() {
                this.value = this.index = this.el = e = b = a = null
            };
            this.setup = function(h) {
                a.className = "";
                this.el.removeEventListener("click", e.click, false);
                this.el.addEventListener("click", e.click, false);
                this.value = h;
                this.clazz = "card" + h;
                var u = a.querySelector("a.front");
                if (u.innerHTML.match(/^-?\d+$/)) u.innerHTML = h
            };
            this.reveal = function() {
                this.addClass("revealed").addClass(this.clazz);
                return e
            };
            this.hide = function() {
                this.addClass("hiding").addClass("hidden");
                setTimeout(function() {
                        e.removeClass(this.clazz).removeClass("revealed").removeClass("hidden").removeClass("hiding")
                    },
                    500);
                return e
            };
            this.addClass = function(h) {
                f(a, h);
                return e
            };
            this.removeClass = function(h) {
                g(a, h);
                return e
            };
            addEventListener("beforeunload", e.destroy, false);
            document.body.addEventListener("unload", e.destroy, false)
        }

        function F(a) {
            var b = j,
                e = null;
            do {
                b -= 1;
                if (r[b] === a) e = k[b]
            } while (b && !e);
            return e
        }

        function v(a) {
            var b = w();
            l[b] || (l[b] = []);
            if (l[b].length !== 2) {
                l[b].push(a);
                a.setup(b);
                if (b % 3 === 0) a.addClass("shuffleSlow");
                else b % 3 === 1 ? a.addClass("shuffleMed") : a.addClass("shuffleFast")
            } else v(a)
        }

        function w() {
            return Math.floor(Math.random() *
                G)
        }

        function E(a) {
            if (i(a.el, "active")) H(a);
            else i(a.el, "revealed") ? x(a) : I(a);
            if (c("li.matched").length === j) {
                d.block();
                setTimeout(J, 1250)
            }
        }

        function H(a) {
            a.hide().removeClass("active")
        }

        function x() {}

        function I(a) {
            var b = c("li.active");
            a.reveal().addClass("active");
            b.length ? K(b[0], a) : x()
        }

        function K(a, b) {
            a = F(a);
            if (L(a, b)) {
                a.removeClass("active").addClass("matched");
                b.reveal().removeClass("active").addClass("matched")
            } else {
                b.reveal();
                setTimeout(function() {
                    M(a, b)
                }, 600)
            }
        }

        function L(a, b) {
            return a.el !== b.el &&
                a.value === b.value
        }

        function N() {
            d.block();
            f(g(c("#rules")[0], "hide"), "show");
            f(c("#rules-button")[0], "rules-up")
        }

        function s() {
            f(g(c("#rules")[0], "show"), "hide");
            g(c("#rules-button")[0], "rules-up");
            i(c("#up")[0], "off") || d.unblock()
        }

        function O() {
            i(c("#rules")[0], "show") ? s() : N()
        }

        function M(a, b) {
            a.hide().removeClass("active");
            b.hide().removeClass("active")
        }

        function y(a) {
            l = {};
            d.block();
            if (a) i(d.el, "shuffling") ? d.removeClass("shuffling") : d.addClass("shuffling");
            a = j;
            do {
                a -= 1;
                v(k[a], a)
            } while (a)
        }

        function z(a) {
            a &&
                a.preventDefault();
            a = c("#container")[0];
            i(a, "started") || A();
            f(a, "started");
            s();
            if (a = p.length) {
                do {
                    a -= 1;
                    clearTimeout(p.pop())
                } while (a)
            }
            p.push(setTimeout(function() {
                var b = j;
                do {
                    b -= 1;
                    k[b].reveal()
                } while (b);
                p.push(setTimeout(P, 750))
            }, 600))
        }

        function Q() {
            var a = j;
            do {
                a -= 1;
                k[a].hide()
            } while (a);
            clearInterval(m);
            R()
        }

        function P() {
            var a = c("#down")[0];
            a.innerHTML = q(n.previewTime / 1E3);
            g(a, "off");
            f(c("#up")[0], "off");
            m = setInterval(S, 1E3)
        }

        function S() {
            var a = c("#down")[0],
                b = parseInt(a.innerHTML, 10) - 1;
            a.innerHTML = q(b);
            if (b === 0) {
                f(a, "off");
                Q()
            }
        }

        function T() {
            var a = c("#up")[0];
            a.innerHTML = "00:00";
            g(a, "off");
            B = new Date;
            m = setInterval(U, 1E3)
        }

        function q(a) {
            return a < 10 ? "0" + a : a
        }

        function U() {
            var a = (new Date - B) / 1E3,
                b = Math.floor(a / 60);
            a = Math.floor(a % 60);
            c("#up")[0].innerHTML = q(b) + ":" + q(a)
        }

        function R() {
            i(c("#rules")[0], "show") || d.unblock();
            T()
        }

        function V() {
            f(c("#up")[0], "off");
            f(c("#down")[0], "off");
            d.removeClass("victory");
            clearInterval(m);
            y(true)
        }

        function C(a) {
            a && a.preventDefault();
            V();
            setTimeout(z, 750)
        }

        function W(a) {
            a &&
                a.preventDefault();
            A();
            C()
        }

        function A() {
            var a = w();
            document.querySelector("#winnersImg").src = "img/bigdroids/droid" + a + ".png";
            document.querySelector("#droidName").innerHTML = n.droids[a]
        }

        function J() {
            d.block().addClass("victory");
            g(c("#up")[0], "off");
            g(c("#header")[0], "countup");
            clearInterval(m)
        }
        var c = function(a) {
                return document.querySelectorAll(a)
            },
            n = {
                previewTime: 5E3,
                match: /^.*Nexus One.*$/,
                forwardUrl: "https://web.archive.org/web/20131206075713/http://android.com/",
                droids: ["Abominable Applet", "Robo-Ralphie", "Runtime Rudolph", "Nutcracker Hacker",
                    "SQL Snowman", "Candycane Coder", "Killer App Kringle", "Patch Penguin", "Christmas Cookie", "Emulator Elf", "Rock Star", "Gmail Gifty"
                ]
            };
        if (true) {
            var d = {
                    el: c("#game")[0],
                    block: function() {
                        return d.addClass("blocked")
                    },
                    unblock: function() {
                        return d.removeClass("blocked")
                    },
                    addClass: function(a) {
                        f(d.el, a);
                        return d
                    },
                    removeClass: function(a) {
                        g(d.el, a);
                        return d
                    }
                },
                r = c("#game li"),
                j = r.length,
                o = j,
                G = j / 2,
                k = new Array(j),
                p = [],
                B, m;
            c("#down")[0].innerHTML = "0" + n.previewTime / 1E3;
            c("#restart")[0].addEventListener("click",
                C, false);
            c("#start")[0].addEventListener("click", z, false);
            c("#playAgain")[0].addEventListener("click", W, false);
            c("#continue")[0].addEventListener("click", s, false);
            c("#rules-button")[0].addEventListener("click", O, false);
            addEventListener("load", t, false);
            addEventListener("resize", t, false);
            document.location.search.indexOf("black") !== -1 && d.addClass("black");
            g(c("#container")[0], "hidden");
            do {
                o -= 1;
                k[o] = new D(r[o], o)
            } while (o);
            var l = {};
            y(false)
        } else document.location = n.forwardUrl
    })();


}
