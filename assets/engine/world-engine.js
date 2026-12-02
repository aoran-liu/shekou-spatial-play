import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, S as y, T as b, U as x, V as S, W as C, X as w, Y as T, Z as E, _ as D, _t as O, a as k, at as A, b as j, bt as M, ct as N, d as P, dt as F, et as I, f as L, ft as ee, g as R, gt as z, h as te, ht as B, i as V, it as ne, j as re, l as H, lt as ie, m as ae, mt as U, n as oe, nt as se, o as ce, p as le, pt as ue, q as de, r as fe, rt as pe, s as me, st as he, t as ge, tt as _e, u as ve, ut as ye, v as be, vt as xe, w as Se, x as Ce, y as we, yt as W, z as Te } from "./characterMaterial-Gl8-UYc1.js";
//#region src/harborDetails.js
function Ee(e, r, { textureFactory: i, anisotropy: a = 4, looseCargo: o = [
	[-22, 13],
	[-22, -13],
	[-22, -58]
] } = {}) {
	let s = new t();
	s.name = "Detailed_Harbor";
	let c = [], l = [], u = [], d = [], f = [], p = new ve(1, 1, 1), h = new we(1, 1, 1, 8), g = new we(1, 1, 1, 16), _ = /* @__PURE__ */ new Map();
	function y(e, t, n = 0) {
		let r;
		if (e) {
			if (!_.has(e)) {
				let t = i ? i(e) : new ee().load(V("/images/harbor/" + e + ".jpg"));
				t && (t.colorSpace = A, t.anisotropy = a), _.set(e, t);
			}
			r = _.get(e);
		}
		return new C({
			name: e || t,
			color: t,
			...r ? { map: r } : {},
			roughness: .88,
			metalness: n
		});
	}
	let b = [
		"steel-blue",
		"steel-red",
		"steel-olive"
	].map((e) => y(e, "#ffffff", .22)), x = y(null, "#444a48", .38), S = y(null, "#aea58c", .55), w = y(null, "#825035", .12), T = y("timber", "#ffffff"), E = y("cardboard", "#ffffff"), D = y("carton-label", "#ffffff"), O = y(null, "#c6ab78"), k = y(null, "#b3a079"), j = y(null, "#303530");
	function M(e, t, r, i, a, o, s, c, l = "") {
		let u = new n(p, c);
		return u.name = l, u.position.set(a, o, s), u.scale.set(t, r, i), u.castShadow = u.receiveShadow = !0, e.add(u), u;
	}
	function N(e, t, r, i, a = x) {
		let o = new W(...t), s = new W(...r), c = s.clone().sub(o), l = new n(h, a);
		return l.scale.set(i, c.length(), i), l.position.copy(o.add(s).multiplyScalar(.5)), l.quaternion.setFromUnitVectors(new W(0, 1, 0), c.normalize()), l.castShadow = !0, e.add(l), l;
	}
	function P(e, t, r = .014) {
		let i = new n(new B(new ae(t.map((e) => new W(...e))), Math.max(16, t.length * 3), r, 5, !1), k);
		return i.name = "BraidedDockRope", i.castShadow = !0, e.add(i), i;
	}
	function F(e, t = u) {
		e.updateWorldMatrix(!0, !1), t.push(new H().setFromObject(e));
	}
	function I(e, n, r, i, a = 1.25, o = 1.05) {
		let s = new t();
		s.name = "TimberPallet", s.position.set(n, r, i), e.add(s);
		for (let e of [
			-a * .38,
			0,
			a * .38
		]) {
			M(s, .12, .09, o, e, .045, 0, T);
			for (let t of [
				-o * .37,
				0,
				o * .37
			]) M(s, .15, .12, .18, e, .14, t, T);
		}
		for (let e = 0; e < 6; e++) M(s, a, .06, o / 7, 0, .23, (e - 2.5) * o / 6, T);
		return s;
	}
	function L(e, r, i, a, o = .65, s = .58, c = .56, l = !1) {
		let d = new t();
		if (d.name = l ? "OpenCardboardCarton" : "TiedCardboardCarton", d.position.set(r, i, a), e.add(d), l) {
			M(d, o, .025, c, 0, .015, 0, E);
			for (let e of [-1, 1]) {
				M(d, o, s, .025, 0, s / 2, e * c / 2, E), M(d, .025, s, c, e * o / 2, s / 2, 0, E);
				let n = new t();
				n.position.set(0, s, e * c / 2), n.rotation.x = e * .63, d.add(n), M(n, o, .02, c * .4, 0, 0, e * c * .2, E, "FoldedCartonFlap");
				let r = new t();
				r.position.set(e * o / 2, s, 0), r.rotation.z = -e * .72, d.add(r), M(r, o * .36, .02, c, e * o * .18, 0, 0, E, "FoldedCartonFlap");
			}
			for (let e = 0; e < 7; e++) {
				let t = new n(new m(.1, 0), O);
				t.position.set(Math.sin(e * 3) * o * .26, s * .65 + e % 2 * .07, Math.cos(e * 2) * c * .25), t.scale.y = .65, d.add(t);
			}
		} else {
			M(d, o, s, c, 0, s / 2, 0, E), M(d, .085, .007, c + .008, 0, s + .004, 0, O);
			for (let e of [-1, 1]) M(d, .085, s * .22, .007, 0, s * .89, e * (c / 2 + .004), O);
			P(d, [
				[
					-o / 2 - .01,
					s * .5,
					-c / 2
				],
				[
					o / 2 + .01,
					s * .5,
					-c / 2
				],
				[
					o / 2 + .01,
					s * .5,
					c / 2
				],
				[
					-o / 2 - .01,
					s * .5,
					c / 2
				],
				[
					-o / 2 - .01,
					s * .5,
					-c / 2
				]
			], .009), P(d, [
				[
					0,
					.01,
					-c / 2 - .01
				],
				[
					0,
					s,
					-c / 2 - .01
				],
				[
					0,
					s + .015,
					c / 2 + .01
				],
				[
					0,
					.01,
					c / 2 + .01
				]
			], .009);
		}
		return M(d, o * .72, s * .72, .006, 0, s * .5, c / 2 + .017, D, "ShippingLabel"), d.updateWorldMatrix(!0, !0), u.push(new H(new W(r - o / 2, i, a - c / 2), new W(r + o / 2, i + s, a + c / 2)).applyMatrix4(e.matrixWorld)), d;
	}
	function R(e, t, n, r) {
		let i = [];
		for (let e = 0; e <= 210; e++) {
			let a = e / 210 * Math.PI * 10, o = .22 + e / 210 * .28;
			i.push([
				t + Math.cos(a) * o,
				n + .025 + Math.sin(a * 3) * .006,
				r + Math.sin(a) * o
			]);
		}
		P(e, i, .027), P(e, [
			[
				t + .5,
				n + .035,
				r
			],
			[
				t + .85,
				n + .03,
				r + .2
			],
			[
				t + 1.15,
				n + .025,
				r + .13
			]
		], .027);
	}
	function z(e, r, i, a, o = !1) {
		let s = new t();
		if (s.name = o ? "DockFlatbedTrailer" : "SackBarrow", s.position.set(r, i, a), e.add(s), o) {
			M(s, 1.1, .12, 1.8, 0, .43, 0, w);
			for (let e = 0; e < 7; e++) M(s, 1.05, .045, .23, 0, .51, (e - 3) * .25, T);
			for (let e of [-.57, .57]) for (let t of [-.6, .6]) {
				let r = new n(g, j);
				r.scale.set(.21, .13, .21), r.rotation.z = Math.PI / 2, r.position.set(e, .24, t), s.add(r), N(s, [
					e,
					.24,
					t
				], [
					e + Math.sign(e) * .08,
					.24,
					t
				], .1, w);
			}
			N(s, [
				0,
				.4,
				-.9
			], [
				0,
				.75,
				-1.65
			], .035, w), N(s, [
				-.25,
				.75,
				-1.65
			], [
				.25,
				.75,
				-1.65
			], .035, x), L(s, -.12, .54, -.25, .65, .62, .65);
		} else {
			M(s, .62, .035, .44, 0, .13, .1, w);
			for (let e of [-.24, .24]) {
				N(s, [
					e,
					.14,
					0
				], [
					e,
					1.3,
					-.14
				], .032, w), N(s, [
					e,
					1.3,
					-.14
				], [
					e,
					1.37,
					-.35
				], .036, j);
				let t = new n(g, j);
				t.scale.set(.17, .1, .17), t.rotation.z = Math.PI / 2, t.position.set(e * 1.4, .19, -.03), s.add(t), N(s, [
					e * 1.4,
					.19,
					-.03
				], [
					e * 1.4 + Math.sign(e) * .06,
					.19,
					-.03
				], .08, w);
			}
			for (let e of [
				.35,
				.68,
				1.01
			]) N(s, [
				-.24,
				e,
				-.07
			], [
				.24,
				e,
				-.07
			], .023, w);
		}
		return s.updateWorldMatrix(!0, !0), u.push(new H().setFromObject(s)), s;
	}
	function te(e, n, r) {
		let i = e.getSize(new W()), a = e.getCenter(new W()), o = new t();
		o.name = "CorrugatedContainer_" + n, o.position.set(a.x, e.min.y, a.z), s.add(o), o.updateWorldMatrix(!0, !1);
		let d = i.x, p = i.y, m = i.z, h = b[n % 3], g = [];
		g.push(M(o, d, .1, m, 0, .05, 0, T, "ContainerFloor")), g.push(M(o, d, .065, m, 0, p - .032, 0, h)), g.push(M(o, .055, p, m, -d / 2, p / 2, 0, h));
		for (let e of [-m / 2, m / 2]) {
			g.push(M(o, d, p, .055, 0, p / 2, e, h));
			let t = Math.max(12, Math.round(d / .21));
			for (let n = 0; n < t; n++) M(o, .065, p - .22, .065, -d / 2 + .13 + n * (d - .26) / (t - 1), p / 2, e + Math.sign(e) * .027, h, "PressedSteelRib");
			for (let t of [.08, p - .08]) M(o, d + .1, .13, .13, 0, t, e, h);
		}
		for (let e of [-d / 2, d / 2]) for (let t of [-m / 2, m / 2]) {
			M(o, .13, p, .13, e, p / 2, t, h);
			for (let n of [.1, p - .1]) M(o, .2, .2, .2, e, n, t, w, "CornerCasting"), M(o, .007, .075, .09, e + .104, n, t, x, "CornerCastingSocket");
		}
		let _ = [];
		for (let e of [-1, 1]) {
			let n = new t();
			n.name = "HingedCargoDoor", n.position.set(d / 2 + .045, 0, e * m / 2), o.add(n);
			let i = -e * m / 4;
			M(n, .07, p - .12, m / 2 - .035, 0, p / 2, i, h);
			for (let e of [
				.1,
				p / 2,
				p - .1
			]) M(n, .055, .065, m / 2 - .06, .06, e, i, h);
			for (let e of [-m * .13, m * .13]) {
				N(n, [
					.11,
					.17,
					i + e
				], [
					.11,
					p - .17,
					i + e
				], .021, S), M(n, .065, .055, .22, .13, p * .35, i + e, S);
				for (let t of [
					.19,
					p * .48,
					p - .19
				]) M(n, .08, .1, .09, .1, t, i + e, w);
			}
			for (let e of [
				.23,
				p / 2,
				p - .23
			]) M(n, .12, .11, .13, .035, e, 0, w, "DoorHinge");
			M(n, .008, .4, .43, .088, p * .74, i, D, "ContainerManifest"), _.push({
				pivot: n,
				sign: -e
			}), c.push(n), r || (n.rotation.y = 0);
		}
		if (o.updateWorldMatrix(!0, !0), r) {
			f.push({
				name: o.name + "_floor",
				min: [
					e.min.x + .06,
					e.min.y,
					e.min.z + .06
				],
				max: [
					e.max.x - .06,
					e.min.y + .1,
					e.max.z - .06
				]
			});
			for (let e of g.slice(2)) F(e);
			let t = {
				root: o,
				hinges: _,
				doorBoxes: _.map(({ pivot: e }) => {
					let t = new H().setFromObject(e);
					return u.push(t), t;
				}),
				angle: 1.65,
				target: 1.65,
				width: m,
				point: new W(a.x + d / 2 + .9, e.min.y, a.z)
			};
			l.push(t);
			for (let e of [-1, 1]) I(o, -d * .25, .11, e * m * .21, 1.1, .9), L(o, -d * .25, .38, e * m * .21, .7, .68, .65);
		} else u.push(e.clone());
		return o;
	}
	let ne = [];
	e.traverse((e) => {
		e.isMesh && e.name.startsWith("BoxGeometry_02990") && ne.push(e);
	}), ne.sort((e, t) => Math.abs(new H().setFromObject(e).getCenter(new W()).z - 9) - Math.abs(new H().setFromObject(t).getCenter(new W()).z - 9));
	let re = ne.map((e) => new H().setFromObject(e));
	ne.forEach((e, t) => {
		let n = new H().setFromObject(e), i = n.getSize(new W()), a = n.getCenter(new W()), o = Math.max(.05, ...r.walkAreas.filter((e) => a.x > e.min[0] && a.x < e.max[0] && a.z > e.min[2] && a.z < e.max[2] && e.max[1] < 1).map((e) => e.max[1])), c = Math.min(n.min.y, ...re.filter((e) => e.min.x < n.max.x && e.max.x > n.min.x && e.min.z < n.max.z && e.max.z > n.min.z).map((e) => e.min.y));
		n.translate(new W(0, Math.max(0, o - c), 0)), d.push(e.name), e.removeFromParent(), i.x > 3 ? te(n, t, l.length < 3 && n.min.y < .8 && a.z > -40) : (I(s, a.x, o, a.z, 1.45, 1.2), L(s, a.x, o + .26, a.z, .95, .85, .85), L(s, a.x + .16, o + 1.11, a.z, .62, .55, .6));
	});
	for (let [e, t] of o) {
		let n = Math.max(.05, ...r.walkAreas.filter((n) => e > n.min[0] && e < n.max[0] && t > n.min[2] && t < n.max[2] && n.max[1] < 1).map((e) => e.max[1]));
		r.walkAreas.some((n) => e > n.min[0] + 1 && e < n.max[0] - 1 && t > n.min[2] + 2 && t < n.max[2] - 2) && (I(s, e, n, t, 1.5, 1.15), L(s, e - .35, n + .26, t, .65, .7, .8), L(s, e + .37, n + .26, t, .65, .52, .7, !0), L(s, e - .35, n + .96, t, .57, .42, .55), z(s, e + .1, n, t + 2.3, t < 0), R(s, e - 1.2, n, t + 1.3));
	}
	e.add(s), e.updateMatrixWorld(!0);
	function ie(e) {
		for (let t of l) t.angle = v.lerp(t.angle, t.target, 1 - Math.exp(-e * 6)), t.hinges.forEach(({ pivot: e, sign: n }, r) => {
			e.rotation.y = n * t.angle, e.updateWorldMatrix(!0, !0), t.doorBoxes[r].setFromObject(e);
		});
	}
	return ie(1), {
		group: s,
		moving: c,
		colliders: u,
		gates: l,
		replacements: d,
		walkAreas: f,
		update: ie,
		nearest(e) {
			return l.find((t) => Math.hypot(e.x - t.point.x, e.z - t.point.z) < 2.6 && Math.abs(e.y - t.point.y) < 1.6);
		},
		toggle(e) {
			e && (e.target = e.target > .5 ? 0 : 1.85);
		}
	};
}
//#endregion
//#region src/harborBoats.js
function De({ textureFactory: e, anisotropy: r = 4 } = {}) {
	let i = /* @__PURE__ */ new Map(), o = new ve(1, 1, 1), s = new we(1, 1, 1, 10);
	function c(t, n, a = 0) {
		let o;
		if (t) {
			if (!i.has(t)) {
				let n = e ? e(t) : new ee().load(V("/images/harbor/" + t + ".jpg"));
				n && (n.colorSpace = A, n.anisotropy = r), i.set(t, n);
			}
			o = i.get(t);
		}
		return new C({
			name: t || n,
			color: n,
			roughness: .84,
			metalness: a,
			...o ? { map: o } : {}
		});
	}
	let l = {
		blue: c("steel-blue", "#a6bbc5", .18),
		woodBlue: c("steel-blue", "#bec7c6"),
		red: c("steel-red", "#b5937b"),
		wood: c("timber", "#d4b68a"),
		darkWood: c("timber", "#8c7860"),
		cream: c(null, "#d0cdb1"),
		iron: c(null, "#404949", .35),
		glass: c(null, "#243f49", .28),
		rubber: c(null, "#272f31"),
		rope: c(null, "#c6b58d"),
		orange: c(null, "#bb573c"),
		white: c(null, "#ebe2c6"),
		crate: c("cardboard", "#ffffff"),
		label: c("carton-label", "#ffffff"),
		net: c(null, "#5c6850"),
		sack: c("cardboard", "#c0ad83")
	};
	function u(e, t, r, i = 0, a = 0, o = 0, s = "") {
		let c = new n(t, r);
		return c.name = s, c.position.set(i, a, o), c.castShadow = c.receiveShadow = !0, e.add(c), c;
	}
	function d(e, t, n, r, i, a, s, c, l = "") {
		let d = u(e, o, c, i, a, s, l);
		return d.scale.set(t, n, r), d;
	}
	function f(e, t, n, r, i = l.iron) {
		let a = new W(...t), o = new W(...n), c = o.clone().sub(a), d = u(e, s, i);
		return d.scale.set(r, c.length(), r), d.position.copy(a.add(o).multiplyScalar(.5)), d.quaternion.setFromUnitVectors(new W(0, 1, 0), c.normalize()), d;
	}
	function p(e, t, n = .018, r = l.rope) {
		return u(e, new B(new ae(t.map((e) => new W(...e))), Math.max(12, t.length * 4), n, 5, !1), r, 0, 0, 0, "MarineRope");
	}
	function m(e, t, n, r, i, a, o = l.rubber) {
		return u(e, new U(t, n, 7, 18), o, r, i, a);
	}
	function h(e, t, n, r, i = .75, a = .65, o = .65) {
		d(e, i, a, o, t, n + a / 2, r, l.crate, "CargoCrate"), d(e, .06, .009, o + .01, t, n + a + .007, r, l.rope), d(e, i * .72, a * .75, .008, t, n + a * .5, r + o / 2 + .008, l.label);
		for (let s of [-1, 1]) d(e, .045, a + .02, o + .02, t + s * i * .43, n + a / 2, r, l.darkWood);
	}
	function g(e, t, n, r) {
		f(e, [
			t,
			n,
			r
		], [
			t,
			n + .19,
			r
		], .065), f(e, [
			t - .13,
			n + .15,
			r
		], [
			t + .13,
			n + .15,
			r
		], .04);
	}
	function _(e) {
		e.updateMatrixWorld(!0);
		let t = /* @__PURE__ */ new Map(), n = [];
		e.traverse((e) => {
			if (!e.isMesh) return;
			let r = e.geometry.clone();
			if (r.index) {
				let e = r;
				r = r.toNonIndexed(), e.dispose();
			}
			r.attributes.uv || r.setAttribute("uv", new a(new Float32Array(r.attributes.position.count * 2), 2)), r.applyMatrix4(e.matrixWorld), t.has(e.material) || t.set(e.material, []), t.get(e.material).push(r), n.push(e);
		}), n.forEach((e) => {
			e.removeFromParent(), e.geometry !== o && e.geometry !== s && e.geometry.dispose();
		});
		for (let [n, r] of t) {
			let t = fe(r, !1);
			r.forEach((e) => e.dispose()), u(e, t, n);
		}
	}
	function v(e = "fishing", n = !0, { merge: r = !0 } = {}) {
		let i = new t();
		i.name = (e === "fishing" ? "WoodFishingBoat" : "HarborTransport") + (n ? "_Loaded" : "_Empty");
		let o = e === "fishing", s = o ? [
			[
				-4.5,
				.98,
				1.04
			],
			[
				-3.9,
				1.28,
				1.02
			],
			[
				-2.6,
				1.45,
				1.04
			],
			[
				1.7,
				1.42,
				1.16
			],
			[
				3.5,
				.93,
				1.52
			],
			[
				4.5,
				.06,
				1.83
			]
		] : [
			[
				-4.5,
				1.12,
				.95
			],
			[
				-4.1,
				1.47,
				.93
			],
			[
				2.9,
				1.47,
				.93
			],
			[
				4.1,
				1.17,
				1.12
			],
			[
				4.5,
				.86,
				1.3
			]
		], c = [
			[.38, -.72],
			[.83, -.38],
			[1, .12],
			[1, null]
		], v = /* @__PURE__ */ new Map();
		function y(e) {
			if (!v.has(e)) {
				let t = e.clone();
				t.side = 2, v.set(e, t);
			}
			return v.get(e);
		}
		function b(e, t, n) {
			let r = [], o = [], l = [];
			for (let n of [-1, 1]) {
				let i = r.length / 3;
				s.forEach(([i, a, s]) => {
					for (let l of [e, t]) {
						let [e, t] = c[l];
						r.push(i, t === null ? s : t, n * a * e), o.push((i + 4.5) / 3, l / 3);
					}
				});
				for (let e = 0; e < s.length - 1; e++) {
					let t = i + e * 2;
					l.push(t, t + 1, t + 3, t, t + 3, t + 2);
				}
			}
			let d = new L();
			d.setAttribute("position", new a(r, 3)), d.setAttribute("uv", new a(o, 2)), d.setIndex(l), d.computeVertexNormals(), u(i, d, y(n), 0, 0, 0, "ShapedHull");
		}
		b(0, 1, l.red), b(1, 2, o ? l.woodBlue : l.blue), b(2, 3, o ? l.woodBlue : l.blue);
		let x = new ie();
		s.forEach(([e, t], n) => n ? x.lineTo(e, t) : x.moveTo(e, t)), [...s].reverse().forEach(([e, t]) => x.lineTo(e, -t)), x.closePath();
		let S = u(i, new ye(x), l.wood, 0, .79, 0, "PlankedDeck");
		S.rotation.x = -Math.PI / 2;
		for (let [e, t, n] of [s[0], s.at(-1)]) {
			let r = [
				[-.72, -t * .38],
				[-.38, -t * .83],
				[.12, -t],
				[n, -t],
				[n, t],
				[.12, t],
				[-.38, t * .83],
				[-.72, t * .38]
			], s = [
				e,
				.3,
				0
			], c = [.5, .5], d = [];
			r.forEach(([r, i]) => {
				s.push(e, r, i), c.push((i / t + 1) / 2, (r + .72) / (n + .72));
			});
			for (let e = 0; e < r.length; e++) d.push(0, e + 1, (e + 1) % r.length + 1);
			let f = new L();
			f.setAttribute("position", new a(s, 3)), f.setAttribute("uv", new a(c, 2)), f.setIndex(d), f.computeVertexNormals(), u(i, f, y(o ? l.woodBlue : l.blue), 0, 0, 0, "ShapedTransom");
		}
		for (let e of [-1, 1]) {
			p(i, s.map(([t, n, r]) => [
				t,
				r,
				e * n
			]), .055, o ? l.darkWood : l.iron);
			for (let t of o ? [
				.12,
				.3,
				.5,
				.72
			] : [.12, .72]) p(i, s.map(([n, r, i]) => [
				n,
				.13 + (i - .13) * t,
				e * (r + .009)
			]), o ? .016 : .012, o ? l.darkWood : l.iron);
			if (!o) for (let t = -3.7; t < 3.3; t += .85) f(i, [
				t,
				.95,
				e * 1.47
			], [
				t,
				1.19,
				e * 1.47
			], .022);
			o || f(i, [
				-3.7,
				1.19,
				e * 1.47
			], [
				3.1,
				1.19,
				e * 1.47
			], .024);
			for (let t of [
				-3.4,
				-.5,
				2.6
			]) {
				let n = t > 2 ? .98 : 1.46, r = m(i, .27, .095, t, .55, e * (n + .09));
				r.rotation.y = e * .06, p(i, [
					[
						t - .08,
						1.07,
						e * n
					],
					[
						t - .05,
						.79,
						e * (n + .15)
					],
					[
						t + .08,
						.74,
						e * (n + .13)
					]
				], .017, l.iron);
			}
		}
		let C = -2.65, w = .82, T = o ? 1.65 : 1.85, E = o ? 1.68 : 1.98, D = o ? 1.7 : 1.95;
		d(i, E, T, D, C, w + T / 2, 0, l.cream, "Wheelhouse"), d(i, E + .28, .12, D + .28, C, w + T + .08, 0, l.cream, "WheelhouseRoof"), d(i, E + .38, .045, D + .38, C, w + T + .15, 0, l.iron);
		for (let e of [-1, 1]) {
			let t = e * (D / 2 + .025);
			for (let n of [C - .46, C + .46]) {
				d(i, .55, .65, .03, n, w + T * .68, t, l.glass, "GlazedCabinWindow");
				for (let e of [-.3, .3]) d(i, .045, .73, .055, n + e, w + T * .68, t, l.iron);
				for (let e of [-.35, .35]) d(i, .64, .045, .055, n, w + T * .68 + e, t, l.iron);
				f(i, [
					n - .22,
					w + T * .68 - .22,
					t + e * .02
				], [
					n + .13,
					w + T * .68 + .22,
					t + e * .02
				], .012, l.cream);
			}
			d(i, .54, 1.22, .04, C + .42, w + .61, t + e * .04, o ? l.red : l.blue, "CabinDoor"), d(i, .38, .47, .02, C + .42, w + .95, t + e * .07, l.glass), d(i, .06, .1, .04, C + .63, w + .5, t + e * .08, l.iron);
			let n = C - .48, r = w + .77, a = t + e * .13;
			m(i, .26, .07, n, r, a, l.white);
			for (let e = 0; e < 4; e++) {
				let t = u(i, new U(.26, .075, 6, 6, Math.PI * .23), l.orange, n, r, a);
				t.rotation.z = e * Math.PI / 2;
			}
			p(i, [
				[
					n - .31,
					r + .25,
					a
				],
				[
					n,
					r + .37,
					a
				],
				[
					n + .31,
					r + .25,
					a
				]
			], .012);
		}
		for (let e of [-.45, .45]) d(i, .03, .66, .64, C + E / 2 + .025, w + T * .68, e, l.iron), d(i, .036, .56, .52, C + E / 2 + .046, w + T * .68, e, l.glass);
		f(i, [
			C,
			w + T + .16,
			0
		], [
			C,
			w + T + .47,
			0
		], .1, l.red), d(i, .28, .07, .28, C, w + T + .49, 0, l.iron), f(i, [
			C + .45,
			w + T + .17,
			0
		], [
			C + .45,
			w + T + 1.1,
			0
		], .028), f(i, [
			C + .22,
			w + T + .74,
			0
		], [
			C + .69,
			w + T + .74,
			0
		], .018), f(i, [
			C - .65,
			w + T * .8,
			-.4
		], [
			C - .65,
			w + T + .85,
			-.4
		], .065), f(i, [
			C - .65,
			w + T + .85,
			-.4
		], [
			C - .47,
			w + T + .95,
			-.4
		], .065), o || f(i, [
			C - .65,
			w + T + .15,
			-.4
		], [
			C - .65,
			w + T + .4,
			-.4
		], .075, l.red), u(i, new F(.11, 8, 6), l.orange, C + .7, w + T + .28, .57, "NavigationBeacon");
		for (let e of [-4, 3.5]) for (let t of [-.63, .63]) g(i, e, .82, t);
		f(i, [
			-1.3,
			1.2,
			-.25
		], [
			-1.3,
			1.2,
			.25
		], .25, l.darkWood);
		for (let e of [-.27, .27]) f(i, [
			-1.3,
			1.2,
			e - .025
		], [
			-1.3,
			1.2,
			e + .025
		], .3, l.iron);
		for (let e = 0; e < 6; e++) m(i, .25, .018, -1.3, 1.2, -.2 + e * .08, l.rope);
		f(i, [
			3.4,
			.95,
			-.5
		], [
			3.7,
			.65,
			-.5
		], .035), f(i, [
			3.7,
			.65,
			-.5
		], [
			3.94,
			.87,
			-.5
		], .035);
		let O = [];
		for (let e = 0; e < 100; e++) {
			let t = e / 100 * Math.PI * 8, n = .11 + e * .0021;
			O.push([
				2.9 + Math.cos(t) * n,
				.83,
				.1 + Math.sin(t) * n
			]);
		}
		if (p(i, O, .021), o) {
			f(i, [
				1.75,
				.8,
				0
			], [
				1.75,
				3.8,
				0
			], .065, l.darkWood), f(i, [
				1.4,
				3.47,
				0
			], [
				2.1,
				3.47,
				0
			], .045, l.darkWood), p(i, [
				[
					1.75,
					3.65,
					0
				],
				[
					2.7,
					2.7,
					.3
				],
				[
					4.2,
					1.63,
					.4
				]
			], .015, l.iron), p(i, [
				[
					1.75,
					3.7,
					0
				],
				[
					-.3,
					3.1,
					0
				],
				[
					C,
					w + T + .2,
					0
				]
			], .015, l.iron), p(i, [
				[
					1.75,
					3.5,
					0
				],
				[
					1.75,
					3.2,
					.35
				],
				[
					1.75,
					2.95,
					.35
				]
			], .012, l.iron), d(i, .17, .24, .17, 1.75, 2.86, .35, l.iron), d(i, .12, .14, .18, 1.75, 2.87, .35, l.cream);
			for (let e = 0; e < 7; e++) d(i, .012, .004, 1.6, -.6 + e * .38, .794, 0, l.darkWood, "DeckPlankSeam");
		} else {
			d(i, 3.5, .08, 2.25, .9, .84, 0, l.darkWood, "CargoWellRim"), d(i, 3.28, .07, 2, .9, .89, 0, l.wood);
			for (let e of [-.82, 2.62]) d(i, .06, .25, 2.25, e, .98, 0, l.blue);
			for (let e of [-1.12, 1.12]) d(i, 3.5, .25, .06, .9, .98, e, l.blue);
		}
		if (n) {
			let e = new t();
			e.name = "LoadedCargo", i.add(e);
			for (let t = 0; t < 6; t++) h(e, -.5 + t % 3 * .83, .9, Math.floor(t / 3) * .78 - .38, .74, .6, .66);
			h(e, .33, 1.5, -.38, .7, .55, .64), o || h(e, -.5, 1.5, -.38, .74, .55, .66);
			for (let t = 0; t < 4; t++) {
				let n = 2.1 + t % 2 * .52, r = -.35 + Math.floor(t / 2) * .66;
				u(e, new F(.34, 10, 7), o ? l.net : l.sack, n, 1.17, r, o ? "NetBundle" : "CargoSack").scale.set(1.1, .75, .85);
				for (let t of [
					-.5,
					0,
					.5
				]) p(e, [
					[
						n - .34,
						1.08,
						r + t * .36
					],
					[
						n,
						1.44,
						r + t * .5
					],
					[
						n + .34,
						1.08,
						r + t * .36
					]
				], .012, o ? l.rope : l.darkWood);
			}
			p(e, [
				[
					-.9,
					.93,
					-.9
				],
				[
					-.5,
					2.06,
					-.4
				],
				[
					.33,
					2.06,
					.05
				],
				[
					1.7,
					.93,
					.9
				]
			], .02);
		}
		return i.userData = {
			type: e,
			loaded: n,
			length: 9,
			width: 3,
			design: "shekou-harbor-20261029"
		}, r && _(i), i;
	}
	return {
		build: v,
		disposeSources() {
			o.dispose(), s.dispose();
		}
	};
}
function Oe(t, n = {}) {
	let r = [];
	t.traverse((e) => {
		e.isMesh && e.name.startsWith("ExtrudeGeometry") && e.geometry.attributes.position.count === 960 && new H().setFromObject(e.parent).max.x < -18 && r.push(e.parent);
	});
	let i = De(n), a = [];
	return [...new Set(r)].forEach((n, r) => {
		let o = new H().setFromObject(n), s = o.getSize(new W()), c = o.getCenter(new W()), l = i.build(r % 2 ? "transport" : "fishing", r < 2);
		l.scale.set(s.x / 9, Math.min(s.x / 9, 1.55), s.z / 3.85), l.position.set(c.x, -.42, c.z);
		let u = n.getWorldQuaternion(new e());
		l.rotation.y = new Se().setFromQuaternion(u).y < 0 ? Math.PI : 0, l.userData.original = n.name, l.userData.mooring = l.position.toArray(), n.removeFromParent(), t.add(l), a.push(l);
	}), i.disposeSources(), {
		vessels: a,
		update(e) {
			a.forEach((t, n) => {
				t.position.y = -.42 + Math.sin(e * .73 + n * 1.8) * .027, t.rotation.x = Math.sin(e * .48 + n) * .006, t.rotation.z = Math.sin(e * .62 + n) * .004;
			});
		}
	};
}
//#endregion
//#region src/residentialBuildings.js
var ke = [
	"瓦顶平房",
	"双层阳台住宅",
	"三层封窗住宅",
	"杂货与修理铺",
	"带院平房",
	"侧棚阳台住宅"
];
function G({ textureFactory: e, anisotropy: r = 4 } = {}) {
	let i = /* @__PURE__ */ new Map(), o = new ve(1, 1, 1), s = new we(1, 1, 1, 10), c = new m(1, 0);
	function l(t, n, a = 0) {
		let o;
		if (t) {
			if (!i.has(t)) {
				let n = e ? e(t) : new ee().load(V("/images/residential/" + t + ".jpg"));
				n && (n.colorSpace = A, n.anisotropy = r), i.set(t, n);
			}
			o = i.get(t);
		}
		return new C({
			name: t || n,
			color: n,
			roughness: .9,
			metalness: a,
			...o ? { map: o } : {}
		});
	}
	let u = {
		wall: l("wall", "#ffffff"),
		concrete: l("concrete", "#ffffff"),
		tile: l("tile", "#ffffff"),
		tin: l("tin", "#ffffff", .16),
		wood: l("door", "#ffffff"),
		woodDark: l("door", "#958a72"),
		iron: l(null, "#434e4b", .25),
		frame: l(null, "#74817b", .28),
		glass: l(null, "#324c57", .2),
		red: l(null, "#9e503a"),
		blue: l(null, "#617d83"),
		cream: l(null, "#e0d8ba"),
		green: l(null, "#4c6744"),
		plant: l(null, "#6d7c48"),
		terracotta: l(null, "#a37254"),
		soil: l(null, "#514b3a"),
		steel: l(null, "#a2aaa5", .45),
		dark: l(null, "#383d36"),
		paper: l(null, "#c9b88b"),
		grocery: l("grocery-sign", "#ffffff"),
		repair: l("repair-sign", "#ffffff"),
		cloth: l(null, "#d8cfb2"),
		clothBlue: l(null, "#829ba7"),
		clothDark: l(null, "#485b61")
	};
	for (let e of [
		u.cloth,
		u.clothBlue,
		u.clothDark
	]) e.side = 2;
	u.glass.roughness = .32, u.steel.roughness = .45, u.gable = u.wall.clone(), u.gable.side = 2;
	function d(e, t, r, i = 0, a = 0, o = 0, s = "") {
		let c = new n(t, r);
		return c.position.set(i, a, o), c.name = s, c.castShadow = c.receiveShadow = !0, e.add(c), c;
	}
	function f(e, t, n, r, i, a, s, c = u.wall, l = "") {
		let f = d(e, o, c, i, a, s, l);
		return f.scale.set(t, n, r), f;
	}
	function p(e, t, n, r = .025, i = u.iron) {
		let a = new W(...t), o = new W(...n), c = o.clone().sub(a), l = d(e, s, i);
		return l.scale.set(r, c.length(), r), l.position.copy(a.add(o).multiplyScalar(.5)), l.quaternion.setFromUnitVectors(new W(0, 1, 0), c.normalize()), l;
	}
	function h(e, t, n = .026, r = u.iron) {
		return d(e, new B(new ae(t.map((e) => new W(...e))), t.length * 6, n, 6, !1), r, 0, 0, 0, "UtilityPipe");
	}
	function g(e, t, n, r, i = 1.15, a = 1.5, o = !1) {
		f(e, i + .18, a + .18, .11, t, n, r, u.concrete, "WindowSurround"), f(e, i, a, .035, t, n, r + .075, u.glass, "WindowGlass");
		for (let o of [
			-i / 2,
			0,
			i / 2
		]) f(e, .045, a + .05, .07, t + o, n, r + .11, u.frame);
		for (let o of [
			-a / 2,
			a * .22,
			a / 2
		]) f(e, i + .07, .045, .07, t, n + o, r + .11, u.frame);
		if (f(e, i + .3, .1, .25, t, n - a / 2 - .12, r + .07, u.concrete, "WindowSill"), o) {
			for (let o = -i / 2; o <= i / 2 + .01; o += .18) f(e, .018, a + .05, .02, t + o, n, r + .23, u.iron, "WindowSecurityBar");
			for (let o = -a / 2; o <= a / 2 + .01; o += .28) f(e, i + .05, .018, .02, t, n + o, r + .24, u.iron);
		} else f(e, i * .18, a * .7, .012, t - i * .31, n - a * .08, r + .095, u.cream, "Curtain");
	}
	function _(e, t, n, r, i = 1.05, a = 2.25, o = !1) {
		f(e, i + .22, a + .18, .16, t, n + a / 2, r, u.concrete, "DoorSurround"), f(e, i, a, .065, t, n + a / 2, r + .11, u.wood, "TimberDoor");
		for (let o of [
			-i / 2 + .07,
			0,
			i / 2 - .07
		]) f(e, .045, a - .1, .04, t + o, n + a / 2, r + .16, u.woodDark);
		for (let o of [
			.3,
			a * .5,
			a - .22
		]) f(e, i - .06, .055, .04, t, n + o, r + .16, u.woodDark);
		if (o) {
			f(e, i * .76, a * .4, .015, t, n + a * .68, r + .148, u.glass);
			for (let o of [
				-i * .25,
				0,
				i * .25
			]) f(e, .025, a * .4, .02, t + o, n + a * .68, r + .17, u.woodDark);
		}
		f(e, .04, .16, .055, t + i * .3, n + 1, r + .2, u.iron), f(e, i, .28, .02, t, n + a + .05, r + .18, u.glass, "DoorTransom");
		for (let a = 0; a < 3; a++) f(e, i + .48 - a * .12, .09, .26 * (3 - a), t, n + .045 + a * .075, r + .3, u.concrete, "DoorStep");
		f(e, .18, .25, .08, t + i * .85, n + 1.45, r + .14, u.red, "LetterBox");
	}
	function v(e, t, n, r, i = .4) {
		let a = d(e, new we(i * .4, i * .28, i * .65, 8), u.terracotta, t, n + i * .325, r, "PottedPlant");
		d(e, new we(i * .35, i * .35, .02, 8), u.soil, t, n + i * .66, r), p(e, [
			t,
			n + i * .6,
			r
		], [
			t,
			n + i * 1.7,
			r
		], .018, u.woodDark);
		for (let a = 0; a < 11; a++) {
			let o = a * 2.399, s = i * (.22 + a % 3 * .13), l = d(e, c, a % 2 ? u.green : u.plant, t + Math.cos(o) * s, n + i * (.9 + a % 4 * .21), r + Math.sin(o) * s);
			l.scale.set(i * .29, i * .16, i * .22), l.rotation.z = o;
		}
		return a;
	}
	function y(e, t, n, r) {
		f(e, .76, .6, .3, t, n, r, u.cream, "AirConditioner");
		let i = d(e, new we(.21, .21, .018, 16), u.iron, t - .11, n, r + .16);
		i.rotation.x = Math.PI / 2;
		for (let i of [
			-.27,
			-.16,
			-.05,
			.06
		]) f(e, .016, .4, .02, t + i, n, r + .18, u.frame);
		for (let i of [
			-.16,
			-.04,
			.08,
			.2
		]) f(e, .43, .014, .02, t - .1, n + i, r + .19, u.frame);
		for (let i of [
			-.18,
			-.1,
			-.02,
			.06,
			.14
		]) f(e, .18, .017, .02, t + .25, n + i, r + .18, u.frame);
		for (let i of [-.29, .29]) p(e, [
			t + i,
			n - .3,
			r - .13
		], [
			t + i,
			n - .38,
			r + .24
		], .025);
		h(e, [
			[
				t + .39,
				n - .12,
				r
			],
			[
				t + .5,
				n - .2,
				r - .12
			],
			[
				t + .5,
				n - .6,
				r - .12
			]
		], .015, u.cream);
	}
	function b(e, t, n, r) {
		for (let i = 0; i < 2; i++) f(e, .2, .3, .1, t + i * .23, n, r, u.cream, "ElectricMeter"), f(e, .12, .12, .015, t + i * .23, n + .05, r + .06, u.glass);
		h(e, [
			[
				t,
				n - .2,
				r
			],
			[
				t,
				n - 1,
				r - .02
			],
			[
				t + .5,
				n - 1,
				r - .02
			]
		], .012);
	}
	function x(e, t, n, r, i = 2.6) {
		p(e, [
			t - i / 2,
			n - .25,
			r
		], [
			t - i / 2,
			n + .12,
			r
		], .022), p(e, [
			t + i / 2,
			n - .25,
			r
		], [
			t + i / 2,
			n + .12,
			r
		], .022), h(e, [
			[
				t - i / 2,
				n,
				r
			],
			[
				t,
				n - .07,
				r
			],
			[
				t + i / 2,
				n,
				r
			]
		], .009, u.iron);
		for (let a = 0; a < 4; a++) {
			let o = new ie();
			(a === 3 ? [
				[-.23, 0],
				[.23, 0],
				[.22, -.83],
				[.03, -.83],
				[0, -.38],
				[-.04, -.83],
				[-.24, -.83]
			] : [
				[-.16, 0],
				[-.29, -.06],
				[-.34, -.26],
				[-.21, -.3],
				[-.19, -.72],
				[.19, -.72],
				[.21, -.3],
				[.34, -.26],
				[.29, -.06],
				[.16, 0]
			]).forEach(([e, t], n) => n ? o.lineTo(e, t) : o.moveTo(e, t)), o.closePath();
			let s = new ye(o, 2);
			for (let e = 0; e < s.attributes.position.count; e++) {
				let t = s.attributes.position.getX(e), n = s.attributes.position.getY(e);
				s.attributes.position.setZ(e, Math.sin(t * 18 + n * 5) * .035);
			}
			s.computeVertexNormals(), d(e, s, [
				u.cloth,
				u.clothBlue,
				u.cloth,
				u.clothDark
			][a], t + (a - 1.5) * i * .22, n - .03, r + .025, "HangingLaundry"), f(e, .025, .055, .025, t + (a - 1.5) * i * .22 - .12, n, r + .02, u.woodDark);
		}
	}
	function S(e, t, n, r) {
		for (let i of [-.37, .37]) for (let a of [-.37, .37]) p(e, [
			t + i,
			n,
			r + a
		], [
			t + i,
			n + .4,
			r + a
		], .03, u.woodDark);
		d(e, new we(.52, .52, .87, 16), u.steel, t, n + .83, r, "RoofWaterTank");
		for (let i of [
			.42,
			.66,
			.98,
			1.25
		]) d(e, new U(.525, .018, 5, 16), u.iron, t, n + i, r).rotation.x = Math.PI / 2;
		d(e, new we(.55, .55, .07, 16), u.steel, t, n + 1.29, r), h(e, [
			[
				t + .51,
				n + .5,
				r
			],
			[
				t + .7,
				n + .5,
				r
			],
			[
				t + .7,
				n - .18,
				r
			]
		], .035, u.steel);
	}
	function w(e, t, n, r) {
		p(e, [
			t,
			n,
			r
		], [
			t,
			n + 1.4,
			r
		], .023), p(e, [
			t - .6,
			n + 1.02,
			r
		], [
			t + .6,
			n + 1.02,
			r
		], .018);
		for (let i of [
			-.46,
			-.23,
			0,
			.23,
			.46
		]) p(e, [
			t + i,
			n + .97,
			r - .18
		], [
			t + i,
			n + .97,
			r + .18
		], .011);
	}
	function T(e, t, n, r, i = 0, a = 0) {
		f(e, t + .3, .18, n + .3, i, r, a, u.concrete, "FlatRoofSlab");
		for (let o of [-n / 2, n / 2]) f(e, t + .12, .43, .13, i, r + .28, a + o, u.wall, "RoofParapet");
		for (let o of [-t / 2, t / 2]) f(e, .13, .43, n, i + o, r + .28, a, u.wall, "RoofParapet");
		S(e, i + t * .24, r + .1, a - n * .2), w(e, i - t * .26, r + .13, a - n * .22), p(e, [
			i - t * .4,
			r + .1,
			a - n * .25
		], [
			i - t * .4,
			r + .63,
			a - n * .25
		], .055, u.steel);
	}
	let E = (() => {
		let e = [], t = [], n = [];
		for (let n = 0; n <= 6; n++) {
			let r = -Math.PI / 2 + n * Math.PI / 6;
			for (let i of [-.23, .23]) e.push(Math.sin(r) * .12, Math.cos(r) * .065, i), t.push(n / 6, i < 0 ? 0 : 1);
		}
		for (let e = 0; e < 6; e++) {
			let t = e * 2;
			n.push(t, t + 1, t + 3, t, t + 3, t + 2);
		}
		let r = new L();
		return r.setAttribute("position", new a(e, 3)), r.setAttribute("uv", new a(t, 2)), r.setIndex(n), r.computeVertexNormals(), r;
	})();
	function D(e, n, r, i, o = 0, s = 0) {
		let c = .95, l = i + c, m = Math.hypot(r / 2 + .22, c), h = Math.atan2(c, r / 2 + .22);
		for (let r of [-1, 1]) {
			let i = new t();
			i.position.set(o, l, s), i.rotation.x = r * h, e.add(i), f(i, n + .4, .06, m, 0, -.015, r * m / 2, u.dark, "RoofUnderlay");
			let a = Math.ceil((n + .4) / .23), c = Math.ceil(m / .36);
			for (let e = 0; e < a; e++) for (let t = 0; t < c; t++) d(i, E, u.tile, -(n + .4) / 2 + .12 + e * .23, .035 + (c - t) * .009, r * (.18 + t * .36), "IndividualRoofTile");
		}
		p(e, [
			o - n / 2 - .25,
			l + .06,
			s
		], [
			o + n / 2 + .25,
			l + .06,
			s
		], .095, u.tile);
		for (let t of [-n / 2, n / 2]) {
			let n = new L();
			n.setAttribute("position", new a([
				t + o,
				i,
				s - r / 2,
				t + o,
				i,
				s + r / 2,
				t + o,
				l,
				s
			], 3)), n.setAttribute("uv", new a([
				0,
				0,
				1,
				0,
				.5,
				1
			], 2)), n.setIndex([
				0,
				1,
				2
			]), n.computeVertexNormals(), d(e, n, u.gable, 0, 0, 0, "GableWall");
			for (let n of [-1, 1]) p(e, [
				t + o,
				i,
				s + n * r / 2
			], [
				t + o,
				l,
				s
			], .05, u.concrete);
		}
	}
	function O(e, n, r, i, a = 2, o = .75, s = u.tin) {
		let c = new t();
		c.position.set(n, r, i), c.rotation.x = .12, e.add(c), f(c, a, .035, o, 0, 0, o / 2, s, "CorrugatedAwning");
		for (let e = -a / 2; e < a / 2; e += .12) f(c, .025, .036, o, e, .025, o / 2, s);
		for (let t of [-a / 2 + .08, a / 2 - .08]) p(e, [
			n + t,
			r - .35,
			i + .04
		], [
			n + t,
			r - .1,
			i + o * .85
		], .02, u.woodDark);
	}
	function k(e, t, n, r, i = 0) {
		f(e, t + .25, .18, 1.05, i, n, r - .44, u.concrete, "BalconySlab"), f(e, t + .1, .32, .13, i, n + .22, r, u.wall, "BalconyBase");
		for (let a = -t / 2; a <= t / 2 + .01; a += .24) f(e, .025, .65, .025, i + a, n + .68, r, u.iron, "BalconyRailing");
		f(e, t + .15, .045, .06, i, n + 1.02, r, u.iron);
		for (let a of [-1, 1]) {
			for (let o = 0; o < 1; o += .23) f(e, .025, .83, .025, i + a * t / 2, n + .59, r - o, u.iron);
			f(e, .045, .04, .98, i + a * t / 2, n + 1.02, r - .46, u.iron);
		}
		x(e, i, n + 1.4, r - .06, Math.min(2.6, t - .7));
		for (let a of [-1, 1]) v(e, i + a * (t / 2 - .35), n + .12, r - .3, .35);
	}
	function j(e, t, n, r) {
		h(e, [
			[
				t,
				n,
				r
			],
			[
				t,
				n - .3,
				r + .12
			],
			[
				t,
				n - 1,
				r + .12
			],
			[
				t,
				.4,
				r + .12
			],
			[
				t + .12,
				.2,
				r + .2
			]
		], .043, u.steel);
		for (let i = 1; i < n; i += 1.15) f(e, .16, .06, .16, t, i, r + .12, u.iron);
	}
	function M(e, n, r, i) {
		let a = new t();
		a.name = "ResidentBicycle", a.position.set(n, r, i), e.add(a);
		for (let e of [-.53, .53]) {
			d(a, new U(.31, .025, 6, 18), u.dark, e, .34, 0), d(a, new U(.28, .012, 5, 18), u.steel, e, .34, .002);
			for (let t = 0; t < 12; t++) {
				let n = t * Math.PI / 6;
				p(a, [
					e,
					.34,
					.01
				], [
					e + Math.cos(n) * .28,
					.34 + Math.sin(n) * .28,
					.01
				], .004, u.steel);
			}
		}
		for (let [e, t] of [
			[[
				-.53,
				.34,
				0
			], [
				-.18,
				.81,
				0
			]],
			[[
				-.18,
				.81,
				0
			], [
				.15,
				.34,
				0
			]],
			[[
				.15,
				.34,
				0
			], [
				-.53,
				.34,
				0
			]],
			[[
				-.18,
				.81,
				0
			], [
				.4,
				.86,
				0
			]],
			[[
				.4,
				.86,
				0
			], [
				.15,
				.34,
				0
			]],
			[[
				.4,
				.86,
				0
			], [
				.53,
				.34,
				0
			]],
			[[
				.15,
				.34,
				0
			], [
				.02,
				.23,
				0
			]]
		]) p(a, e, t, .018, u.iron);
		return f(a, .27, .045, .13, -.18, .86, 0, u.dark), p(a, [
			.4,
			.86,
			0
		], [
			.36,
			1.04,
			0
		], .018), p(a, [
			.36,
			1.04,
			-.15
		], [
			.36,
			1.04,
			.15
		], .016), f(a, .37, .035, .22, -.53, .72, 0, u.iron), a;
	}
	function N(e, t, n, r) {
		for (let i of [-.43, .43]) f(e, .13, .78, .48, t + i, n + .39, r, u.concrete);
		f(e, 1.1, .15, .65, t, n + .85, r, u.concrete, "OutdoorSink"), f(e, .72, .025, .38, t, n + .94, r, u.iron), f(e, .6, .025, .27, t, n + .96, r, u.steel), h(e, [
			[
				t + .35,
				n + .92,
				r - .2
			],
			[
				t + .35,
				n + 1.18,
				r - .2
			],
			[
				t + .15,
				n + 1.18,
				r - .2
			]
		], .023, u.steel), d(e, new we(.18, .14, .28, 10), u.blue, t + .65, n + .14, r + .08, "WaterBucket"), h(e, [
			[
				t + .48,
				n + .3,
				r + .08
			],
			[
				t + .65,
				n + .52,
				r + .08
			],
			[
				t + .82,
				n + .3,
				r + .08
			]
		], .012, u.steel);
	}
	function P(e, n, r, i, a = 0) {
		for (let r of [-1, 1]) {
			let o = new t();
			o.position.set(a + r * n / 2, 0, -.3), o.rotation.y = r * Math.PI / 2, e.add(o);
			for (let e = 0; e < i; e++) g(o, 0, 1.65 + e * 3.05, 0, 1, 1.4, e === 0);
		}
		for (let n = 0; n < i; n++) {
			let i = new t();
			i.position.set(a, 0, -r / 2), i.rotation.y = Math.PI, e.add(i), g(i, 0, 1.65 + n * 3.05, 0, 1.15, 1.35, n === 0);
		}
	}
	function F(e, t, n, r = 0) {
		f(e, t + .45, .18, n + .5, r, .09, 0, u.concrete, "StonePlinth"), b(e, r - t * .32, 1.75, n / 2 + .1), v(e, r - t * .44, .18, n / 2 + .12, .48), v(e, r + t * .39, .18, n / 2 + .14, .4), N(e, r + t * .29, .18, n / 2 + .3), f(e, .36, .4, .3, r - t * .35, .38, n / 2 + .2, u.blue, "ResidentBucket"), f(e, .12, .25, .12, r, 2.8, n / 2 + .15, u.iron, "PorchLamp");
	}
	function I(e = 0) {
		let n = new t();
		if (n.name = "Residential_" + String.fromCharCode(65 + e), n.userData.variant = e, n.userData.reference = ke[e], e === 0 || e === 4) {
			let t = e === 4, r = t ? 4.35 : 5.8, i = 3.6, a = 3.05, o = t ? -1.05 : 0, s = i / 2;
			f(n, r, a, i, o, a / 2 + .18, 0, u.wall, "ResidenceWalls"), D(n, r, i, a + .18, o), _(n, o, .2, s + .05, 1.02, 2.22, !1);
			for (let e of [-1, 1]) g(n, o + e * r * .31, 1.75, s + .05, 1, 1.4, !t);
			P(n, r, i, 1, o), F(n, r, i, o);
			for (let e of [-1, 1]) for (let t = 0; t < 3; t++) for (let i = 0; i < 4; i++) f(n, .22, .08, .02, o + r * .34 * e + i * .23 - .34 + t % 2 * .1, .32 + t * .09, s + .055, u.red, "ExposedBrick");
			if (!t) M(n, o + r * .47, .18, s + .6), O(n, o, 2.7, s + .08, 1.6, .45, u.concrete);
			else {
				let e = 2.2;
				O(n, e, 2.75, .2, 1.9, 2.8);
				for (let t of [e - .85, e + .85]) p(n, [
					t,
					.18,
					2.8
				], [
					t,
					2.45,
					2.8
				], .05, u.woodDark);
				for (let t = 0; t < 9; t++) f(n, 1.9, .16, .045, e, .5 + t * .23, .18, u.woodDark, "TimberSideScreen");
				N(n, e, .18, 1.6), v(n, e + .65, .18, 2.5, .33);
				for (let e of [-2.2, .7]) {
					f(n, 1.65, .65, .22, e, .5, 2.72, u.concrete, "CourtyardWall");
					for (let t = 0; t < 5; t++) f(n, .14, .23, .22, e - .66 + t * .33, .94, 2.72, u.concrete);
					f(n, 1.8, .1, .34, e, 1.12, 2.72, u.concrete);
				}
				x(n, -1.35, 1.65, 2.6, 2), v(n, -2.7, .18, 2.3, .5);
			}
		} else if (e === 3) {
			let e = 4.4, t = e / 2;
			f(n, 7.4, .18, e + .5, 0, .09, 0, u.concrete, "StonePlinth"), f(n, 7, 3, .18, 0, 3 / 2, -e / 2, u.wall);
			for (let t of [
				-7 / 2,
				0,
				7 / 2
			]) f(n, .24, 3, e, t, 3 / 2, 0, u.wall, "ShopPillar");
			f(n, 7, 2.95, e, 0, 4.55, 0, u.wall, "UpperResidence");
			for (let e of [-1.75, 1.75]) g(n, e, 4.65, t + .04, 2.2, 1.65), v(n, e + .65, 3.78, t + .15, .32);
			x(n, -1.75, 4.7, t + .33, 2.1), y(n, -3.05, 4.5, t + .23), T(n, 7, e, 6.13), j(n, 3.58, 6.4, t + .08), P(n, 7, e, 2);
			for (let e of [
				3.53,
				3.6,
				3.67
			]) h(n, [
				[
					-3.45,
					e,
					t + .1
				],
				[
					-1.75,
					e - .06,
					t + .15
				],
				[
					0,
					e,
					t + .11
				],
				[
					1.75,
					e - .045,
					t + .15
				],
				[
					3.45,
					e,
					t + .1
				]
			], .018, u.dark);
			f(n, 1.18, .78, 1.1, 2.25, 6.62, -1.22, u.tin, "RooftopUtilityShed"), O(n, 2.25, 7.05, -1.82, 1.35, 1.25, u.red), v(n, -2.55, 6.24, -1.25, .38);
			for (let [e, r] of [[-1.75, u.grocery], [1.75, u.repair]]) f(n, 3.25, .67, .14, e, 3.06, t + .15, r, "ShopSignboard"), O(n, e, 2.66, t + .18, 3.35, .76, e < 0 ? u.blue : u.red);
			f(n, 2.8, 2.2, .12, -1.75, 1.25, -.65, u.woodDark, "GroceryShelfBack");
			for (let e of [
				.38,
				.9,
				1.43,
				1.96
			]) {
				f(n, 2.8, .055, .45, -1.75, e, -.4, u.woodDark);
				for (let t = 0; t < 12; t++) {
					let r = -3 + t * .22;
					d(n, new we(.065, .07, .22, 7), t % 3 ? u.green : u.red, r, e + .14, -.32, "ShopJar"), f(n, .08, .07, .008, r, e + .14, -.24, u.paper);
				}
			}
			f(n, 2.55, .8, .65, -1.75, .52, t - .55, u.woodDark, "GroceryCounter");
			for (let e = 0; e < 9; e++) f(n, .32, .22, .33, -2.78 + e % 6 * .4, .94 + Math.floor(e / 6) * .24, t - .58, e % 3 ? u.paper : u.red, "GroceryGoods");
			for (let e = 0; e < 5; e++) f(n, .57, .4, .5, -3 + e % 2 * .62, .32 + Math.floor(e / 2) * .4, t + .1, u.paper, "ShopCarton");
			for (let e = 0; e < 11; e++) f(n, 3.15, .065, .08, 1.75, 2.6 - e * .065, t + .05, u.blue, "RollerShutterSlat");
			f(n, 2.8, 1.05, .1, 1.75, 1.38, .28, u.woodDark, "WorkshopToolBoard");
			for (let e = 0; e < 7; e++) {
				let t = .64 + e * .35;
				p(n, [
					t,
					1.67,
					.36
				], [
					t,
					1.25,
					.36
				], .024, u.steel), d(n, new U(.055, .017, 5, 9), u.steel, t, 1.7, .37);
			}
			f(n, 2.7, .1, .7, 1.75, .89, .86, u.woodDark, "RepairWorkbench");
			for (let e of [.58, 2.92]) f(n, .55, .75, .62, e, .45, .86, u.frame);
			f(n, .48, .06, .42, 1.65, .48, 1.55, u.woodDark);
			for (let e of [1.48, 1.82]) for (let t of [1.4, 1.7]) f(n, .045, .46, .045, e, .23, t, u.woodDark);
			M(n, 2.9, .18, t + .55), v(n, -3.65, .18, t + .2, .42);
		} else {
			let t = e === 2, r = e === 5, i = t ? 5.3 : 4.8, a = 4.25, o = r ? -.8 : 0, s = a / 2;
			if (f(n, i, 3.1, a, o, 1.73, 0, u.wall, "GroundResidence"), _(n, o + (r ? .72 : -.65), .2, s + .03, 1.05, 2.22, !0), g(n, o + (r ? -.62 : i * .24), 1.72, s + .03, r ? .8 : 1.2, 1.47, !0), r && _(n, o - i * .38, .2, s + .03, .64, 1.85, !1), F(n, i, a, o), P(n, i, a, t ? 3 : 2, o), f(n, i, 3.03, a - .92, o, 4.79, -.46, u.wall, "UpperResidence"), g(n, o + .62, 4.85, s - .92 + .05, 1.55, 1.64), _(n, o - 1.25, 3.3, s - .92 + .05, .82, 2.1, !0), k(n, i - .12, 3.3, s + .12, o), y(n, o + i / 2 - .46, 5.62, s - .7), t) {
				f(n, i, 2.8, a, o, 7.72, 0, u.wall, "ThirdStorey"), f(n, i - .32, 2.13, .03, o, 7.75, s + .04, u.glass, "EnclosedSunroom");
				for (let e = 0; e <= 6; e++) f(n, .055, 2.24, .1, o - i / 2 + .16 + e * (i - .32) / 6, 7.75, s + .1, u.frame, "SunroomMullion");
				for (let e of [
					6.65,
					8.4,
					8.88
				]) f(n, i - .26, .055, .1, o, e, s + .1, u.frame);
				f(n, .34, 1.75, .02, o - i * .37, 7.65, s + .08, u.cloth), v(n, o + i * .34, 6.78, s + .15, .42), T(n, i, a, 9.17, o), j(n, o + i / 2 + .1, 9.48, s + .03);
			} else if (T(n, i, a, 6.4, o), j(n, o + i / 2 + .1, 6.73, s + .03), r) {
				O(n, o, 2.94, s + .08, i + .22, .84), y(n, o - i * .32, 2.45, s + .25);
				let e = 2.65, t = 1.95;
				f(n, t, 2.35, a, e, 1.35, 0, u.tin, "SideSheetMetalShed"), O(n, e, 2.62, -a / 2, t + .3, a + .26), _(n, e, .2, s + .04, 1, 1.85, !1);
				for (let r = e - t / 2; r < e + t / 2; r += .11) f(n, .025, 2.23, .025, r, 1.35, s + .035, u.steel);
				M(n, o + .9, .18, s + .74);
				for (let e = 0; e < 4; e++) for (let t = 0; t < 4; t++) {
					let r = d(n, new we(.07, .07, .45, 7), u.wood, o + 1.65 + t % 4 * .13, .27 + e * .13, s + .36);
					r.rotation.x = Math.PI / 2;
				}
				d(n, new we(.27, .26, .78, 12), u.blue, o + 2.15, .59, s + .62, "WaterBarrel");
			} else O(n, o - .65, 2.74, s + .1, 1.6, .65), M(n, o + i * .3, .18, s + .75);
		}
		return n.updateMatrixWorld(!0), n;
	}
	let R = null;
	function z(e = 0) {
		R ||= {
			grey: l("village-grey", "#ffffff"),
			red: l("village-red", "#ffffff"),
			stone: l("village-stone", "#ffffff"),
			peeling: l("village-peeling", "#ffffff")
		};
		let n = new t();
		n.name = "OldVillage_" + String.fromCharCode(65 + e), n.userData.variant = e;
		let r = e === 1 || e === 5, i = e === 4, a = [
			R.grey,
			R.red,
			R.stone,
			R.peeling,
			R.grey,
			R.grey
		][e], o = i ? 8 : 4.65, s = 3.8, c = s / 2;
		function m(e, t, r, i = 1, a = 1.25) {
			g(n, e, t, r, i, a, !1);
			for (let o of [-1, 1]) {
				f(n, i * .43, a + .06, .06, e + o * i * .3, t, r + .16, u.woodDark, "TimberShutter");
				for (let s = 0; s < 8; s++) f(n, i * .38, .026, .04, e + o * i * .3, t - a * .43 + s * a * .12, r + .2, u.wood, "ShutterSlat");
			}
		}
		function y(e, t, r) {
			f(n, .42, .06, .38, e, t + .45, r, u.woodDark, "TimberStool");
			for (let i of [-.15, .15]) for (let a of [-.13, .13]) p(n, [
				e + i,
				t,
				r + a
			], [
				e + i * .8,
				t + .43,
				r + a * .8
			], .028, u.woodDark);
		}
		function S(e, t, r, i = .22, a = .44) {
			d(n, new we(i, i * .68, a, 12, 1, !0), u.woodDark, e, t + a / 2, r, "WovenBasket");
			for (let o = 0; o < 9; o++) {
				let s = (o + .5) * a / 9, c = i * (.68 + .32 * s / a);
				d(n, new U(c, .009, 4, 14), u.paper, e, t + s, r).rotation.x = Math.PI / 2;
			}
			for (let o = 0; o < 16; o++) {
				let s = o * Math.PI / 8;
				p(n, [
					e + Math.cos(s) * i * .7,
					t,
					r + Math.sin(s) * i * .7
				], [
					e + Math.cos(s) * i,
					t + a,
					r + Math.sin(s) * i
				], .008, u.paper);
			}
		}
		function C(e, t, r) {
			let i = d(n, new we(.39, .39, .025, 20), u.woodDark, e, t, r, "WinnowingTray");
			i.rotation.x = Math.PI / 2, d(n, new U(.39, .025, 5, 20), u.paper, e, t, r + .025);
			for (let i = -4; i <= 4; i++) {
				let a = i * .075, o = Math.sqrt(.37 * .37 - a * a);
				p(n, [
					e - o,
					t + a,
					r + .025
				], [
					e + o,
					t + a,
					r + .025
				], .006, u.paper), p(n, [
					e + a,
					t - o,
					r + .028
				], [
					e + a,
					t + o,
					r + .028
				], .006, u.paper);
			}
		}
		function w() {
			if (e === 3) {
				v(n, -1.65, .18, 2.8, .36), v(n, 1.65, .18, 2.8, .36);
				return;
			}
			for (let e of [-1.65, 1.65]) {
				for (let t = 0; t < 3; t++) for (let r = 0; r < 4; r++) f(n, .35, .19, .3, e - .55 + r * .37 + t % 2 * .035, .28 + t * .21, 3.05, R.stone, "CourtyardStoneBlock");
				f(n, 1.65, .1, .42, e, .89, 3.05, u.concrete), v(n, e, .94, 3.05, .28);
			}
		}
		function T() {
			let t = o / 2 + .82;
			O(n, t, 2.7, -1.55, 1.85, 4.25, u.tin);
			for (let e of [t - .78, t + .78]) p(n, [
				e,
				.18,
				2.55
			], [
				e,
				2.23,
				2.55
			], .048, u.woodDark);
			if (e === 0 || e === 2) {
				for (let e = 0; e < 9; e++) f(n, 1.7, .17, .05, t, .49 + e * .22, -1.43, u.woodDark, "SideShedPlanks");
				for (let e = 0; e < 10; e++) f(n, .1, 2.14, 3.6 / 11, t + .85, 1.25, -1.5 + e * .37, u.woodDark);
			} else {
				for (let e = 0; e < 12; e++) p(n, [
					t + .85,
					.2,
					-1.55 + e * .35
				], [
					t + .85,
					2.24,
					-1.55 + e * .35
				], .019, u.woodDark);
				for (let e = 0; e < 9; e++) p(n, [
					t + .85,
					.3 + e * .22,
					-1.55
				], [
					t + .85,
					.3 + e * .22,
					2.65
				], .014, u.paper);
			}
			if (N(n, t, .18, 1.43), S(t + .55, .18, 2.35, .23, .6), y(t - .3, .18, 2.54), C(t, .98, -1.36), x(n, t, 2.15, .55, 1.3), e === 2) {
				h(n, [
					[
						t - .6,
						2.18,
						.1
					],
					[
						t - .75,
						1.4,
						.1
					],
					[
						t - .58,
						.85,
						.1
					],
					[
						t - .36,
						1.43,
						.1
					],
					[
						t - .6,
						2.18,
						.1
					]
				], .018, u.paper);
				for (let e = 0; e < 7; e++) h(n, [
					[
						t - .1 + e * .07,
						2.1,
						.2
					],
					[
						t - .27 + e * .07,
						1.1,
						.2
					],
					[
						t + .18 + e * .04,
						.65,
						.2
					]
				], .009, u.green);
			}
		}
		if (f(n, o, 3.1, s, 0, 1.73, 0, a, "RuralMasonry"), f(n, o + .4, .18, s + .55, 0, .09, 0, R.stone, "VillageStonePlinth"), i) {
			n.children.find((e) => e.name === "RuralMasonry").removeFromParent(), f(n, o, 3.1, .16, 0, 1.73, -s / 2, a);
			for (let e of [
				-o / 2,
				0,
				o / 2
			]) f(n, .25, 3.1, s, e, 1.73, 0, a);
			for (let e of [-2, 2]) {
				D(n, 3.95, s, 3.28, e), O(n, e, 2.76, c + .05, 4.06, .7, u.tin);
				for (let t of [-1.73, 1.73]) p(n, [
					e + t,
					.18,
					c + .73
				], [
					e + t,
					2.6,
					c + .73
				], .055, u.woodDark);
			}
			f(n, 2, .55, .1, -2, 2.86, c + .09, u.grocery, "OldGrocerySign"), f(n, 3.3, 2.2, .12, -2, 1.35, -.85, u.woodDark);
			for (let e of [
				.45,
				.95,
				1.45,
				1.95
			]) {
				f(n, 3.3, .06, .44, -2, e, -.65, u.woodDark);
				for (let t = 0; t < 11; t++) {
					let r = -3.4 + t * .27;
					d(n, new we(.07, .075, .22, 7), t % 3 ? u.green : u.red, r, e + .14, -.52, "GroceryJar"), f(n, .075, .07, .008, r, e + .14, -.44, u.paper);
				}
			}
			for (let e of [-3.78, -.22]) for (let t = 0; t < 5; t++) f(n, .07, 2.02, .06, e + (e < -2 ? 1 : -1) * t * .1, 1.35, c + .09, u.wood, "FoldingShopShutter");
			_(n, 1.2, .18, c + .04, 1.22, 2.26, !1), m(2.8, 1.6, c + .06, 1.15, 1.1), f(n, 1.2, .1, .66, 2.65, .94, c + .5, u.woodDark, "VillageWorkbench");
			for (let e of [2.16, 3.14]) f(n, .06, .75, .44, e, .52, c + .5, u.woodDark);
			for (let e of [-3, -2.25]) S(e, .18, c + .62, .28, .62);
			S(-1.28, .18, c + .58, .2, .45), C(.35, 1.6, c + .18), y(2.8, .18, c + 1.05), M(n, 3.6, .18, c + .85);
		} else {
			_(n, 0, .2, c + .04, 1.08, 2.24, e === 1), m(-1.47, 1.72, c + .04, .9, 1.26), e === 1 || e === 5 ? g(n, 1.42, 1.72, c + .04, .92, 1.35, !0) : m(1.47, 1.72, c + .04, .9, 1.26);
			for (let e of [-1, 1]) {
				let i = new t();
				i.position.set(e * o / 2, 0, -.25), i.rotation.y = e * Math.PI / 2, n.add(i), g(i, 0, 1.65, 0, .9, 1.25, !1), r && g(i, 0, 4.8, 0, .95, 1.3);
			}
			if (r) {
				f(n, o, 3.02, s - .82, 0, 4.79, -.41, a, "RuralUpperStorey"), _(n, -1.1, 3.28, c - .8, .85, 2.1, !1), g(n, .8, 4.8, c - .78, 1.38, 1.54), f(n, o + .18, .17, 1.08, 0, 3.27, c - .36, u.concrete, "VillageBalcony");
				for (let e = -o / 2; e <= o / 2 + .01; e += .24) f(n, .035, .89, .035, e, 3.87, c + .15, u.woodDark, "TimberBalconyBaluster");
				p(n, [
					-o / 2,
					4.35,
					c + .15
				], [
					o / 2,
					4.35,
					c + .15
				], .045, u.woodDark);
				for (let e of [-o / 2, o / 2]) p(n, [
					e,
					3.3,
					c + .15
				], [
					e,
					6.3,
					c + .15
				], .055, u.woodDark);
				x(n, .35, 4.65, c + .1, 2.2), v(n, -1.9, 3.36, c - .15, .38), v(n, 1.88, 3.36, c - .15, .37), D(n, o, s, 6.32), j(n, o / 2 + .08, 6.3, c + .05);
			} else D(n, o, s, 3.28);
			if (w(), T(), N(n, -1.35, .18, c + .31), v(n, -2.15, .18, c + .28, .48), v(n, 1.85, .18, c + .32, .36), S(1.65, .18, c + .75, .2, .4), y(1.05, .18, c + .85), r || x(n, -1.25, 1.55, c + .64, 1.85), (e === 0 || e === 3) && C(1.65, .67, c + .6), e === 3) {
				n.traverse((e) => {
					e.name === "CourtyardStoneBlock" && (e.visible = !1);
				});
				for (let e of [-1.65, 1.65]) {
					for (let t = 0; t < 9; t++) p(n, [
						e - .7 + t * .18,
						.18,
						3.07
					], [
						e - .7 + t * .18,
						.87,
						3.07
					], .018, u.woodDark);
					for (let t of [.42, .72]) p(n, [
						e - .77,
						t,
						3.07
					], [
						e + .77,
						t,
						3.07
					], .02, u.paper);
				}
			}
		}
		n.traverse((e) => {
			if (e.name === "GableWall") {
				let t = a.clone();
				t.side = 2, e.material = t;
			}
		});
		let E = [];
		return n.traverse((e) => {
			e.visible || E.push(e);
		}), E.forEach((e) => e.removeFromParent()), b(n, -o / 2 + .3, 2, c + .09), h(n, [[
			-o / 2 + .3,
			2.2,
			c + .03
		], [
			-o / 2 + .3,
			3.15,
			c + .03
		]], .011, u.iron), n.updateMatrixWorld(!0), n;
	}
	return {
		build: I,
		buildRural: z
	};
}
function Ae(e, t, n = {}) {
	let r = G(n), i = [], a = [], o = t.colliders.filter((e) => e.name.startsWith("Shop_")).sort((e, t) => t.min[2] + t.max[2] - (e.min[2] + e.max[2])), s = 0;
	for (let t of o) {
		let n = e.getObjectByName(t.name);
		if (!n) throw Error("Residential slot not found: " + t.name);
		let o = t.min[0] + t.max[0] > 0 ? -1 : 1, c = o < 0 ? s++ % 6 : 4, l = r.build(c), u = new H().setFromObject(l), d = u.getSize(new W()), f = u.getCenter(new W()), p = Math.min(1, (t.max[2] - t.min[2] - .12) / d.x, (t.max[0] - t.min[0] - .12) / d.z);
		l.scale.setScalar(p), l.rotation.y = o < 0 ? -Math.PI / 2 : Math.PI / 2;
		let m = new W(f.x * p, 0, f.z * p).applyAxisAngle(new W(0, 1, 0), l.rotation.y);
		l.position.set((t.min[0] + t.max[0]) / 2 - m.x, -u.min.y * p, (t.min[2] + t.max[2]) / 2 - m.z), l.userData.original = t.name, n.removeFromParent(), e.add(l), l.updateWorldMatrix(!0, !0);
		let h = new H().setFromObject(l);
		a.push(h), i.push(l);
	}
	return {
		instances: i,
		colliders: a,
		replacedNames: o.map((e) => e.name)
	};
}
//#endregion
//#region src/referenceFoliage.js
function je(e = !1) {
	let r = new C({
		color: e ? "#d4d7d8" : "#6e5e40",
		roughness: .98
	}), i = e ? null : new ee().load(V("/images/reference-pass2/lychee-leaf-cluster-v2.png"));
	i && (i.colorSpace = A, i.anisotropy = 8);
	let a = new C({
		map: i,
		color: e ? "#d4d7d8" : "#f0edca",
		roughness: .96,
		side: 2,
		alphaTest: .45,
		shadowSide: 2
	}), o = new we(.65, 1, 1, 7), s = new T(1, 1), c = (e, t, i, a) => {
		let s = i.clone().sub(t), c = new n(o, r);
		c.position.copy(t).add(i).multiplyScalar(.5), c.scale.set(a, s.length(), a), c.quaternion.setFromUnitVectors(new W(0, 1, 0), s.normalize()), c.castShadow = c.receiveShadow = !0, e.add(c);
	};
	return function(e = 7, r = 0) {
		let i = new t();
		i.name = "REFERENCE_BRANCHING_TREE", c(i, new W(), new W(.08, e * .83, 0), e * .025);
		for (let t = 0; t < 3; t++) for (let o = 0; o < 7; o++) {
			let l = o * Math.PI * 2 / 7 + t * .8 + r, u = e * (.23 - t * .035), d = e * (.6 + t * .13), f = new W(Math.cos(l) * u, d, Math.sin(l) * u);
			c(i, new W(.03, d - e * .19, 0), f, e * (.0075 - t * .0012));
			let p = new n(s, a);
			p.position.copy(f), p.position.y += e * .05, p.scale.set(e * (.49 - t * .055), e * (.46 - t * .04), 1), p.rotation.set(Math.sin(l * 3 + r) * .6, l + Math.PI / 2, Math.sin(l + t) * .23), p.castShadow = p.receiveShadow = !0, i.add(p);
		}
		return i;
	};
}
//#endregion
//#region src/hillsideVillage.js
var Me = [
	{
		variant: 0,
		x: -82,
		z: -132,
		yaw: .045
	},
	{
		variant: 1,
		x: -68,
		z: -130,
		yaw: -.055
	},
	{
		variant: 2,
		x: -53,
		z: -122,
		yaw: .045
	},
	{
		variant: 3,
		x: -79,
		z: -115,
		yaw: -.045
	},
	{
		variant: 4,
		x: -64,
		z: -114,
		yaw: .025
	},
	{
		variant: 5,
		x: -46,
		z: -114,
		yaw: -.045
	}
];
function Ne(e, { textureFactory: r, anisotropy: i = 4, compact: a = !1 } = {}) {
	let o = G({
		textureFactory: r,
		anisotropy: i
	}), s = new t();
	s.name = "Northwest_Hillside_Village";
	let c = [], l = [], u = [], d = [], f = new ve(1, 1, 1), p = r ? r("village-grass") : new ee().load(V("/images/terrain/t_grass2.png"));
	p && (p.colorSpace = A, p.wrapS = p.wrapT = pe, p.anisotropy = i);
	let m = new C({
		name: "VillageEarth",
		color: "#b4bda0",
		roughness: 1,
		...p ? { map: p } : {}
	}), h = r ? r("village-stone") : new ee().load(V("/images/residential/village-stone.jpg"));
	h && (h.colorSpace = A, h.anisotropy = i, h.wrapS = h.wrapT = pe);
	let g = new C({
		name: "VillageGravel",
		color: "#c5b89b",
		roughness: 1,
		...h ? { map: h } : {}
	});
	function _(e, t, r, i, a, o, c) {
		let l = f.clone(), d = l.attributes.uv, p = [
			[a, .16],
			[a, .16],
			[i, a],
			[i, a],
			[i, .16],
			[i, .16]
		];
		for (let e = 0; e < d.count; e++) {
			let [t, n] = p[Math.floor(e / 4)];
			d.setXY(e, d.getX(e) * t / 4, d.getY(e) * n / 4);
		}
		let m = new n(l, c);
		return m.name = e, m.position.set(t, o - .08, r), m.scale.set(i, .16, a), m.receiveShadow = !0, s.add(m), u.push({
			name: e,
			min: [
				t - i / 2,
				o - .16,
				r - a / 2
			],
			max: [
				t + i / 2,
				o,
				r + a / 2
			]
		}), m;
	}
	_("VillageEarthClearing", -64, -123, 50, 30, .025, m);
	function v(e, t, n, r) {
		let i = _("VillageFootpath", e, t, n, r, .055, g);
		return d.push({
			min: [e - n / 2, t - r / 2],
			max: [e + n / 2, t + r / 2]
		}), i;
	}
	a ? (v(-64, -109, 50, 2.7), v(-94, -109, 14, 2.7)) : (v(-42, -109, 86, 2.7), v(0, -104, 2.7, 11)), v(-72.8, -119.5, 2.1, 20), v(-57.7, -117, 2.1, 15), v(-40, -113, 2, 9);
	for (let e of Me) {
		let t = o.buildRural(e.variant);
		t.position.set(e.x, 0, e.z), t.rotation.y = e.yaw, t.userData.settlement = "northwest", s.add(t), t.updateWorldMatrix(!0, !0), l.push(new H().setFromObject(t)), c.push(t);
	}
	if (a) {
		let e = je(!!r);
		for (let [t, [n, r]] of [
			[-87, -119],
			[-75, -135],
			[-58, -135],
			[-41, -126],
			[-45, -110]
		].entries()) {
			let i = e(4.8 + t * .15, t * 2.7);
			i.position.set(n, .025, r), s.add(i), l.push(new H(new W(n - .17, 0, r - .17), new W(n + .17, 5, r + .17)));
		}
	}
	if (a) {
		s.position.set(126, 0, 107);
		for (let e of l) e.translate(s.position);
		for (let e of u) e.min[0] += 126, e.max[0] += 126, e.min[2] += 107, e.max[2] += 107;
		for (let e of d) e.min[0] += 126, e.max[0] += 126, e.min[1] += 107, e.max[1] += 107;
	}
	return e.add(s), e.updateMatrixWorld(!0), {
		group: s,
		houses: c,
		colliders: l,
		walkAreas: u,
		paths: d
	};
}
//#endregion
//#region src/districtPlacement.js
var K = [[-30, -14], [-30, 32]], Pe = [
	[-39, -25],
	[-39, -7],
	[-39, 11],
	[-39, 29]
], Fe = {
	x: -29,
	z: 8
}, Ie = [
	[-7, 7],
	[8, 9],
	[-6, -13],
	[8, -14],
	[-25.4, 3],
	[-28, 26],
	[29, -8],
	[30, -24],
	[29, 18],
	[12, -24],
	[-10, 38],
	[6, 38],
	[29, 38]
], Le = [
	[29, -8],
	[30, -24],
	[29, 18],
	[29, 38]
], Re = [[-25.8, -17], [-30.8, 35.2]], ze = [
	[
		-28,
		20,
		3
	],
	[
		-22,
		12,
		2
	],
	[
		-26,
		12,
		1
	]
], Be = [
	-21,
	-3,
	39
], Ve = [
	{
		id: "port",
		name: "港口",
		point: [
			-29,
			1,
			26
		]
	},
	{
		id: "industry",
		name: "工业",
		point: [
			-23,
			4,
			-30
		]
	},
	{
		id: "housing",
		name: "住宅",
		point: [
			22,
			3,
			-28
		]
	},
	{
		id: "commerce",
		name: "商贸",
		point: [
			18,
			2,
			28
		]
	}
], He = {
	port: [
		-29,
		0,
		13
	],
	factory: [
		-15.2,
		0,
		-27
	],
	housing: [
		22,
		0,
		-22
	],
	school: [
		48,
		0,
		-32
	],
	minghua: [
		98,
		0,
		-18
	]
};
Object.freeze([
	1,
	4,
	2,
	0,
	8,
	5,
	3,
	6,
	7
]);
var q = (e, t, n, r, i, a = {}) => ({
	id: e,
	chapter: t,
	kind: n,
	title: r,
	text: i,
	...a
}), Ue = (e, t, n, r) => ({
	id: e,
	label: t,
	result: n,
	effects: r
});
q("approval", "arrival", "stamp", "把批复收进建设档案", "阅读一页根据历史背景编写的批复节录，拖动印章到收录框。你是受邀记录建设过程的青年记录员；收录动作不代表你审批工业区。", {
	source: "archives",
	effect: [
		0,
		2,
		0,
		1
	]
}), q("blast", "quarry", "blast", "开山作业 · 现场演示", "先确认人员撤离、警戒信号与施工记录，再启动情境演示。这里只模拟现场见证，不教授真实爆破操作。", {
	source: "quarry",
	effect: [
		2,
		1,
		1,
		0
	]
}), q("allocation1", "quarry", "allocation", "第一轮 · 建设推演", "把四枚建设印章分配到真实街区的四个区域。可以拖放，也可先点印章再点区域。推演只改变游戏展示，不改写历史。", { requires: ["blast"] }), q("port_demand", "quarry", "decision", "新情况 · 码头需要交接办法", "你把更多印章放在港口，工友带来了堆场与运输衔接的问题。先听哪一方？", {
	condition: "port",
	requires: ["allocation1"],
	options: [Ue("crew", "先听装卸队", "装卸队补充了接收位置，运输记录更容易对上。", [
		0,
		1,
		3,
		0
	]), Ue("route", "先看运输记录", "你把运输与接收环节连在同一张纸上。", [
		3,
		1,
		0,
		0
	])]
}), q("investor", "quarry", "decision", "新情况 · 来料加工的询问", "工业投入引来一份合作询问。作为记录员，你要先核对什么？", {
	condition: "industry",
	requires: ["allocation1"],
	options: [Ue("training", "先问培训和劳动安排", "你把岗位培训与劳动安排一起记进后续访谈。", [
		0,
		0,
		2,
		4
	]), Ue("terms", "先核对合作条件", "需要确认的责任和条件有了清单。", [
		2,
		3,
		0,
		0
	])]
}), q("telegram", "quarry", "telegram", "北京来电 · 整理协作电文", "这是根据旧版玩法改编的情境电文，不是历史原件。把字块排成“继续推进”或“补充核实”，记录你采用的协调办法。", {
	requires: ["allocation1"],
	source: "arrival"
}), q("crew_concern", "wages", "decision", "工友追问 · 多干的劳动怎样记录", "你选择先稳定报酬，工友仍想讨论额外劳动。接下来怎样跟进？", {
	condition: "fixed",
	options: [Ue("trial", "留下试行与复核日期", "稳定收入的同时，你为进一步讨论留下了凭据。", [
		0,
		2,
		3,
		1
	]), Ue("records", "一起核对计工记录", "工友们把顾虑和实际运量放在一起讨论。", [
		1,
		2,
		2,
		0
	])]
}), q("signature", "daily", "signature", "签下劳动约定", "核对工作、报酬和双方责任，在签名栏留下笔迹。此文书是叙事道具，不是历史合同原件。", {
	source: "election",
	effect: [
		0,
		2,
		2,
		1
	]
}), q("allocation2", "daily", "allocation", "第二轮 · 安居与生产", "再分配四枚建设印章。第一轮投入会保留，街区会显示累计建设状态。", { requires: ["signature"] }), q("ride", "daily", "runner", "第一封信 · 沿路避障", "用空格或跳跃按钮越过路上的障碍，抵达工棚。碰撞三次可重试，也可观看示例继续。", { effect: [
	1,
	0,
	1,
	1
] }), q("shelter", "daily", "shelter", "第四封信 · 给工棚补一处雨棚", "把瓦顶、木梁和油毡放到相应位置。完成后，街区里的修缮棚会发生变化。", { effect: [
	0,
	1,
	4,
	1
] }), q("frontpuzzle", "daily", "puzzle", "第五封信 · 把头版拼回去", "点击空格旁的文字块，将九宫格还原。版面是游戏编写的头版，不是历史报纸原件。", { effect: [
	0,
	1,
	2,
	3
] }), q("minghua", "voices", "decision", "明华轮 · 一处新地标", "在真实地图中找明华轮，再决定怎样介绍它。你选择的是讲述方式，不是船舶历史的改造决定。", {
	source: "visit",
	options: [Ue("people", "从船上和岸边的人讲起", "一艘船与街区生活之间的关系进入了手记。", [
		0,
		0,
		3,
		1
	]), Ue("change", "比较船舶用途的变化", "你用前后对照解释场所怎样获得新用途。", [
		2,
		0,
		0,
		3
	])]
}), q("allocation3", "voices", "allocation", "第三轮 · 参观前的建设推演", "完成最后四枚印章的分配，再用三处地点讲述变化。三轮分配都会计入旅程复盘。", { requires: ["minghua"] }), q("housing_case", "newsroom", "decision", "后段档案① · 住房制度", "档案记载，1981年6月蛇口出台职工住房制度改革方案。请比较住房、负担和公共服务之间的关系。", {
	sourceUrl: "https://1872.cmhk.com/zhizui/3841.html",
	sourceTitle: "招商局档案馆 · 住房制度改革",
	options: [Ue("life", "先访谈居住者", "你把生活条件与负担一起放进住房专题。", [
		0,
		1,
		4,
		0
	]), Ue("compare", "整理制度前后对照", "制度条文与日常经验被并列记录。", [
		1,
		2,
		1,
		2
	])]
}), q("shares_case", "newsroom", "decision", "后段档案② · 企业与股份", "旧版中的股份制议题回到档案工作台。企业的组织办法、参与和责任之间有什么联系？", {
	requires: ["housing_case"],
	source: "voices",
	options: [Ue("participation", "记录参与者的权利与责任", "你把组织变化解释为具体人的参与和责任。", [
		0,
		2,
		2,
		2
	]), Ue("production", "从生产组织的变化讲起", "生产记录成为比较组织办法的线索。", [
		3,
		1,
		0,
		1
	])]
}), q("bank_case", "newsroom", "decision", "后段档案③ · 招商银行", "1987年4月，招商银行在蛇口开业。你准备怎样介绍金融服务与工业区日常之间的关系？", {
	requires: ["shares_case"],
	sourceUrl: "https://1872.cmhk.com/huicui/623.html",
	sourceTitle: "招商局历史博物馆 · 招商银行与平安保险",
	options: [Ue("service", "从服务与结算需要讲起", "你把新机构放回具体的服务需要中介绍。", [
		4,
		1,
		0,
		1
	]), Ue("rules", "比较服务承诺与实际体验", "你把承诺、责任和使用者体验并列记录。", [
		1,
		3,
		2,
		0
	])]
}), q("storm_case", "newsroom", "decision", "后段档案④ · 蛇口风波", "一段发生在蛇口的思想讨论，呈现出不同观念之间的张力。下面是演绎讨论，不是当事人的逐字引语。", {
	requires: ["bank_case"],
	source: "visit",
	options: [Ue("dialogue", "把不同意见与依据一同留下", "你让读者看见分歧的来由，也看见相互回应。", [
		0,
		1,
		2,
		3
	]), Ue("verify", "先区分原始材料与后来回忆", "哪些是材料、哪些是解释，被明确标注。", [
		0,
		4,
		1,
		1
	])]
}), q("insurance_case", "newsroom", "decision", "后段档案⑤ · 平安保险", "1988年，平安保险在蛇口开业。档案工作台追问：风险、保障与生产生活怎样相连？", {
	requires: ["storm_case"],
	sourceUrl: "https://1872.cmhk.com/zhizui/3847.html",
	sourceTitle: "招商局档案馆 · 平安保险开业",
	options: [Ue("workers", "从工友关心的保障讲起", "风险与保障不再只是抽象词语。", [
		0,
		1,
		4,
		0
	]), Ue("links", "整理机构与工业区的关系", "你把金融探索与工业区需要连成了一条线。", [
		2,
		2,
		0,
		2
	])]
}), q("firsts_case", "newsroom", "decision", "后段档案⑥ · 怎样理解“首创”", "旧版“24个全国第一”议题保留为核对任务。面对汇编中的首创说法，你怎样呈现？", {
	requires: ["insurance_case"],
	source: "voices",
	options: [Ue("sources", "逐项核对出处与时间范围", "你的报道强调证据及其适用范围，不把口号当作证明。", [
		0,
		4,
		0,
		2
	]), Ue("cases", "选具体案例并标明材料边界", "具体案例让读者看见探索怎样发生。", [
		1,
		1,
		2,
		2
	])]
}), q("retrospective_case", "newsroom", "decision", "后段档案⑦ · 袁庚的回望", "从改革者的探索回到记录者的工作。你怎样把这段经历交给下一位读者？", {
	requires: ["firsts_case"],
	source: "visit",
	options: [Ue("open", "保留成果，也留下问题", "一份没有抹平分歧的记录，成为继续理解历史的起点。", [
		1,
		1,
		3,
		1
	]), Ue("trace", "把每条判断连回材料", "读者可以沿着资料和证据追问下去。", [
		0,
		3,
		1,
		3
	])]
}), q("newsprint", "newsroom", "newspaper", "编一页能被回看的报纸", "把建设消息、读者来信、处理回应放进三个版位。选择不同次序，会形成不同的阅读重点。版面为游戏演绎。", { requires: ["retrospective_case"] });
//#endregion
//#region src/restorationDistrict.js
function J(e) {
	let r = new t();
	r.name = "RESTORED_CITY_AND_PLACES", e.add(r);
	let i = [], a = [], s = [{
		id: "school",
		name: "培训中心",
		point: He.school
	}, {
		id: "minghua",
		name: "明华轮泊位",
		point: He.minghua
	}], c = new ve(1, 1, 1), u = {
		wall: new C({
			color: "#ded7c5",
			roughness: .9
		}),
		roof: new C({
			color: "#647a7d",
			roughness: .85
		}),
		wood: new C({
			color: "#9a805b",
			roughness: .87
		}),
		glass: new C({
			color: "#35565c",
			roughness: .3
		}),
		steel: new C({
			color: "#45605f",
			roughness: .75
		}),
		ground: new C({
			color: "#c3bca8",
			roughness: 1
		}),
		leaf: new C({
			color: "#6b8156",
			roughness: 1
		})
	};
	function d(e, t, r, i, a, o, s, l = u.wall) {
		let d = new n(c, l);
		return d.position.set(a, o, s), d.scale.set(t, r, i), d.castShadow = d.receiveShadow = !0, e.add(d), d;
	}
	function f(e, n, i) {
		let a = new t();
		return a.name = e, a.position.set(n, 0, i), r.add(a), a;
	}
	function p(e, t, n, r, a = 6) {
		i.push(new H(new W(e - n / 2, -.1, t - r / 2), new W(e + n / 2, a, t + r / 2)));
	}
	function m(e, t, n, i) {
		a.push({
			min: [
				e - n / 2,
				-.2,
				t - i / 2
			],
			max: [
				e + n / 2,
				0,
				t + i / 2
			]
		}), d(r, n, .26, i, e, -.16, t, u.ground);
	}
	function h(e, t, r, i, a, o, s, c = 0) {
		if (typeof document > "u") return null;
		let l = document.createElement("canvas");
		l.width = 1024, l.height = 192;
		let u = l.getContext("2d");
		u.fillStyle = "#ead8a6", u.fillRect(0, 0, l.width, l.height), u.fillStyle = "#2b4a4c", u.font = "bold 64px \"Songti SC\",serif", u.textAlign = "center", u.textBaseline = "middle", u.fillText(t, 512, 96, 980);
		let d = new le(l);
		d.colorSpace = A;
		let f = new n(new T(r, i), new C({
			map: d,
			roughness: .9
		}));
		return f.position.set(a, o, s), f.rotation.y = c, e.add(f), f;
	}
	m(48, -37, 20, 12), m(48, -29.5, 4, 9);
	let g = f("RESTORED_TRAINING_CENTER", 48, -38);
	d(g, 14, 6.2, 8, 0, 3.1, 0), d(g, 14.8, .24, 8.8, 0, 6.32, 0, u.roof);
	for (let e = 0; e < 2; e++) for (let t = -5; t <= 5; t += 2) d(g, 1.1, 1.5, .08, t, 1.8 + e * 2.7, 4.06, u.glass), d(g, 1.35, .1, .3, t, 1.02 + e * 2.7, 4.15, u.wall);
	d(g, 2, 2.5, .12, 0, 1.25, 4.1, u.steel), h(g, "职工培训中心", 6, .9, 0, 5.35, 4.13), p(48, -38, 14.3, 8.3, 7), m(94.1, -18, 15.2, 5), d(r, 3, .18, 2.4, 102.3, .05, -18, u.wood);
	for (let e of [-20.3, -15.7]) for (let t = 88; t < 101; t += 2) d(r, .1, 1, .1, t, .5, e, u.steel), d(r, 2, .07, .08, t + 1, 1, e, u.steel), p(t, e, .13, .13, 1.1);
	h(r, "明华轮泊位 · 海上世界", 6, .9, 95, 2.1, -15.45), p(95, -15.45, .18, .18, 2.5);
	let v = f("RESTORED_MINGHUA_ANCHOR", 108, -18);
	v.position.y = -.7;
	let y = new t();
	y.name = "MINGHUA_FALLBACK", v.add(y), d(y, 8, 2.5, 38, 0, 1, 0, u.steel), d(y, 6.8, 3, 29, 0, 3.3, 0, u.wall), d(y, 5.8, 2.3, 20, 0, 5.9, -1, u.wall), d(y, 6.6, .22, 30, 0, 4.9, 0, u.wood);
	for (let e of [-3.45, 3.45]) for (let t = -12; t < 13; t += 2) d(y, .06, .9, .9, e, 3.7, t, u.glass);
	let b = {};
	for (let [e, n, r, i, a] of [
		[
			"port",
			-25.5,
			-12.4,
			2.5,
			2.5
		],
		[
			"industry",
			12.7,
			-37,
			3.4,
			5
		],
		[
			"commerce",
			29,
			24,
			3.2,
			3.3
		]
	]) {
		let o = f("CONSTRUCTION_" + e, n, r), s = [];
		d(o, i, .15, a, 0, .02, 0, u.ground), p(n, r, i, a, 6);
		for (let n = 0; n < 4; n++) {
			let r = new t();
			if (r.name = e + "_LEVEL_" + (n + 1), o.add(r), s.push(r), e === "port" && d(r, i * .8, .55, a * .8, 0, .35 + n * .6, 0, n % 2 ? u.wood : u.steel), e === "industry") {
				d(r, i, .6, a, 0, .4 + n * .75, 0, u.wall);
				for (let e of [-1, 1]) d(r, .05, .35, a * .7, e * (i / 2 + .02), .4 + n * .75, 0, u.glass);
				n === 3 && d(r, i + .3, .15, a + .3, 0, 3.1, 0, u.roof);
			}
			e === "commerce" && (d(r, .18, 2.7, .18, (n % 2 - .5) * i * .7, 1.35, (Math.floor(n / 2) - .5) * a * .7, u.wood), d(r, i / 2, .16, a / 2, (n % 2 - .5) * i / 2, 2.7, (Math.floor(n / 2) - .5) * a / 2, u.roof));
		}
		b[e] = s;
	}
	let x = f("RESTORED_WORKER_SHELTER", 25, -20), S = {};
	d(x, 3.6, .15, 3, 0, .02, 0, u.ground);
	for (let e of [-1.6, 1.6]) for (let t of [-1.25, 1.25]) d(x, .09, 2.6, .09, e, 1.3, t, u.wood), p(25 + e, -20 + t, .14, .14, 2.6);
	S.beam = d(x, 3.5, .14, .2, 0, 2.65, 0, u.wood), S.roof = d(x, 3.7, .12, 3.2, 0, 2.8, 0, u.roof), S.cover = d(x, 3.4, .07, 3.1, 0, 2.89, 0, u.leaf), b.housing = [
		S.beam,
		S.roof,
		S.cover
	];
	let w = f("RESTORED_STREET_SLOGAN", 7.4, 23);
	for (let e of [-3.2, 3.2]) d(w, .12, 4.3, .12, 0, 2.15, e, u.steel), p(7.4, 23 + e, .16, .16, 4.3);
	d(w, .12, 2.4, 7.3, 0, 3.3, 0, u.roof);
	let D = h(w, "时间就是金钱  效率就是生命", 7, 1.7, -.08, 3.3, 0, -Math.PI / 2), O = h(r, "招商银行 · 档案专题", 3.2, .65, 29, 2.2, 25.74), k = h(r, "平安保险 · 保障记录", 3.2, .65, 29, 1.45, 25.74), j = f("RESTORED_QUARRY_BEFORE_BLAST", 32, -48);
	d(j, 5.5, 3, 2, 0, 1.1, 0, u.ground);
	let M = new L(), N = new Float32Array(270);
	for (let e = 0; e < 90; e++) N[e * 3] = Math.sin(e * 17) * 3, N[e * 3 + 1] = .1 + e % 15 * .14, N[e * 3 + 2] = Math.cos(e * 11) * 1.7;
	M.setAttribute("position", new P(N, 3));
	let F = new _({
		color: "#c8b99b",
		size: .28,
		transparent: !0,
		opacity: 0,
		depthWrite: !1
	}), I = new E(M, F);
	I.position.set(32, 2, -48), r.add(I);
	let ee = 0, R = new o(new L(), new l({
		color: "#efc668",
		depthTest: !1,
		transparent: !0,
		opacity: .9
	}));
	R.renderOrder = 8, r.add(R);
	function z(e) {
		for (let [t, n] of Object.entries(b)) {
			let r = Math.min(4, e.zones?.[t] || 0);
			n.forEach((e, t) => e.visible = t < r);
		}
		for (let [t, n] of Object.entries(S)) (e.shelter || e.shelterParts?.includes(t)) && (n.visible = !0);
		j.visible = !e.blast, D && (D.visible = !!e.slogan), v.visible = !!e.minghua, O && (O.visible = !!e.bank), k && (k.visible = !!e.insurance), r.userData.state = {
			zones: e.zones,
			blast: e.blast,
			shelter: e.shelter,
			slogan: e.slogan,
			minghua: e.minghua,
			bank: e.bank,
			insurance: e.insurance
		};
	}
	return z({ zones: {} }), {
		root: r,
		colliders: i,
		walkAreas: a,
		places: s,
		school: g,
		shipAnchor: v,
		shipFallback: y,
		zones: Ve,
		apply: z,
		play(e) {
			e === "blast" && (ee = 2.2, j.visible = !1, I.visible = !0, I.position.set(32, 2, -48), I.scale.setScalar(1));
		},
		update(e) {
			ee > 0 ? (ee = Math.max(0, ee - e), F.opacity = Math.min(.8, ee * .5), I.position.y += e * 1.1, I.scale.multiplyScalar(1 + e * .6)) : I.visible = !1;
		},
		setRoute(e) {
			R.geometry.dispose(), R.geometry = new L().setFromPoints(e.map((e) => new W(e.x, .18, e.z))), R.visible = e.length > 1;
		},
		dispose() {
			R.geometry.dispose(), R.material.dispose();
		},
		inspect() {
			return {
				...r.userData.state,
				shipModel: v.userData.model || "fallback",
				routePoints: R.geometry.attributes.position?.count || 0
			};
		}
	};
}
//#endregion
//#region src/sceneEnhancements.js
function We(e, t, r = {}) {
	let i = t.version.startsWith("compact-port"), a = t.colliders.map((e) => new H(new W(...e.min), new W(...e.max))), o, s;
	if (i) {
		let i = G(r), c = [];
		for (let n = 0; n < 2; n++) {
			let r = e.getObjectByName("Compact_Housing_" + n), o = t.colliders.findIndex((e) => e.name === "workers-housing" && Math.abs((e.min[2] + e.max[2]) / 2 - (-28 - n * 13)) < .1);
			if (!r || o < 0) throw Error("Missing compact housing parcel " + n);
			let s = a[o], l = i.build(n), u = new H().setFromObject(l), d = u.getSize(new W()), f = Math.min(1, (s.max.x - s.min.x - .2) / d.x, (s.max.z - s.min.z - .2) / d.z);
			l.scale.setScalar(f);
			let p = u.getCenter(new W()), m = s.getCenter(new W());
			l.position.set(m.x - p.x * f, -u.min.y * f, m.z - p.z * f), r.removeFromParent(), e.add(l), c.push(l), a[o] = new H().setFromObject(l);
		}
		o = { instances: c };
		for (let t of [...e.children]) /^(Fallback_Boat|REUSED_cargo_ship|REUSED_fishing_boat)/.test(t.name) && t.removeFromParent();
		let l = De(r), u = [];
		for (let [t, [n, r]] of Pe.entries()) {
			let i = l.build(t % 2 ? "transport" : "fishing", t < 2);
			i.scale.setScalar(1.35), i.rotation.y = Math.PI / 2, i.position.set(n, -.42, r), e.add(i), u.push(i);
		}
		l.disposeSources(), s = {
			vessels: u,
			update(e) {
				u.forEach((t, n) => {
					t.position.y = -.42 + Math.sin(e * .73 + n * 1.8) * .027, t.rotation.z = Math.sin(e * .62 + n) * .004;
				});
			}
		};
		let d = new ve(6, 2.4, 2.4), f = new S();
		for (let [t, r] of Be.entries()) {
			let i = new n(d, f);
			i.name = "BoxGeometry_02990_compact_" + t, i.position.set(-30, 1.2, r), e.add(i);
		}
		e.updateMatrixWorld(!0), d.dispose(), f.dispose();
	} else {
		o = Ae(e, t, r);
		for (let [e, n] of o.replacedNames.entries()) {
			let r = t.colliders.findIndex((e) => e.name === n);
			a[r] = o.colliders[e];
		}
		s = Oe(e, r);
	}
	let c = Ee(e, t, {
		...r,
		...i ? { looseCargo: [[-22, 13]] } : {}
	}), l = Ne(e, {
		...r,
		compact: i
	});
	a.push(...c.colliders, ...l.colliders);
	let u = i ? J(e) : null;
	u && a.push(...u.colliders), t.walkAreas = [
		...t.walkAreas,
		...c.walkAreas,
		...l.walkAreas,
		...u?.walkAreas || []
	], t.colliders = a.map((e, t) => ({
		name: "integrated-" + t,
		min: e.min.toArray(),
		max: e.max.toArray()
	}));
	let d = c.gates.flatMap((e) => e.doorBoxes).map((e) => ({
		box: e,
		spec: t.colliders[a.indexOf(e)]
	}));
	return i && (t.places = [...t.places, {
		id: "village",
		name: "山麓村落",
		point: [
			53.2,
			0,
			-2
		]
	}]), u && t.places.push(...u.places), {
		compact: i,
		harbor: c,
		fleet: s,
		village: l,
		residences: o,
		restored: u,
		colliders: a,
		update: (e, t) => {
			c.update(e), s.update(t), u?.update(e);
			for (let { box: e, spec: t } of d) e.min.toArray(t.min), e.max.toArray(t.max);
		}
	};
}
//#endregion
//#region src/referenceArt.js
function Ge({ materials: e, geometries: r, textures: i }) {
	let a = 1979, o = () => (a = Math.imul(a, 1664525) + 1013904223 >>> 0, a / 4294967296), s = (e) => (r.add(e), e), c = (t, n = {}) => {
		let r = new C({
			color: t,
			roughness: .83,
			...n
		});
		return e.add(r), r;
	}, l = s(new ve(1, 1, 1)), u = (e, t, r, i, a, o, s, c) => {
		let u = new n(l, c);
		return u.scale.set(t, r, i), u.position.set(a, o, s), u.castShadow = u.receiveShadow = !0, e.add(u), u;
	}, d = c("#e5d8b9");
	c("#f4e5c6");
	let f = c("#314d50", {
		metalness: .35,
		roughness: .45
	}), p = c("#8d603a"), m = c("#b6ad94");
	function h(r, a, l) {
		let d = new t();
		d.name = "REFERENCE_BAY_HORIZON", r.add(d);
		let f = new N({
			side: 1,
			depthWrite: !1,
			uniforms: {
				low: { value: new R("#accbde") },
				high: { value: new R("#438fc2") }
			},
			vertexShader: "varying vec3 vWorld;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",
			fragmentShader: "\n   uniform vec3 low,high;varying vec3 vWorld;\n   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}\n   float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}\n   void main(){vec3 dir=normalize(vWorld);float h=clamp(dir.y*1.5,0.,1.);vec3 c=mix(low,high,pow(h,.6));\n    vec2 p=vec2(atan(dir.x,dir.z)*8.,dir.y*28.);float n=fbm(p);\n    float clouds=smoothstep(.48,.66,n)*smoothstep(.0,.045,dir.y)*(1.-smoothstep(.26,.53,dir.y));\n    vec3 white=mix(vec3(.72,.76,.76),vec3(1.,.94,.82),smoothstep(.44,.7,n));c=mix(c,white,clouds*.94);gl_FragColor=vec4(c,1.);}"
		});
		e.add(f);
		let p = new n(s(new F(1100, 32, 16)), f);
		p.renderOrder = -10, p.frustumCulled = !1, d.add(p);
		let m = new n(s(new T(1800, 1800, 150, 150)), a);
		m.rotation.x = -Math.PI / 2, m.position.y = -.42, m.name = "Reference_Open_Bay", m.receiveShadow = !0, d.add(m);
		for (let e = 0; e < 2; e++) {
			let t = c(e ? "#a1b9c8" : "#7d9bb1");
			for (let r = 0; r < 26; r++) {
				let i = r * Math.PI * 2 / 26, a = e ? 820 : 630, c = 90 + o() * 60, l = 14 + o() * 33, u = new ie();
				u.moveTo(-c / 2, -1);
				for (let e = 0; e <= 20; e++) {
					let t = e / 20;
					u.lineTo(-c / 2 + t * c, Math.sin(t * Math.PI) ** .75 * l * (.65 + o() * .35));
				}
				u.lineTo(c / 2, -1), u.closePath();
				let f = new n(s(new b(u, {
					depth: 45,
					bevelEnabled: !1
				})), t);
				f.position.set(Math.sin(i) * a, -1, Math.cos(i) * a), f.rotation.y = i, d.add(f);
			}
		}
		let h = c("#b4c4cf"), g = c("#93b0c3", { roughness: .4 });
		for (let e = 0; e < 160; e++) {
			let t = -Math.PI * .98 + e / 159 * Math.PI * 1.9, n = Math.sin(t) * 510, r = Math.cos(t) * 510, i = 1.3 + o() * 6, a = 1 + o() * 2;
			u(d, a, i, a, n, i / 2, r, h).castShadow = !1, e % 4 == 0 && (u(d, a + .05, i * .6, a + .05, n, i * .57, r, g).castShadow = !1);
		}
		return new ee().load(V("/images/reference/bay-panorama-v1.png"), (t) => {
			t.colorSpace = A, t.anisotropy = 8, t.repeat.y = 2.4, t.offset.y = -.7, i.add(t);
			let n = new S({
				map: t,
				side: 1,
				depthWrite: !1,
				toneMapped: !1,
				fog: !1
			});
			e.add(n), n.onBeforeCompile = (e) => {
				e.fragmentShader = e.fragmentShader.replace("#include <map_fragment>", "#ifdef USE_MAP\n    vec4 skySample=texture2D(map,vMapUv);\n    float seamBlend=.5*(1.-smoothstep(0.,.08,min(vMapUv.x,1.-vMapUv.x)));\n    vec4 opposite=texture2D(map,vec2(1.-vMapUv.x,vMapUv.y));\n    diffuseColor*=mix(skySample,opposite,seamBlend);\n   #endif");
			}, n.customProgramCacheKey = () => "reference-sky-seam-v2", p.material = n;
			for (let e of [...d.children]) e !== p && e !== m && e.removeFromParent();
			d.userData.panoramaLoaded = !0;
		}, void 0, l), d;
	}
	function g(e, n) {
		let r = new t();
		r.name = "REFERENCE_CIVIC_CORNICES", e.add(r);
		let a = document.createElement("canvas");
		a.width = a.height = 1024;
		let s = a.getContext("2d");
		s.fillStyle = "#777d7a", s.fillRect(0, 0, 1024, 1024);
		for (let e = 0; e < 14e3; e++) s.fillStyle = o() > .5 ? "#d2cdb018" : "#3c4a4610", s.fillRect(o() * 1024, o() * 1024, o() * 6 + 1, o() * 4 + 1);
		for (let e = 0; e < 90; e++) {
			let t = o() * 1024, n = o() * 1024, r = 20 + o() * 75, i = s.createRadialGradient(t, n, 0, t, n, r);
			i.addColorStop(0, e % 3 ? "#c8c3aa30" : "#3d494430"), i.addColorStop(1, "#777d7a00"), s.fillStyle = i, s.fillRect(t - r, n - r, r * 2, r * 2);
		}
		s.strokeStyle = "#484c4250", s.lineWidth = 18, s.strokeRect(9, 9, 1006, 1006);
		for (let e = 0; e < 35; e++) {
			let e = o() * 1024, t = o() * 1024;
			s.strokeStyle = "#41493f38", s.lineWidth = .6, s.beginPath(), s.moveTo(e, t);
			for (let n = 0; n < 9; n++) e += (o() - .4) * 18, t += 10 + o() * 20, s.lineTo(e, t);
			s.stroke();
		}
		let l = new le(a);
		l.colorSpace = A, i.add(l);
		let d = c("#e3e4d9", {
			map: l,
			bumpMap: l,
			bumpScale: .013,
			roughness: .95
		});
		for (let t of n.buildings) {
			let [n, i, a] = t.min, [o, s, c] = t.max, l = o - n;
			c - a;
			let p = (n + o) / 2, h = (a + c) / 2;
			e.getObjectByName(t.name + "_Detailed")?.traverse((e) => {
				e.isMesh && e.name.startsWith("RoofSlab") && (e.material = d);
			});
			let g = s - (t.name === "Building_Press_24m" ? 1.21 : .21);
			for (let e = 0; e < 2; e++) {
				let t = p + (e - .5) * l * .38;
				u(r, 1.4, .6, 1.2, t, g + .3, h, m);
				for (let e = 0; e < 7; e++) u(r, 1.27, .025, .04, t, g + .07 + e * .07, h + .61, f);
				u(r, 1.65, .1, 1.45, t, g + .05, h, f);
			}
		}
	}
	function _(e) {
		for (let t of [...e.children]) t.isMesh && t.position.x < -8 && t.removeFromParent();
		let n = new t();
		n.name = "REFERENCE_WINDOW_QUAY", e.add(n), u(n, 7, .22, 36, -10, -.3, -3, m);
		for (let e = -19; e <= 13; e += 2.7) u(n, .09, 1.1, .09, -13, .55, e, f);
		u(n, .07, .07, 34, -13, 1.04, -3, f);
		for (let e = 0; e < 4; e++) {
			let t = -14 + e * 7;
			u(n, 3.6, .45, 1.5, -20, .05, t, f), u(n, 1.4, 1.1, 1.3, -20, .75, t - .4, d), u(n, .07, 6, .07, -24, 3, t, f);
			let r = u(n, .07, .07, 6, -24, 5, t - 2, f);
			r.rotation.x = .5;
		}
		return n;
	}
	function v(e) {
		let r = new t();
		r.name = "REFERENCE_HALL_POSTERS", e.add(r);
		for (let e = 0; e < 4; e++) {
			let t = document.createElement("canvas");
			t.width = 512, t.height = 700;
			let a = t.getContext("2d");
			a.fillStyle = "#e9ddba", a.fillRect(0, 0, 512, 700), a.fillStyle = "#a7402e", a.fillRect(15, 425, 482, 260), a.fillStyle = "#6092ab", a.fillRect(15, 15, 482, 400), a.strokeStyle = "#e7dcc0", a.lineWidth = 8;
			for (let e = 0; e < 5; e++) {
				let t = 50 + e * 85;
				a.beginPath(), a.moveTo(t, 390), a.lineTo(t, 110 + e % 2 * 50), a.lineTo(t + 50, 160), a.stroke();
			}
			a.fillStyle = "#f6e9bd", a.font = "bold 45px \"Songti SC\",serif", a.textAlign = "center", a.fillText([
				"多装多运",
				"团结建设",
				"参与管理",
				"建设蛇口"
			][e], 256, 510), a.font = "30px \"Songti SC\",serif", a.fillText("建设我们的新生活", 256, 580);
			let o = new le(t);
			o.colorSpace = A, i.add(o);
			let l = c("#ffffff", { map: o });
			u(r, .08, 2.5, 1.8, 7.8, 3.25, -6 + e * 4, p);
			let d = new n(s(new T(1.65, 2.34)), l);
			d.rotation.y = -Math.PI / 2, d.position.set(7.74, 3.25, -6 + e * 4), r.add(d);
		}
		return r;
	}
	return {
		backdrop: h,
		facades: g,
		roomOutlook: _,
		hallDetails: v
	};
}
//#endregion
//#region src/landscape.js
var Ke = (e, t, n) => {
	let r = v.clamp((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
}, qe = (e, t) => {
	let n = Math.imul(e, 374761393) ^ Math.imul(t, 668265263) ^ 1983;
	return n = Math.imul(n ^ n >>> 13, 1274126177), ((n ^ n >>> 16) >>> 0) / 4294967295;
};
function Je(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = Ke(0, 1, e - n), a = Ke(0, 1, t - r);
	return v.lerp(v.lerp(qe(n, r), qe(n + 1, r), i), v.lerp(qe(n, r + 1), qe(n + 1, r + 1), i), a);
}
function Ye(e, t) {
	let n = 0, r = 1;
	for (let i = 0; i < 5; i++) n += (Je(e, t) - .5) * r, e = e * 2.03 + 37.1, t = t * 2.03 + 11.3, r *= .5;
	return n;
}
var Xe = [
	[
		32,
		-44,
		0
	],
	[
		29,
		-52,
		3.5
	],
	[
		-3,
		-58,
		7.2
	],
	[
		26,
		-66,
		11
	],
	[
		0,
		-74,
		15
	]
], Ze = (e, t) => ((e - 8) / 27) ** 2 + ((t + 66) / 18) ** 2 < 1 + Ye(e * .16, t * .16) * .35;
function Qe(e, t) {
	let n = Infinity, r = 0;
	for (let i = 1; i < Xe.length; i++) {
		let a = Xe[i - 1], o = Xe[i], s = o[0] - a[0], c = o[1] - a[1], l = v.clamp(((e - a[0]) * s + (t - a[1]) * c) / (s * s + c * c), 0, 1), u = a[0] + s * l, d = a[1] + c * l, f = Math.hypot(e - u, t - d);
		f < n && (n = f, r = a[2] + (o[2] - a[2]) * l);
	}
	return {
		distance: n,
		height: r
	};
}
function $e(e, t) {
	let n = Ke(0, 14, -t - 46), r = (29 * Math.exp(-(((e - 4) / 35) ** 2) - ((t + 78) / 23) ** 2) + 17 * Math.exp(-(((e + 43) / 24) ** 2) - ((t + 82) / 22) ** 2) + 19 * Math.exp(-(((e - 49) / 24) ** 2) - ((t + 78) / 26) ** 2)) * n;
	r += Ye(e * .075, t * .075) * 7 * n, r = Math.max(0, r);
	let i = Math.min(e + 11, 32 - e, -t - 49, t + 78);
	if (i > 0) {
		let n = 3.3 + Math.floor(Math.max(0, -t - 51) / 6) * 3.8 + Ye(e * .38, t * .38) * .38;
		r = v.lerp(r, Math.min(r, n), Ke(0, 1.7, i));
	}
	let a = Qe(e, t);
	return t < -43 && a.distance < 3 && (r = v.lerp(r, a.height, 1 - Ke(1.9, 3, a.distance))), r;
}
function et(e, t = !1) {
	let n = e.clone();
	if (t) return n.color?.set("#d3d7d8"), n.map = null, n.normalMap = null, n.roughnessMap = null, n.metalnessMap = null, n.vertexColors = !1, n.metalness = 0, n.roughness = .9, n;
	if (n.color) {
		let e = {};
		n.color.getHSL(e), n.color.setHSL(e.h, e.s * .8, Math.min(.9, e.l + .015));
	}
	return n.roughness = Math.max(.55, n.roughness ?? .8), n.metalness = Math.min(.25, n.metalness ?? 0), n.onBeforeCompile = (e) => {
		e.fragmentShader = e.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\nfloat legacyLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=mix(vec3(legacyLuma),diffuseColor.rgb,.88);");
	}, n.customProgramCacheKey = () => "shekou-reference-material-v2", n;
}
function Y({ whitebox: e = !1 } = {}) {
	let r = new t();
	r.name = "MICROWAVE_HILL_AND_NATURAL_SHORE";
	let i = (t) => {
		if (e) return null;
		let n = new ee().load(V("/images/terrain/" + t + ".png"));
		return n.colorSpace = A, n.wrapS = n.wrapT = pe, n.anisotropy = 8, n;
	}, o = et(new C({
		color: "#d5ded7",
		map: i("t_grass2"),
		roughness: .98,
		vertexColors: !0
	}), e), s = e ? null : new ee().load(V("/images/campaign/texture-rock.png"));
	s && (s.colorSpace = A, s.wrapS = s.wrapT = pe, s.anisotropy = 8);
	let c = et(new C({
		color: "#eeeee4",
		map: s,
		bumpMap: s,
		bumpScale: .22,
		roughness: .98,
		vertexColors: !0
	}), e), l = i("t_soil"), u = et(new C({
		color: "#c5b9a1",
		map: l,
		bumpMap: l,
		bumpScale: .05,
		roughness: .95,
		side: 2
	}), e), d = [], f = [], p = [], m = [], h = [];
	for (let e = 0; e <= 70; e++) for (let t = 0; t <= 116; t++) {
		let n = -76 + t * 152 / 116, r = -111 + e * 70 / 70, i = Math.min(n + 76, 76 - n, r + 111), a = -43 - Math.sin(n * .09) * 2.7, o = Math.abs(n) > 34 ? Ke(0, 5, a - r) : 1, s = v.lerp(-2.5, $e(n, r) - .04, Ke(0, 9, i) * o);
		d.push(n, s, r), f.push(n / 7, r / 7);
		let c = new R(Ze(n, r) ? "#dbd3c2" : "#b8c595");
		c.multiplyScalar(.88 + Je(n * .6, r * .6) * .2), p.push(c.r, c.g, c.b);
	}
	for (let e = 0; e < 70; e++) for (let t = 0; t < 116; t++) {
		let n = e * 117 + t, r = n + 1, i = n + 116 + 1, a = i + 1, o = -76 + (t + .5) * 152 / 116, s = -111 + (e + .5) * 70 / 70, c = Math.hypot($e(o + .7, s) - $e(o - .7, s), $e(o, s + .7) - $e(o, s - .7)) / 1.4;
		(Ze(o, s) || c > 1.3 && Je(o * .12, s * .12) > .38 ? h : m).push(n, i, r, r, i, a);
	}
	let g = new L();
	g.setAttribute("position", new a(d, 3)), g.setAttribute("uv", new a(f, 2)), g.setAttribute("color", new a(p, 3)), g.setIndex([...m, ...h]), g.computeVertexNormals(), c.flatShading = !0;
	for (let [e, t, i] of [[
		"Grass_Ridges",
		m,
		o
	], [
		"Exposed_Quarry_Rock",
		h,
		c
	]]) {
		let a = g.clone();
		a.setIndex(t);
		let o = a;
		if (e === "Exposed_Quarry_Rock") {
			o = a.toNonIndexed(), a.dispose();
			let e = o.attributes.position, t = o.attributes.uv, n = new W(), r = new W(), i = new W(), s = new W();
			for (let a = 0; a < e.count; a += 3) {
				n.fromBufferAttribute(e, a), r.fromBufferAttribute(e, a + 1), i.fromBufferAttribute(e, a + 2), s.crossVectors(r.sub(n), i.sub(n)).normalize();
				for (let n = a; n < a + 3; n++) {
					let r = e.getX(n), i = e.getY(n), a = e.getZ(n);
					Math.abs(s.y) > Math.max(Math.abs(s.x), Math.abs(s.z)) ? t.setXY(n, r / 5, a / 5) : Math.abs(s.x) > Math.abs(s.z) ? t.setXY(n, a / 5, i / 5) : t.setXY(n, r / 5, i / 5);
				}
			}
			t.needsUpdate = !0;
		}
		let s = new n(o, i);
		s.name = e, s.castShadow = s.receiveShadow = !0, r.add(s);
	}
	g.dispose();
	let _ = [], y = [], b = [];
	for (let e = 0; e < Xe.length; e++) {
		let t = Xe[Math.max(0, e - 1)], n = Xe[Math.min(Xe.length - 1, e + 1)], r = Xe[e], i = n[0] - t[0], a = n[1] - t[1], o = Math.hypot(i, a), s = -a / o * 1.75, c = i / o * 1.75;
		for (let t of [-1, 1]) _.push(r[0] + s * t, r[2] + .09, r[1] + c * t), y.push(t === -1 ? 0 : 1, e * 3);
		if (e < Xe.length - 1) {
			let t = e * 2;
			b.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
		}
	}
	let x = new L();
	x.setAttribute("position", new a(_, 3)), x.setAttribute("uv", new a(y, 2)), x.setIndex(b), x.computeVertexNormals();
	let S = new n(x, u);
	S.name = "Winding_Haul_Road", S.receiveShadow = !0, r.add(S);
	let w = [], T = [], E = [];
	for (let e = 0; e <= 65; e++) for (let t = 0; t <= 12; t++) {
		let n = -47 + t * 14 / 12, r = -56 + e * 111 / 65, i = v.clamp((-n - 34) / 13, 0, 1), a = -.12 - i * i * 3.5 + Ye(n * .3, r * .3) * .3, o = 1 - Ke(37, 44, Math.abs(r)), s = v.lerp(a, -2.2 - i * 3, o);
		w.push(n, s, r), T.push(n / 5, r / 5);
	}
	for (let e = 0; e < 65; e++) for (let t = 0; t < 12; t++) {
		let n = e * 13 + t, r = n + 1, i = n + 12 + 1, a = i + 1;
		E.push(n, i, r, r, i, a);
	}
	let D = new L();
	D.setAttribute("position", new a(w, 3)), D.setAttribute("uv", new a(T, 2)), D.setIndex(E), D.computeVertexNormals();
	let O = new n(D, et(new C({
		map: i("t_sand"),
		color: "#b3b3aa",
		roughness: 1
	}), e));
	O.name = "Natural_Rocky_Shore", O.receiveShadow = !0, r.add(O);
	let k = 1979, j = () => (k = k * 1664525 + 1013904223 >>> 0, k / 4294967296), M = [], N = [], P = [], F = [];
	for (let e = 0; e < 95; e++) {
		let t = e < 70 ? -61 + j() * 120 : 31 + j() * 2, n = e < 70 ? -91 + j() * 43 : -40 + j() * 75;
		if (!(e < 70 && t > -12 && t < 34 && n > -80 && n < -49)) for (let e = 0; e < 18; e++) {
			let e = t + (j() - .5) * 3, r = n + (j() - .5) * 3, i = r < -43 ? $e(e, r) : .015, a = .2 + j() * .28, o = .025 + j() * .035, s = j() * Math.PI * 2, c = Math.cos(s) * o, l = Math.sin(s) * o, u = M.length / 3;
			M.push(e - c, i, r - l, e + c, i, r + l, e + c * .4 + .08, i + a * .65, r + l * .4, e + .08, i + a, r + .03), P.push(0, 0, 1, 0, 1, .65, .5, 1);
			for (let e = 0; e < 4; e++) {
				let t = new R(e < 2 ? "#56695b" : "#85917a");
				N.push(t.r, t.g, t.b);
			}
			F.push(u, u + 2, u + 1, u + 1, u + 2, u + 3);
		}
	}
	let I = new L();
	I.setAttribute("position", new a(M, 3)), I.setAttribute("color", new a(N, 3)), I.setAttribute("uv", new a(P, 2)), I.setIndex(F), I.computeVertexNormals();
	let z = new n(I, new C({
		color: e ? "#d4d7d8" : "#bbc3b9",
		vertexColors: !e,
		roughness: 1,
		side: 2
	}));
	return z.name = "CoastalGrass_From_Unity_Pattern", r.add(z), r;
}
//#endregion
//#region src/referenceHarbor.js
function tt(n, { geometries: r, materials: i, textures: a }) {
	let o = !0, s = new t();
	s.name = "REFERENCE_BLENDER_MASONRY_AND_GRANITE", n.add(s);
	let c = new oe(), l = new Te(), u = new e(), d = new W(0, 1, 0), f = new ee().load(V("/images/campaign/texture-rock.png"));
	f.colorSpace = A, f.wrapS = f.wrapT = pe, f.anisotropy = 8, a.add(f);
	let p = [];
	for (let e = -42.8; e < 43; e += 2.4) p.push({
		x: -34.18,
		y: -1.17,
		z: e,
		r: -Math.PI / 2,
		s: [
			1,
			1,
			1
		]
	}), p.push({
		x: 34.18,
		y: -1.17,
		z: e,
		r: Math.PI / 2,
		s: [
			1,
			1,
			1
		]
	});
	for (let e = -32.8; e < 34; e += 2.4) p.push({
		x: e,
		y: -1.17,
		z: 43.12,
		r: 0,
		s: [
			1,
			1,
			1
		]
	});
	for (let e = -73.8; e < -34; e += 2.4) p.push({
		x: e,
		y: -1.17,
		z: -42.48,
		r: 0,
		s: [
			1,
			1,
			1
		]
	});
	for (let e = 38; e < 87; e += 2.4) for (let t of [-31.08, -.92]) p.push({
		x: e,
		y: -1.17,
		z: t,
		r: 0,
		s: [
			1,
			1,
			1
		]
	});
	for (let e = -29.9; e < -.9; e += 2.4) p.push({
		x: 87.08,
		y: -1.17,
		z: e,
		r: Math.PI / 2,
		s: [
			1,
			1,
			1
		]
	});
	let m = [
		[32, -44],
		[29, -52],
		[-3, -58],
		[26, -66],
		[0, -74]
	], h = (e, t) => Math.min(...m.slice(1).map((n, r) => {
		let i = m[r], a = n[0] - i[0], o = n[1] - i[1], s = v.clamp(((e - i[0]) * a + (t - i[1]) * o) / (a * a + o * o), 0, 1);
		return Math.hypot(e - i[0] - a * s, t - i[1] - o * s);
	})), _ = [];
	for (let e = 0; e < 115; e++) {
		let t = -21 + e % 13 * 4.5 + Math.sin(e * 7) * 1.4, n = -88 + Math.floor(e / 13) * 4.4;
		if (h(t, n) < 4.4) continue;
		let r = $e(t, n), i = 1.5 + (Math.sin(e * 23) + 1) * 1.3;
		r < 2 || _.push({
			x: t,
			y: r - i * .4,
			z: n,
			r: e * 2.4,
			s: [
				i,
				1.3 + Math.cos(e * 3) * .3,
				i * .72
			]
		});
	}
	for (let e = 0; e < 25; e++) {
		let t = -70 + e * 2.7, n = -49 - Math.sin(e * .42) * 2.8;
		_.push({
			x: t,
			y: -.65,
			z: n,
			r: e,
			s: [
				1.8,
				1.2,
				1.6
			]
		});
	}
	for (let e = 0; e < 34; e++) {
		let t = -67 + e % 17 * 3.2, n = -70 + Math.floor(e / 17) * 10 + Math.sin(e * 2.1) * 2, r = $e(t, n), i = 3 + (Math.sin(e * 7) + 1) * 1.5;
		r < 3 || h(t, n) < 5 || _.push({
			x: t,
			y: r - i * .65,
			z: n,
			r: e * 2.4,
			s: [
				2.8 + e % 3 * .7,
				i,
				2.1
			]
		});
	}
	let y = [["quay-masonry-v2", p], ["granite-outcrop-v2", _]];
	return s.userData.ready = !1, Promise.all(y.map(async ([e, t]) => {
		let n = await c.loadAsync(V("/models/reference-pass2/" + e + ".glb"));
		if (!o) {
			n.scene.traverse((e) => {
				if (e.isMesh) {
					e.geometry.dispose();
					for (let t of Array.isArray(e.material) ? e.material : [e.material]) t.dispose();
				}
			});
			return;
		}
		n.scene.updateMatrixWorld(!0), n.scene.traverse((n) => {
			if (!n.isMesh) return;
			let a = n.geometry.clone().applyMatrix4(n.matrixWorld);
			r.add(a), n.geometry.dispose();
			let o = Array.isArray(n.material) ? n.material : [n.material];
			for (let e of o) e.map = f, e.bumpMap = f, e.bumpScale = .035, e.roughness = .94, e.needsUpdate = !0, i.add(e);
			let c = new g(a, n.material, t.length);
			c.name = e, c.castShadow = c.receiveShadow = !0, t.forEach((e, t) => {
				u.setFromAxisAngle(d, e.r), l.compose(new W(e.x, e.y, e.z), u, new W(...e.s)), c.setMatrixAt(t, l);
			}), c.instanceMatrix.needsUpdate = !0, c.computeBoundingSphere(), s.add(c);
		});
	})).then(() => {
		o && (s.userData.ready = !0);
	}).catch((e) => {
		console.error("[reference-harbor]", e);
	}), {
		root: s,
		dispose() {
			o = !1, s.traverse((e) => {
				e.isInstancedMesh && e.dispose();
			}), s.removeFromParent();
		}
	};
}
//#endregion
//#region src/referenceModels.js
async function nt(e, n, { alive: r = () => !0 } = {}) {
	if (!n.compact || new URLSearchParams(location.search).get("stage") === "whitebox") return;
	let i = new oe(), a = [
		"harbor-tug-v4",
		"tug-cargo-v4",
		"counting-desk-v4",
		"minghua-restored"
	], o = Promise.allSettled([
		"harbor/timber.jpg",
		"harbor/steel-blue.jpg",
		"campaign/texture-plaster.png"
	].map((e) => new ee().loadAsync(V("/images/" + e)))), s = await Promise.allSettled(a.map((e) => i.loadAsync(V("/models/reference-pass4/" + e + ".glb")))), c = (await o).map((e) => e.status === "fulfilled" ? e.value : null), l = s.map((e) => e.status === "fulfilled" ? e.value.scene : null);
	if (!r()) {
		for (let e of l) e?.traverse((e) => {
			if (e.isMesh) {
				e.geometry.dispose();
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) t.dispose();
			}
		});
		c.forEach((e) => e?.dispose());
		return;
	}
	let [u, d, f, p] = l, m = /* @__PURE__ */ new Set();
	for (let e of c) e && (e.colorSpace = A, e.anisotropy = 8);
	for (let e of l) e?.traverse((e) => {
		if (e.isMesh) for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
			if (m.has(t)) continue;
			m.add(t);
			let e = t.name.includes("Oiled teak") ? 0 : t.name.includes("Worn navy") ? 1 : t.name.includes("ivory paint") ? 2 : -1;
			e >= 0 && c[e] && (t.map = t.bumpMap = c[e], t.bumpScale = e === 0 ? .018 : .008, t.color.set(e === 0 ? "#d4b68a" : e === 1 ? "#91a6a9" : "#e4dcc3"), t.needsUpdate = !0);
		}
	});
	let h = {
		geometries: /* @__PURE__ */ new Set(),
		materials: /* @__PURE__ */ new Set(),
		textures: /* @__PURE__ */ new Set()
	};
	for (let e of l) e?.traverse((e) => {
		e.isMesh && (e.castShadow = e.receiveShadow = !0);
	});
	if (u) for (let [e, t] of n.fleet.vessels.entries()) {
		t.traverse((e) => {
			if (e.isMesh) {
				h.geometries.add(e.geometry);
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
					h.materials.add(t);
					for (let e of Object.values(t)) e?.isTexture && h.textures.add(e);
				}
			}
		});
		for (let e of [...t.children]) e.removeFromParent();
		let n = u.clone(!0);
		if (n.name = "Reference_Workboat_V4", t.add(n), e % 2 && n.traverse((e) => {
			e.isMesh && (e.material = (Array.isArray(e.material) ? e.material : [e.material]).map((e) => {
				if (!e.name.includes("Worn navy")) return e;
				let t = e.clone();
				return t.color.set("#7d957e"), t;
			}), e.material.length === 1 && (e.material = e.material[0]));
		}), e % 2 == 0 && d) {
			let e = d.clone(!0);
			e.position.y = .875, t.add(e);
		}
		t.userData.referenceModel = "harbor-tug-v4", t.userData.loaded = e % 2 == 0;
	}
	for (let e of Object.values(h)) for (let t of e) t.dispose();
	if (!u && d && d.traverse((e) => {
		if (e.isMesh) {
			e.geometry.dispose();
			for (let t of Array.isArray(e.material) ? e.material : [e.material]) t.dispose();
		}
	}), f && (e.getObjectByName("STORY_COUNTING_DESK_FALLBACK")?.removeFromParent(), f.name = "Reference_Counting_Desk_V4", f.position.set(Fe.x, 0, Fe.z), e.add(f)), p && n.restored) {
		let e = n.restored.shipAnchor, r = new t();
		r.add(p), r.updateMatrixWorld(!0);
		let i = new H().setFromObject(r), a = i.getSize(new W());
		a.x > a.z && (r.rotation.y = Math.PI / 2), r.updateMatrixWorld(!0), i = new H().setFromObject(r), a = i.getSize(new W());
		let o = i.getCenter(new W()), s = 42 / Math.max(a.x, a.z, .001);
		r.position.set(-o.x, -i.min.y, -o.z);
		let c = new t();
		c.scale.setScalar(s), c.add(r), e.add(c), n.restored.shipFallback.removeFromParent(), e.userData.model = "June ship_minghua_v2.glb";
	}
	e.userData.referenceModels = {
		boats: u ? 4 : 0,
		loaded: d ? 2 : 0,
		countingDesk: !!f
	};
	for (let [e, t] of s.entries()) t.status === "rejected" && console.warn("[reference-model]", a[e], t.reason);
}
//#endregion
//#region src/harborWater.js
function rt() {
	return new N({
		uniforms: {
			time: { value: 0 },
			dark: { value: 0 },
			coast: { value: -34 }
		},
		vertexShader: "\n      uniform float time;\n      varying vec3 waterPosition;\n      float swell(vec2 p){\n        return .085*sin(dot(p,vec2(.24,.13))-time*.64)\n          +.045*sin(dot(p,vec2(-.17,.38))-time*.82)\n          +.023*sin(dot(p,vec2(.71,.42))-time*1.18);\n      }\n      void main(){\n        vec4 world=modelMatrix*vec4(position,1.0);\n        world.y+=swell(world.xz);waterPosition=world.xyz;\n        gl_Position=projectionMatrix*viewMatrix*world;\n      }",
		fragmentShader: "\n      uniform float time,dark,coast;\n      varying vec3 waterPosition;\n      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}\n      float water(vec2 p){\n        float t=time;\n        float h=.085*sin(dot(p,vec2(.24,.13))-t*.64)+.045*sin(dot(p,vec2(-.17,.38))-t*.82)+.023*sin(dot(p,vec2(.71,.42))-t*1.18);\n        h+=.022*noise(p*2.3+vec2(-t*.13,t*.09));\n        h+=.011*noise(p*5.1+vec2(t*.19,-t*.12));\n        return h;\n      }\n      void main(){\n        vec2 p=waterPosition.xz;float e=.045;\n        vec3 n=normalize(vec3((water(p-vec2(e,0))-water(p+vec2(e,0)))/(2.0*e),1.0,(water(p-vec2(0,e))-water(p+vec2(0,e)))/(2.0*e)));\n        vec3 v=normalize(cameraPosition-waterPosition);\n        float facing=max(dot(n,v),0.0),fresnel=.035+.65*pow(1.0-facing,4.0);\n        float depth=smoothstep(0.0,24.0,coast-p.x);\n        float drift=noise(p*.11+vec2(time*.025,-time*.014));\n        vec3 shallow=vec3(.009,.072,.12),deep=vec3(.004,.025,.065);\n        vec3 body=mix(shallow,deep,depth)*( .89+.19*drift );\n        vec3 reflected=reflect(-v,n);\n        vec3 sky=mix(vec3(.025,.10,.19),vec3(.14,.28,.43),smoothstep(-.15,.65,reflected.y));\n        vec3 sunDirection=normalize(vec3(-.45,.72,.38));\n        vec3 halfDirection=normalize(sunDirection+v);\n        float glint=pow(max(dot(n,halfDirection),0.0),160.0)*.8;\n        float broad=pow(max(dot(n,halfDirection),0.0),22.0)*.12;\n        float shore=(1.0-smoothstep(.0,1.6,abs(coast-p.x)))*smoothstep(.68,.88,noise(vec2(p.y*2.3+time*.35,p.x*.8-time*.3)));\n        vec3 color=mix(body,sky,fresnel)+(glint+broad)*vec3(.95,.86,.64);\n        float ripples=smoothstep(.64,.83,noise(p*3.6+vec2(time*.17,-time*.21)))*smoothstep(.3,.5,noise(p*.7));\n        float detailFade=1.-smoothstep(150.,450.,distance(cameraPosition,waterPosition));\n        color+=vec3(.16,.24,.28)*ripples*.12*(.4+.6*detailFade);\n        color=mix(color,vec3(.68,.79,.76),shore*.45);\n        color=mix(color,color*vec3(.34,.43,.55),dark);\n        gl_FragColor=vec4(color,1.0);\n      }"
	});
}
//#endregion
//#region src/detailedBuildings.js
function it(e, { canvasFactory: r = () => document.createElement("canvas") } = {}) {
	let i = e.name === "Building_Office", a = e.name === "Building_Press_24m", o = i || a, [s, c, l] = e.min, [u, d, f] = e.max, p = u - s, m = f - l, h = d - c, g = i ? 1 : -1, _ = new t();
	_.name = e.name + "_Detailed", _.position.set((s + u) / 2, c, (l + f) / 2);
	let v = {
		wall: new C({
			color: o ? "#dedbd0" : "#eadfc8",
			roughness: .88
		}),
		trim: new C({
			color: "#f0e7d4",
			roughness: .8
		}),
		stone: new C({
			color: "#aaa99e",
			roughness: .9
		}),
		glass: new C({
			color: "#314e58",
			roughness: .35,
			metalness: .16
		}),
		iron: new C({
			color: "#3b4c48",
			roughness: .65
		}),
		roof: new C({
			color: "#656e68",
			roughness: .8
		}),
		door: new C({
			color: "#5b4534",
			roughness: .65
		})
	}, y = new ve(1, 1, 1), b = new ee().load(V("/images/campaign/texture-plaster.png"));
	b.colorSpace = A, b.wrapS = b.wrapT = pe, b.anisotropy = 8, v.wall.map = b, v.wall.bumpMap = b, v.wall.bumpScale = .024, v.wall.color.set("#efe4c9");
	let x = 0;
	function S(e, t, r, i, a, o, s, c = "Detail") {
		let l = y;
		if (s === v.wall) {
			l = new ve(e, t, r);
			let n = l.attributes.uv, i = [
				[r, t],
				[r, t],
				[e, r],
				[e, r],
				[e, t],
				[e, t]
			];
			for (let e = 0; e < n.count; e++) {
				let [t, r] = i[Math.floor(e / 4)];
				n.setXY(e, n.getX(e) * t / 3, n.getY(e) * r / 3);
			}
		}
		let u = new n(l, s);
		return u.name = c + "_" + x++, u.position.set(i, a, o), l === y && u.scale.set(e, t, r), u.castShadow = u.receiveShadow = !0, _.add(u), u;
	}
	let w = p / 2 * g, E = w - g * 1.55, D = -g * (p / 2 - .4), O = Math.abs(E - D), k = (E + D) / 2, j = h - (a ? 1.5 : .5);
	S(O - .72, j - .35, m - 1.32, k, (j + .35) / 2, 0, v.wall, "RecessedBuildingCore"), S(p, .35, m, 0, .175, 0, v.stone, "Foundation"), S(O + .25, .22, m - .25, k, j, 0, v.trim, "Cornice"), S(O, .18, m - .6, k, j + .2, 0, v.roof, "RoofSlab");
	for (let e of [-m / 2 + .35, m / 2 - .35]) S(O, .32, .12, k, j + .34, e, v.trim, "Parapet");
	for (let e of [E, D]) S(.12, .32, m - .6, e, j + .34, 0, v.trim, "Parapet");
	let M = a ? 8 : i ? 6 : 2, N = (j - .6) / M, P = a ? 8 : i ? 7 : 8, F = m - .6, I = F / P;
	function L(e, t, n, r, i, a) {
		S(.04, i, r, e - a * .17, t, n, v.glass, "RecessedWindowGlass");
		for (let o of [-r / 2 - .055, r / 2 + .055]) S(.35, i + .2, .11, e - a * .145, t, n + o, v.stone, "WindowReveal");
		for (let o of [
			-r / 2,
			0,
			r / 2
		]) S(.17, i + .13, .065, e + a * .055, t, n + o, v.trim, "WindowMullion");
		for (let o of [
			-i / 2,
			0,
			i / 2
		]) S(.17, .065, r + .13, e + a * .055, t + o, n, v.trim, "WindowFrame");
		S(.32, .12, r + .25, e + a * .1, t - i / 2 - .1, n, v.stone, "WindowSill");
	}
	for (let e = 0; e < M; e++) {
		let t = .55 + N * (e + .5), n = o ? Math.min(1.65, N * .65) : N * .64, r = (N - n) / 2;
		for (let [e, i] of [[E, g], [D, -g]]) {
			for (let a of [-1, 1]) S(.35, r, m - .6, e - i * .175, t + a * (n / 2 + r / 2), 0, v.wall, "FacadeSpandrel");
			for (let r = 0; r <= P; r++) {
				let a = I * .37 * (r === 0 || r === P ? .5 : 1), o = -F / 2 + r * I + (r === 0 ? a / 2 : r === P ? -a / 2 : 0);
				S(.35, n, a, e - i * .175, t, o, v.wall, "FacadeWindowPier");
			}
		}
		for (let r = 0; r < P; r++) {
			let i = (r - (P - 1) / 2) * I;
			e === 0 && Math.abs(i) < I * 1.4 ? S(.35, n, I * .63, E - g * .175, t, i, v.wall, "EntranceWall") : L(E + g * .045, t, i, I * .63, n, g), L(D - g * .05, t, i, I * .63, n, -g);
		}
		e > 0 && S(O + .12, .13, m - .4, k, .5 + e * N, 0, v.trim, "FloorBelt");
		let i = Math.max(3, Math.floor(O / 2.8));
		for (let e of [-1, 1]) {
			let a = e * (m / 2 - .3);
			for (let i of [-1, 1]) S(O, r, .35, k, t + i * (n / 2 + r / 2), a - e * .175, v.wall, "SideSpandrel");
			for (let r = 0; r <= i; r++) {
				let o = O / i * .4 * (r === 0 || r === i ? .5 : 1);
				S(o, n, .35, D + (E - D) * r / i + (r === 0 ? g * o / 2 : r === i ? -g * o / 2 : 0), t, a - e * .175, v.wall, "SideWindowPier");
			}
		}
		for (let e of [-1, 1]) for (let r = 0; r < i; r++) {
			let a = D + (E - D) * (r + .5) / i, o = e * (m / 2 - .27), s = O / i * .6;
			S(s, n, .04, a, t, o - e * .17, v.glass, "RecessedSideWindow");
			for (let r of [-s / 2 - .05, s / 2 + .05]) S(.1, n + .13, .35, a + r, t, o - e * .145, v.stone, "SideWindowReveal");
			for (let r of [
				-s / 2,
				0,
				s / 2
			]) S(.065, n + .13, .18, a + r, t, o + e * .04, v.trim, "SideFrame");
			for (let r of [-n / 2, n / 2]) S(s + .13, .065, .18, a, t + r, o + e * .04, v.trim, "SideFrame");
		}
	}
	let R = a ? 3.2 : i ? 2.65 : 3.15, z = a ? 3.8 : i ? 2.7 : 4;
	S(.15, R, z, E + g * .1, .35 + R / 2, 0, v.door, "DoubleDoor");
	for (let e of [-z * .25, z * .25]) S(.07, R * .6, z * .36, E + g * .19, R * .63, e, v.glass, "DoorGlazing"), S(.09, .45, .055, E + g * .25, 1.45, e * .35, v.iron, "DoorHandle");
	for (let e of [-z / 2 - .3, z / 2 + .3]) S(.45, R + .5, .4, E + g * .25, (R + .5) / 2, e, v.trim, "EntryColumn");
	S(1.25, .25, z + 1.7, E + g * .5, R + .6, 0, v.trim, "EntranceCanopy");
	for (let e = 0; e < 4; e++) S(.32, .09 * (e + 1), z + 1.4, w - g * (.2 + e * .32), .045 * (e + 1), 0, v.stone, "EntryStep");
	if (!o) {
		let e = w - g * .7, t = 4.35;
		S(1.3, .28, m - .65, e, t, 0, v.trim, "HallArcadeEntablature");
		for (let n = 0; n <= 6; n++) {
			let r = (n - 3) * (m - 1.8) / 6;
			Math.abs(r) < z / 2 + .5 || (S(.42, t - .42, .42, e, (t + .28) / 2, r, v.wall, "HallArcadeColumn"), S(.62, .18, .62, e, .37, r, v.stone, "HallArcadeBase"), S(.64, .2, .64, e, t - .18, r, v.trim, "HallArcadeCapital"));
		}
	}
	let te = r();
	te.width = 2048, te.height = 320;
	let B = te.getContext("2d");
	B && (B.fillStyle = o ? "#e8e1cc" : "#704a36", B.fillRect(0, 0, 2048, 320), B.strokeStyle = o ? "#71634e" : "#d9c28b", B.lineWidth = 12, B.strokeRect(18, 18, 2012, 284), B.fillStyle = o ? "#3c4b43" : "#f2deb0", B.font = "bold 190px \"KaiTi\", \"SimSun\", serif", B.textAlign = "center", B.textBaseline = "middle", B.fillText(a ? "蛇 口 通 讯 大 楼" : i ? "蛇口工业区 · 员工大楼" : "职 工 礼 堂", 1024, 170, 1900));
	let ne = new le(te);
	ne.colorSpace = A, ne.anisotropy = 8;
	let re = new n(new T(z + 3, .9), new C({
		map: ne,
		roughness: .75
	}));
	re.name = "ReadablePlaque", re.rotation.y = g * Math.PI / 2, re.position.set(E + g * .22, R + 1.3, 0), _.add(re);
	for (let e of [-m / 2 + .5, m / 2 - .5]) S(.1, j, .1, E + g * .2, j / 2, e, v.iron, "Drainpipe");
	if (!i) for (let e = 0; e <= P; e++) S(.22, j - .5, .2, E + g * .13, (j + .5) / 2, (e - P / 2) * I, v.trim, "Pilaster");
	if (a) {
		S(3, 1.3, 3, k, h - .65, m * .25, v.wall, "RooftopServiceRoom");
		for (let e of [-m * .25, m * .25]) S(.28, j - .5, .32, E + g * .12, (j + .5) / 2, e, v.trim, "VerticalFacadePier");
	}
	return _.updateMatrixWorld(!0), _;
}
//#endregion
//#region src/campaignDialogue.js
var X = (e, t) => ({
	speaker: e,
	text: t
}), at = (e, t, n) => ({
	label: e,
	text: t,
	speaker: n
}), ot = {
	letter: {
		speaker: "ahai",
		scene: "阿海认出了你手里的信，接过行李，把你领到报到棚前。",
		lines: [X("ahai", "总算等到你了！船上晃得厉害吧？先坐，水在桌上。"), X("ahai", "信里我只顾着说这里缺人，没来得及问你。大老远跑来，你最惦记的是什么？")],
		choices: {
			income: at("先问明白工钱，心里才踏实。", "走，我陪你去问周姐。每月怎么发，多干的怎么算，咱们一项项问清楚。"),
			skill: at("我想学门手艺，往后能靠自己。", "那你来对地方了。明早跟我去工地，先认工具，有不懂的就问。"),
			horizon: at("我想看看，这地方怎么变成一座城。", "现在还只看得见山和泥路。别急，往后咱们一起瞧。先去帮周姐一个忙。")
		}
	},
	handoff: {
		speaker: "zhou",
		scene: "周姐翻了两页交接本，又望向雨棚外。",
		lines: [X("zhou", "账上领了六捆木板，堆场里只剩三捆。下一班马上来了，这个数对不上，我没法交班。"), X("zhou", "你替我去看看另外三捆在哪儿。东西找齐了，这本账该怎么交出去？")],
		choices: {
			annotated: at("我把三处去向补上，借走的那捆另记。", "好，便道上的那捆还得收回来。我在这儿加一行，下一班就不会找错。"),
			waited: at("先把经手的人叫来，一起对一遍。", "行，我去找补雨棚的师傅。你守着这本账，等人齐了再签。"),
			guided: at("我带下一班走一圈，当面交清楚。", "那就劳你再跑一趟。我把名字签上，交到谁手里也记下来。")
		}
	},
	reply: {
		speaker: "ahai",
		scene: "工棚里亮起一盏灯。阿海把一支铅笔推到你面前。",
		lines: [X("ahai", "第一天就跑了这么多地方，腿酸了吧？给家里写封信，他们还等着呢。"), X("ahai", "有好消息就说好消息，有难处也能说。你想先写哪一句？")],
		choices: {
			reassure: at("“我平安到了，已经有地方住。”", "嗯，家里先盼这一句。写完我替你找个信封，明早一起寄。"),
			candid: at("“这里还简陋，好在有人照应。”", "就这么写吧。头几天谁都不习惯，慢慢来。"),
			hopeful: at("“明天我要跟师傅学一件新本事。”", "那可说定了。明早我来叫你，带你去山前看看。")
		}
	},
	survey: {
		speaker: "zhang",
		scene: "老张把草帽往后一推，指了指山坡，又指向海边。",
		lines: [X("zhang", "你看，石头在山上，码头要填在海边。中间这条路要是堵住，哪头都干不了。"), X("zhang", "先别忙着问什么时候开炮。跟我看看山坡、便道和岸边，三处都得接得上。")],
		response: "看出来了吧？山上干得再快，车过不去，岸边照样等着。来，跟几位师傅商量商量。"
	},
	planning: {
		speaker: "yuan",
		scene: "几个班组围在草图旁。袁庚听完运输队的情况，把图往中间推了推。",
		lines: [X("zhang", "山上说能开工，岸边说还没腾出地方。车队夹在中间，两头都催我。"), X("yuan", "港口、道路，哪一头都等不起。光催没用。你刚从现场回来，说说先把哪件事接上？")],
		choices: {
			route: at("先把路腾出来，定好车怎么进出。", "我这就叫运输队去看转弯那段。车能一趟趟接上，才不至于堵在山脚。"),
			shore: at("先去岸边问清楚，土石到底卸在哪儿。", "好，我让司机先等一等。卸料口定下来，再给车队画个记号。"),
			team: at("把几位带班的叫来，摊开这张图一起定。", "也好，别再托人传话了。我叫他们过来，当面把先后次序排清楚。")
		}
	},
	archive: {
		speaker: "zhang",
		scene: "山前的工人陆续退到警戒线外。老张也收起了手里的草图。",
		lines: [X("zhang", "人都退到线外了。你跟紧我，站这边。"), X("zhang", "往后船要靠进来，得从今天这一步开始。听——")],
		response: "响了。等尘土落下去，还得一车一车往外运。今晚去计工处，你就知道大伙忙了多少。"
	},
	count: {
		speaker: "zhou",
		scene: "1980年8月，工地恢复超产奖。周姐摊开一张计工单。",
		lines: [X("zhou", "按恢复后的办法算，一天定额五十五车，定额内一车奖两分，超过的每车四分。"), X("zhou", "你来替我核一张。车数别漏，大家忙了一天，正等着看。")],
		response: "这张对上了。把计工单拿给老张，他正和工友们聊这个办法。"
	},
	policy: {
		speaker: "zhang",
		scene: "老张看着计工单，旁边的工友也围了过来。",
		lines: [X("zhang", "以前多跑少跑，拿的差不多。现在多运一车能多拿一点，谁不愿意多跑两趟？"), X("zhou", "可我也得把话说在前头：只盯着车数，装得够不够、路上安不安全，谁来管？你怎么看？")],
		choices: {
			piece: at("合格的运量照实记，多干的就该多拿。", "这话我认。少装一铲也算一车可不行，车数和验收得一起记。", "zhang"),
			fixed: at("先别急着加车，路和工具都得跟上。", "也是，昨天车轮陷在泥里，想多跑都跑不动。这事得一并提上去。", "zhang"),
			trial: at("先试一段，车数、质量和事故都记下来。", "那我另开一页。跑得快不快，究竟出了什么问题，过几天摊开来看。", "zhou")
		}
	},
	review: {
		speaker: "zhang",
		scene: "又一个傍晚，老张把旧计工单从口袋里掏出来。",
		lines: [X("zhang", "今年四月停发奖金时，大伙围在工棚里议论。我把这些计工单都留着，不能只凭谁一句话。"), X("zhou", "办法有争论，账更要记清。哪天有人来问，就把前后的单子拿出来。")],
		response: "你也留一张吧。以后再翻到它，别只记得“四分钱”，也记得当时等着算账的这些人。"
	},
	contract: {
		speaker: "secretary",
		scene: "办公桌上摆着两份合同。陈秘书把其中一份转向你。",
		lines: [X("secretary", "这一份给你留着。先看清做什么、报酬怎么算，还有双方各担什么责任。"), X("secretary", "哪里没说清，现在就问。别光看见签名的地方，就急着把名字写上。")],
		response: "都看过了？那你收好自己的这份。出门往街口走，老张他们正忙着挂一块新牌子。"
	},
	slogan: {
		speaker: "zhang",
		scene: "几块写着大字的板子靠在支架旁，老张腾不出手来。",
		lines: [X("zhang", "来得正好，帮我扶一下！这几块得先排好，钉上去可不好拆。"), X("zhang", "“时间就是金钱，效率就是生命。”字都在这儿，你把顺序排给我看。")],
		response: "齐了！你往后站站，看歪没歪。主编刚才来找你，说有几封信等着送呢。"
	},
	messenger: {
		speaker: "editor",
		historyLabel: "这一页，也留下了当年的声音",
		scene: "五张签收回执摆在主编桌上，其中一张沾了雨水。",
		lines: [X("editor", "这几处你都跑到了？来，坐下，说说工棚那边怎么答的。"), X("editor", "信送到了，事情还没完。你打算怎么接着办？")],
		choices: {
			faithful: at("按原话转交，批评的那段也留下。", "好，我把原信留档。你带一份过去，请他们给个回音。", "editor"),
			clarify: at("我先去问清是哪间工棚、漏了多久。", "把这些补在旁边，原信先别改。我等你回来，一起送过去。", "editor"),
			hold: at("先交给负责修缮的人，约个日子回访。", "那你把日期记下来。到时候再去，别让他们只等来一句“正在处理”。", "editor")
		}
	},
	ballot: {
		speaker: "zhang",
		scene: "1985年4月，职工直接选举管委会。老张在礼堂门口排着队。",
		lines: [X("zhang", "干活记车数，我熟。让我挑管事的人，还真得想一想。"), X("secretary", "三个人的主张都在票上。你关心哪件事，就看看谁愿意去办。想好了，再把票折上。")],
		action: "接过选票",
		choices: {
			reformer: at(null, "你看重肯做事、敢试的人。那咱们往后也看着，他答应的机会能不能落到人头上。", "zhang"),
			moderate: at(null, "住处和吃饭，都是天天要碰的事。你这一票，他们可得记在心上。", "zhang"),
			conservative: at(null, "有人把规矩讲清，把责任担下来，大伙做事也能少点悬心。", "zhang")
		}
	},
	visit: {
		speaker: "ahai",
		historyLabel: "你也把明华轮记进了行程",
		scene: "走出礼堂，阿海提起1984年1月的视察，展开一张街区图。",
		lines: [X("ahai", "我家里人来信，问这些年蛇口变成什么样了。光说“变了很多”，他们哪想得出来？"), X("ahai", "假如只有半天，你带他们看哪三处？先去哪儿，后去哪儿，你来排。")],
		response: "行，就照这条路走。你讲你亲眼见过的，我补上你没来时的事。"
	},
	read: {
		speaker: "editor",
		scene: "主编把桌上的稿子挪开，露出一封折了几道的来信。",
		lines: [X("editor", "你跑过工棚，知道他们说的是什么。这封信先由你看看。"), X("editor", "别急着改字。听听写信的人到底在盼什么。")],
		action: "展开来信",
		response: "看完了？建设的稿子在这边，工人的信在这边。今天的头版，我们得作个安排。"
	},
	frontpage: {
		speaker: "editor",
		historyLabel: "批评与回应，曾被一同公开",
		scene: "头版样张只剩下一块空白。主编把铅笔递给你。",
		lines: [X("editor", "建设的消息要登，工人的难处也还没解决。"), X("editor", "你刚从他们那儿回来。这里怎么排，你说个办法。")],
		choices: {
			dialogue: at("来信和答复并排，让大家都看得见。", "那我留出两栏。答复还没到的地方空着，不能替人把话说满。"),
			followup: at("我再跑一趟，核实了写成跟进报道。", "好，纸给你留着。回来别只写“去看过”，他们最想知道什么时候能修好。"),
			building: at("建设消息放头版，给来信留个固定栏目。", "可以，下一期也得有。别今天开了栏，往后就找不到地方。")
		}
	},
	reflection: {
		speaker: "ahai",
		scene: "编辑室窗外亮起了灯。阿海在门口等你，手里还是那本旧手记。",
		lines: [X("ahai", "还记得你刚下船那会儿吗？报到棚在哪儿都要问人。现在这几条路，你闭着眼也认识了。"), X("ahai", "本子快写满了。最后这一页，你想留给什么？")],
		choices: {
			people: at("留给这些人，也记下他们的难处。", "那就从周姐写起，还有老张。明天见到他们，我告诉他们一声。"),
			rules: at("记下那些办法，怎么试，又怎么改。", "别忘了写大伙争过的那些话。往后有人遇上同样的难处，也好翻翻。"),
			places: at("把走过的路画下来，看看从哪儿来到哪儿去。", "把报到棚也画上。以后房子再多，咱们也能找到第一天落脚的地方。")
		}
	}
}, Z = (e, t, n) => ({
	id: e,
	label: t,
	response: n
}), st = (e, t) => ({
	image: "/images/history/" + e,
	caption: t
}), ct = (e, t, n) => ({
	video: e,
	caption: t,
	poster: n
}), lt = (e, t, n, r) => ({
	x: e,
	z: t,
	label: n,
	lead: r
}), ut = (e, t, n, r, i = {}) => ({
	id: e,
	title: t,
	kind: n,
	text: r,
	...i,
	story: ot[e],
	options: i.options?.map((t) => ({
		...t,
		label: ot[e]?.choices?.[t.id]?.label || t.label,
		response: ot[e]?.choices?.[t.id]?.text || t.response
	}))
}), dt = [
	{
		id: "arrival",
		target: {
			x: -21,
			z: 19.5,
			label: "报到棚"
		},
		lead: "船靠了岸。阿海在信里写过：报到棚就在岸边。沿着便道走过去，找周姐报到。",
		no: "01",
		title: "抵达蛇口",
		subtitle: "一封来信，把你带到海边。",
		date: "1979 · 初到",
		place: "岸边与报到棚",
		image: "01-arrival",
		anchor: [
			-28,
			2,
			19
		],
		scene: "arrival",
		history: "1979年，蛇口工业区开始建设。来到这里的建设者面对的是需要逐步完善的生产与生活条件。来信、阿海、周姐和木板交接是为体验编写的个人故事。",
		sources: ["arrival"],
		tasks: [
			ut("letter", "带着来信出发", "choice", "阿海在信里说：海边正在建设，需要肯做事的人。你联系好接洽人、办妥手续，带着信来到蛇口。眼下，你最想问什么？", {
				options: [
					Z("income", "这份工作，能不能让生活安稳些？", "阿海先带你看工棚和食堂，并答应陪你问清劳动报酬。"),
					Z("skill", "能不能在这里学一门手艺？", "阿海把你介绍给熟悉工具的工友，让你先从观察和记录做起。"),
					Z("horizon", "我想看看，一座新城怎样建起来。", "阿海指向山和海：眼前的路、码头和住处，都还有事要做。")
				],
				reveal: {
					text: "你脚下这片海边，几个月前刚刚获批：1979年1月31日，中央批复同意建立蛇口工业区。招商局档案中，至今保存着批准建立时圈划过的《香港明细全图》。",
					media: [st("shekou-archive-map.png", "《香港明细全图》档案影像（图上有深圳市档案馆水印）")],
					source: ["archives", "election"]
				}
			}),
			ut("handoff", "六捆木板，三处去向", "evidence", "周姐要核对六捆木板。先查看现场三条线索，再决定怎样把交接记录留给下一班。", {
				clues: [
					[
						"yard",
						"堆场里",
						"三捆木板仍在堆场，绳结和标记完整。"
					],
					[
						"shelter",
						"雨棚旁",
						"两捆木板已用于补雨棚，工友能说明去向。"
					],
					[
						"road",
						"便道边",
						"一捆木板临时垫在泥地上，尚未补入记录。"
					]
				],
				options: [
					Z("annotated", "按实际去向补记，并注明临时借用", "你写下“堆场3、雨棚2、便道1”。下一班能按记录找到六捆木板。"),
					Z("waited", "请经手工友一起核对后再签收", "交接慢了一点，经手人共同确认了数量和去向。"),
					Z("guided", "带下一班到三处现场交接", "你多走了一小段路，把纸上的去向与实物逐一对上。")
				],
				at: lt(-24.2, 21.5, "堆场", "周姐把记录本递给你：“木板对不上数，去堆场那边看看。”")
			}),
			ut("reply", "写下第一封回信", "choice", "天色暗下来。你把随身的信纸展开，准备把今天发生的事告诉家里。", {
				options: [
					Z("reassure", "先报平安，再说安顿的事", "家书先写平安，也写下住处还简陋、自己正在熟悉工作。"),
					Z("candid", "把困难和工友的帮助一起写下来", "家书留下了陌生与疲惫，也记下有人愿意带你认识这里。"),
					Z("hopeful", "写下明天想学会的一件事", "你写下明天的打算：先把手上的事做清楚，再慢慢学会新的本领。")
				],
				at: lt(-23, 19, "工棚", "交接办完，天快黑了。回工棚去，把今天的事写进家书。"),
				reveal: {
					text: "你写信的这些日子，岸线正在一点点改变。1979年夏天，蛇口的顺岸码头已经开始施工。",
					media: [st("port-construction-1979.jpg", "1979年8月，蛇口工业区顺岸码头施工现场（六月版资料图）")],
					source: "arrival"
				}
			})
		]
	},
	{
		id: "quarry",
		target: {
			x: 32,
			z: -42,
			label: "山前观察点"
		},
		lead: "第二天一早，阿海叫醒你：“今天带你去看开山。”往东走，到山前的观察点去。",
		no: "02",
		title: "开山筑港",
		subtitle: "山与海之间，先要有一条路。",
		date: "1979 · 建设之初",
		place: "山前观察点",
		image: "02-quarry",
		anchor: [
			28,
			5,
			-42
		],
		scene: "quarry",
		history: "蛇口工业区早期建设包括开山、道路和码头等基础工程。开山是建设过程中的集体劳动与工程组织，并不由游戏中的个人选择改变。此处使用“1979年7月”，不合并不同资料中的具体日期口径。",
		sources: [
			"arrival",
			"quarry",
			"video"
		],
		tasks: [
			ut("survey", "读懂眼前的工地", "observe", "在观察棚里，查看山坡、运输路和岸线。把开山与筑港之间的关系连起来。", { clues: [
				[
					"hill",
					"看山坡",
					"山体挡在施工区域与道路之间，裸岩面显出开挖层次。"
				],
				[
					"haul",
					"看运输路",
					"土石需要经过运输通路，抵达岸边施工区域。"
				],
				[
					"shore",
					"看岸线",
					"岸边的基础工程，为后续装卸与交通创造条件。"
				]
			] }),
			ut("planning", "有限时间，先协调什么？", "choice", "这是一次工程组织的情境讨论。现场还需要把通路、运输和岸边施工接起来。", { options: [
				Z("route", "先把运输通路和作业衔接安排清楚", "你的安排先解决工序之间的连接，后续运输更容易协调。"),
				Z("shore", "先核对岸边施工的需求与接收位置", "你的安排先弄清材料去向，避免土石运到现场却无处交接。"),
				Z("team", "先让各工序负责人共同确认计划", "你的安排让信息先对齐，现场准备更充分，但需要多留一点协调时间。")
			] }),
			ut("archive", "见证开山，回到历史", "video", "看一段旧版保留的开山节目片段，也可以阅读文字摘要后继续。历史事件按史料展示，不随刚才的选择改写。", {
				video: "archive-blast-full.mp4",
				summary: "1979年7月，蛇口工业区基础工程进入建设阶段。山体、通路和岸线的改变，构成了后来港区发展的起点。",
				source: "video",
				reveal: {
					text: "史料记载：1979年7月，蛇口工业区基础工程破土动工，“开山第一炮”后来被称为改革开放的启幕之声。不同资料对具体日期有7月2日、7月8日两种说法，这里统一写作“1979年7月”。",
					media: [st("blast-first-shot-1979.jpg", "蛇口“开山第一炮”（六月版资料图）")],
					source: "quarry"
				}
			})
		]
	},
	{
		id: "wages",
		target: {
			x: -29,
			z: 10,
			label: "码头计工处"
		},
		lead: "1980年8月，码头工地恢复了超产奖。收工后，工友们来到计工处，等着周姐核对运量和奖金。",
		no: "03",
		title: "四分钱",
		subtitle: "多运的一车土，怎样被看见？",
		date: "1979—1980 · 劳动与报酬",
		place: "码头计工处",
		image: "03-wages",
		anchor: [
			-29,
			2,
			-9
		],
		scene: "wages",
		history: "1979年10月，工地试行每日定额40车，每超一车奖4分。1980年4月停发，同年8月恢复。计工单采用恢复后的办法：每日定额55车，定额内每车奖2分，超出部分每车奖4分。",
		sources: ["bonus", "wages"],
		tasks: [
			ut("count", "核对今天的计工单", "wage", "按1980年8月恢复后的奖励办法核对当日奖金：每日定额55车，定额内每车奖2分，超出部分每车奖4分。"),
			ut("policy", "你会怎样回应工友？", "choice", "有人说，多干的劳动应当被看见；也有人担心，数量之外的质量和安全会被忽略。你更支持哪一种安排？", {
				match: "piece",
				options: [
					Z("piece", "记录合格运量，对超额部分给予奖励", "你支持让额外劳动得到可见回报，同时要求把质量与安全核对写入记录。"),
					Z("fixed", "先保持固定报酬，把困难逐项解决", "你优先保持收入稳定。工友仍希望看到额外劳动与回报之间更清楚的关系。"),
					Z("trial", "先做小范围试行，再公开讨论记录", "你希望用可核对的记录检验办法，让支持与顾虑都有机会被讨论。")
				],
				historical: "piece",
				at: lt(-29, 13, "码头边的工友", "计工单核完，几个工友在码头边争了起来。过去听听。"),
				reveal: {
					match: "1979年10月，工地试行超产奖：每天定额40车，每多运一车奖4分。",
					other: "工地当时试行按车计奖。1979年10月，每天定额40车，每多运一车奖4分。",
					after: "1980年4月奖金停发。8月恢复后，每天定额55车，定额内每车奖2分，超出部分每车奖4分。",
					media: [st("overproduction-bonus-approval.jpeg", "关于蛇口工业区超产奖问题的批示（复印件）")],
					source: "bonus"
				}
			}),
			ut("review", "把争论放回当时", "reading", "旧版把这段故事做成工资互动。这里保留算账和选择，再回看真实的制度探索：奖励办法经历过争论与调整，不能用一次点击概括它的全部过程。", { reveal: {
				text: "1983年，蛇口工业区实施工资改革方案，工资由基本工资、岗位和职务工资、浮动工资等部分构成。这里展出1985年12月蛇口电脑公司职工工资表。",
				media: [st("wage-slip.png", "1985年12月，蛇口电脑公司职工工资表")],
				source: "bonus"
			} })
		]
	},
	{
		id: "daily",
		target: {
			x: -9.79,
			z: 0,
			label: "行政办公楼"
		},
		lead: "几年过去，工棚旁盖起了办公楼。今天你要去那里，签一份把工作和报酬写清楚的约定。",
		no: "04",
		title: "立约与日常",
		subtitle: "纸上的约定，走进每天的生活。",
		date: "1980年代 · 城市日常",
		place: "办公楼与职工街巷",
		image: "04-daily",
		anchor: [
			21,
			2,
			-22
		],
		scene: "daily",
		history: "早期蛇口在用人、报酬和管理方式上持续探索。“时间就是金钱，效率就是生命”成为与蛇口联系紧密的口号。五封信沿用旧版虚构叙事，不能作为真实个人往来或历史引语。",
		sources: ["daily", "voices"],
		tasks: [
			ut("contract", "把约定读清楚", "observe", "旧版合同交互接到办公桌上。先阅读工作内容、报酬说明和双方责任；这是一份体验用示意文本。", {
				reveal: {
					text: "这份约定在历史上有原型。蛇口较早推行劳动合同制，蛇口改革开放博物馆至今陈列着一份1985年的《合同制工人呈批表》。",
					media: [st("labor-contract-1985.jpg", "《合同制工人呈批表》，1985年（蛇口改革开放博物馆展品，图源人民画报）")],
					source: "daily"
				},
				clues: [
					[
						"work",
						"工作内容",
						"知道自己负责什么，也知道遇到困难向谁说明。"
					],
					[
						"pay",
						"报酬说明",
						"把计算依据与核对方式写清楚，不只留下一个口头数字。"
					],
					[
						"rights",
						"双方责任",
						"约定需要双方了解；不清楚的地方可以先提出问题。"
					]
				]
			}),
			ut("slogan", "拼起街边的标语", "slogan", "按顺序选择四块字牌，把旧版的标语拼装放回街巷。", {
				pieces: [
					"效率就是",
					"金钱",
					"生命",
					"时间就是"
				],
				answer: [
					"时间就是",
					"金钱",
					"效率就是",
					"生命"
				],
				at: lt(-3, 22, "街口标语牌", "签完约定出门，街口正在挂一块新标语牌，工人们喊你搭把手。"),
				reveal: {
					text: "1982年，袁庚提出“时间就是金钱，效率就是生命”。后来，这句口号被制成标语牌，竖在通往班船码头的路旁。1984年10月，它出现在国庆35周年庆典的游行彩车上。",
					media: [st("slogan-original-photo.jpg", "标语牌原始照片（图源深圳前海管理局，六月版资料）"), st("national-day-float-1984.jpg", "1984年国庆35周年游行彩车")],
					source: "sloganArchive"
				}
			}),
			ut("messenger", "五封信，走过一个街区", "delivery", "沿用旧版信使的五个站点。按顺序查看来信与收件回应，最后决定怎样处理工人的意见。", {
				stops: [
					[
						"工棚区",
						"奖金通知",
						"老张把通知摊在桌上，想先看清计算与核对的办法。"
					],
					[
						"行政办公楼",
						"港商联系函",
						"秘书留下签收记录，请你把回执带回。"
					],
					[
						"主编办公室",
						"一封工人来信",
						"工人写下漏雨和生活困难，希望有人认真回应。"
					],
					[
						"工棚区·回访",
						"处理进度的回信",
						"你带回了受理情况，工友追问下一步什么时候能有消息。"
					],
					[
						"码头",
						"放下今天的报纸",
						"报纸被放到工棚的小桌上，几个人围过来一起读。"
					]
				],
				options: [
					Z("faithful", "保留原意，核实后继续转交", "你保留了来信的批评与具体问题，并让处理进度有记录可查。"),
					Z("clarify", "先找写信人补充细节", "你补齐地点、时间与事情经过，来信的问题更具体。"),
					Z("hold", "暂缓刊登，先跟进解决情况", "你先跟进处理，但也留下回访日期，避免来信无声地搁置。")
				],
				historical: "faithful",
				at: lt(22, -22, "工棚区", "《蛇口通讯》试刊后，编辑室托你送几封信。第一站是工棚区。"),
				stopsAt: [
					[22, -22],
					[-9.79, 0],
					[-10.93, -29],
					[21, -19],
					[-29, 13]
				],
				reveal: {
					match: "你保留了来信里的批评，当年的蛇口也有过这样的纸面空间。《蛇口通讯》于1984年12月30日试刊，刊登读者来信和批评意见。",
					other: "《蛇口通讯》于1984年12月30日试刊，刊登读者来信和批评意见。",
					media: [st("shekou-newspaper.jpeg", "《蛇口通讯》报纸（六月版资料图）")],
					source: "newsroom"
				}
			})
		]
	},
	{
		id: "voices",
		target: {
			x: 4,
			z: 0,
			label: "职工礼堂"
		},
		lead: "1985年4月，工业区职工直接选举管委会。礼堂前有人在谈候选人的主张，去听听吧。",
		no: "05",
		title: "开声与参与",
		subtitle: "从一张选票，到一条参观路线。",
		date: "1984—1985 · 参与和展示",
		place: "职工礼堂",
		image: "05-voices",
		anchor: [
			17,
			4,
			0
		],
		scene: "voices",
		history: "1984年1月，邓小平视察蛇口。1984年4月，工业区首次举行对管委会的信任投票。1985年4月，职工直接选举管委会。游戏设置三位虚构候选人，投票结束后，你可以为亲友安排一条讲述街区变化的路线。",
		sources: [
			"voices",
			"election",
			"visit"
		],
		tasks: [ut("ballot", "听主张，投出一票", "choice", "这一场景取材于1985年4月职工直接选举管委会。三位候选人和他们的主张均为虚构。", {
			options: [
				Z("reformer", "张国栋 · 效率与机会", "你希望有能力、愿意尝试的人获得更多做事的机会。"),
				Z("moderate", "陈慧芳 · 生活与保障", "你希望发展的议程里，始终有工人的住处和日常生活。"),
				Z("conservative", "刘德明 · 规则与责任", "你希望探索有清楚的责任与规则，让承诺能够被核对。")
			],
			reveal: {
				banner: "这一票的背后，是真实的历史",
				text: "三位候选人是虚构的，可“投票”这件事真实发生过。1984年4月，300余名干部参加对管委会的首次信任投票，管委会全体成员获信任票295张。1985年4月，在工业区工作超过30天的正式职工直接选举管委会。本场景取材于这次直选。",
				media: [st("election-1985.jpeg", "蛇口街头的投票箱（六月版资料图，具体年份待核）"), ct("/videos/history/democratic-election.mp4", "民主选举情境影像：情境影像，非原始档案", "/images/history/election-1985.jpeg")],
				source: "voices"
			}
		}), ut("visit", "用三处地方讲述变化", "route", "沿用旧版参观路线玩法，从五处地方选三处，按你点击的顺序组成一次讲述。", {
			places: [
				["port", "蛇口码头"],
				["factory", "合资工厂"],
				["housing", "工人社区"],
				["school", "培训中心"],
				["minghua", "明华轮"]
			],
			historical: { route: "minghua" },
			reveal: {
				match: "你把明华轮放进了讲述，历史上它真的成了蛇口的名片。1984年1月，邓小平视察蛇口工业区，在明华轮上题写了“海上世界”四个字。",
				other: "你的路线没有经过明华轮，可历史在那里留下了一笔：1984年1月，邓小平视察蛇口工业区，在明华轮上题写了“海上世界”四个字。",
				media: [st("deng-inscription.jpg", "邓小平题写的“海上世界”（六月版资料图）"), st("deng-visit-shekou-1984.jpg", "1984年1月26日，邓小平在蛇口工业区（图源人民网）")],
				source: "election"
			}
		})]
	},
	{
		id: "newsroom",
		target: {
			x: -10.93,
			z: -29,
			label: "蛇口通讯编辑室"
		},
		lead: "投完票，你想把这几年的见闻写下来。编辑室的桌上，有一封等待回应的来信。",
		no: "06",
		title: "通讯与回响",
		subtitle: "让不同的声音，留在同一张纸上。",
		date: "1980年代 · 报刊与街区",
		place: "蛇口通讯编辑室",
		image: "06-newsroom",
		anchor: [
			0,
			5,
			-29
		],
		scene: "newsroom",
		history: "1984年12月30日，《蛇口通讯》试刊。1986年1月10日，第16期以《蛇口通讯报》的名称公开发行。本章的来信、标题及编辑回应为游戏演绎。",
		sources: ["newsroom", "visit"],
		tasks: [
			ut("read", "摊开桌上的来信", "reading", "工人写道：我们关心生产，也关心住处、食堂和每天的生活。城市的变化很快，意见能否有一个被认真听见的地方？这封信沿用当前编辑室的叙事演绎。"),
			ut("frontpage", "决定今天的头版", "choice", "报纸的版面有限。你准备怎样安排这封来信与建设消息？", {
				options: [
					Z("dialogue", "来信与回应并列，让问题继续被看见", "头版保留工人的具体问题，同时列出回应与后续核对时间。"),
					Z("followup", "先核实问题，做一次跟进报道", "头版留下实地核对的位置，下一次报道需要回答处理到了哪一步。"),
					Z("building", "建设报道为主，来信设专栏持续追踪", "头版展示建设进展，来信专栏持续记录尚未解决的问题。")
				],
				historical: "dialogue",
				reveal: {
					match: "让批评和结果出现在同一张纸上，当年的蛇口真的这样做过。1984年4月首次信任投票的当晚，新闻发布会公布了投票结果，也公布了82张选票上的批评意见。",
					other: "历史上，蛇口试过把批评和结果并列公开：1984年4月首次信任投票的当晚，新闻发布会公布了投票结果，也公布了82张选票上的批评意见。",
					media: [st("shekou-newspaper.jpeg", "《蛇口通讯》报纸（六月版资料图）")],
					source: "voices"
				}
			}),
			ut("reflection", "把你的经历写进手记", "choice", "从初到海边，到理解一份记录、一个约定和一张选票，你想在手记最后留下什么？", { options: [
				Z("people", "记下遇见的人和他们的日常", "你的手记以具体的人收尾：城市的故事也存在于住处、工作和一封回信里。"),
				Z("rules", "记下办法怎样被提出和讨论", "你的手记留下探索过程：规则需要被理解、试行，也需要回应问题。"),
				Z("places", "记下山、海与街区的改变", "你的手记把场所连起来：路通向码头，街巷连着工棚，报纸留下了声音。")
			] })
		]
	}
];
//#endregion
//#region src/districtNavigation.js
function ft(e, t, n, r = .25) {
	return e.walkAreas.some((e) => t > e.min[0] + .15 && t < e.max[0] - .15 && n > e.min[2] + .15 && n < e.max[2] - .15) && !e.colliders.some((e) => t > e.min[0] - r && t < e.max[0] + r && n > e.min[2] - r && n < e.max[2] + r);
}
function pt(e, t, n) {
	let r = 1.1, i = Math.min(...e.walkAreas.map((e) => e.min[0])), a = Math.min(...e.walkAreas.map((e) => e.min[2])), o = Math.ceil((Math.max(...e.walkAreas.map((e) => e.max[0])) - i) / r) + 1, s = Math.ceil((Math.max(...e.walkAreas.map((e) => e.max[2])) - a) / r) + 1, c = (t, n) => ft(e, t, n, .56), l = (e, t) => {
		let n = Math.ceil(Math.hypot(t.x - e.x, t.z - e.z) / .08);
		for (let r = 0; r <= n; r++) if (!c(e.x + (t.x - e.x) * r / Math.max(1, n), e.z + (t.z - e.z) * r / Math.max(1, n))) return !1;
		return !0;
	};
	if (l(t, n)) return [{
		x: n.x,
		z: n.z
	}];
	let u = (e) => ({
		x: i + e % o * r,
		z: a + Math.floor(e / o) * r
	}), d = new Uint8Array(o * s);
	for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) d[e * o + t] = +!!c(i + t * r, a + e * r);
	let f = (e) => {
		let t = -1, n = Infinity;
		for (let r = 0; r < d.length; r++) {
			if (!d[r]) continue;
			let i = u(r), a = Math.hypot(i.x - e.x, i.z - e.z);
			a < n && l(e, i) && (t = r, n = a);
		}
		return t;
	}, p = f(t), m = f(n);
	if (p < 0 || m < 0) return [];
	let h = new Float64Array(o * s).fill(Infinity), g = new Int32Array(o * s).fill(-1), _ = new Uint8Array(o * s);
	h[p] = 0;
	let v = u(m), y = [p], b = (e) => {
		let t = u(e);
		return Math.hypot(t.x - v.x, t.z - v.z);
	};
	for (; y.length;) {
		let e = 0;
		for (let t = 1; t < y.length; t++) h[y[t]] + b(y[t]) < h[y[e]] + b(y[e]) && (e = t);
		let t = y.splice(e, 1)[0];
		if (_[t]) continue;
		if (t === m) break;
		_[t] = 1;
		let n = t % o, i = Math.floor(t / o);
		for (let [e, a] of [
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1],
			[1, 1],
			[1, -1],
			[-1, 1],
			[-1, -1]
		]) {
			let c = n + e, f = i + a;
			if (c < 0 || c >= o || f < 0 || f >= s) continue;
			let p = f * o + c;
			if (!d[p] || _[p] || e && a && (!d[i * o + c] || !d[f * o + n]) || !l(u(t), u(p))) continue;
			let m = h[t] + Math.hypot(e, a) * r;
			m < h[p] && (h[p] = m, g[p] = t, y.push(p));
		}
	}
	if (!Number.isFinite(h[m])) return [];
	let x = [];
	for (let e = m; e !== p; e = g[e]) {
		if (e < 0) return [];
		x.push(u(e));
	}
	x.push(u(p)), x.reverse(), x.push({
		x: n.x,
		z: n.z
	});
	let S = [], C = t, w = 0;
	for (; w < x.length;) {
		let e = w;
		for (let t = w; t < x.length; t++) l(C, x[t]) && (e = t);
		let t = x[e];
		S.push(t), C = t, w = e + 1;
	}
	return S;
}
//#endregion
//#region src/campaignScenery.js
function mt(e, r, { whitebox: i = !1 } = {}) {
	let a = new t();
	a.name = "CAMPAIGN_STORY_SETS", e.add(a);
	let o = new ee(), s = {};
	function c(e, t) {
		let n = new C({
			color: i ? "#d8dcde" : e,
			roughness: .87
		});
		if (t && !i) {
			if (!s[t]) {
				let e = o.load(V("/images/campaign/texture-" + t + ".png"));
				e.colorSpace = A, e.wrapS = e.wrapT = pe, e.anisotropy = 4, s[t] = e;
			}
			n.map = s[t], n.color.set("#ffffff"), n.bumpMap = s[t], n.bumpScale = .015;
		}
		return n;
	}
	let l = {
		wall: c("#dedbd1", "plaster"),
		wood: c("#82705c", "wood"),
		blue: c("#728a98", "canvas"),
		stone: c("#a6a398", "rock"),
		dark: c("#3c4c57"),
		paper: c("#eee4cf"),
		red: c("#aa725b"),
		green: c("#788774"),
		light: c("#b6b597"),
		yellow: c("#c5af77")
	}, u = new ve(1, 1, 1), d = new we(1, 1, 1, 10), f = new m(1, 1);
	function p(e, t, r, i, a, o, s, c = l.wood) {
		let d = new n(u, c);
		return d.scale.set(t, r, i), d.position.set(a, o, s), d.castShadow = d.receiveShadow = !0, e.add(d), d;
	}
	function h(e, t, r, i, a, o, s = l.dark) {
		let c = new n(d, s);
		return c.scale.set(t, r, t), c.position.set(i, a, o), c.castShadow = !0, e.add(c), c;
	}
	function g(e, n, r) {
		let i = new t();
		return i.name = e, i.position.set(n, 0, r), a.add(i), i;
	}
	function _(e, t, n, r = 2, i = 1) {
		p(e, r, .09, i, t, .91, n);
		for (let a of [-r * .42, r * .42]) for (let r of [-i * .36, i * .36]) p(e, .09, .87, .09, t + a, .43, n + r);
		p(e, r * .8, .07, .08, t, .32, n);
	}
	function v(e, t, n, r, i = .8) {
		p(e, i, .06, i, t, n, r);
		for (let a = 0; a < 3; a++) for (let o of [-1, 1]) p(e, i, .08, .045, t, n + .1 + a * .12, r + o * i * .48), p(e, .045, .08, i, t + o * i * .48, n + .1 + a * .12, r);
	}
	function y(e, t, r, i) {
		let a = new T(t, r, 20, 8);
		a.rotateX(-Math.PI / 2);
		let o = a.attributes.position;
		for (let e = 0; e < o.count; e++) o.setY(e, Math.sin(o.getX(e) * 11) * .018 + (o.getZ(e) / r) ** 2 * .35);
		a.computeVertexNormals();
		let s = l.blue.clone();
		s.side = 2;
		let c = new n(a, s);
		c.position.y = i, c.castShadow = !0, e.add(c);
		for (let n of [-t * .47, t * .47]) for (let t of [-r * .46, r * .46]) h(e, .045, i, n, i / 2, t, l.wood);
	}
	function b(e, t, r, a, o, s = 2) {
		if (i) return;
		let c = document.createElement("canvas");
		c.width = 768, c.height = 160;
		let l = c.getContext("2d");
		l.fillStyle = "#ded8c6", l.fillRect(0, 0, 768, 160), l.fillStyle = "#374d5d", l.font = "60px serif", l.textAlign = "center", l.textBaseline = "middle", l.fillText(t, 384, 80, 730);
		let u = new le(c);
		u.colorSpace = A;
		let d = new n(new T(s, s * 160 / 768), new C({
			map: u,
			roughness: 1
		}));
		return d.position.set(r, a, o), e.add(d), d;
	}
	function x(e, t, n, i, a, o) {
		r.colliders.push({
			name: e,
			min: [
				t - i / 2,
				-.1,
				n - a / 2
			],
			max: [
				t + i / 2,
				o,
				n + a / 2
			]
		});
	}
	let S = g("STORY_ARRIVAL_SHED", -23, 16);
	p(S, 5, .2, 3.6, 0, .05, 0, l.stone), p(S, 5, 3.2, .15, 0, 1.6, -1.65, l.wall), p(S, .15, 3.2, 3.4, 2.45, 1.6, 0, l.wall), p(S, 1.2, 3.2, .15, -1.9, 1.6, 1.65, l.wall), p(S, 5.4, .14, 4, 0, 3.25, 0, l.blue), y(S, 5.5, 4.8, 3.12), _(S, .5, .3, 2.1, 1);
	for (let e = 0; e < 4; e++) p(S, .7, .025, .55, .4, .98 + e * .025, .3, l.paper);
	v(S, -1.5, .16, -.8), v(S, -1.5, .16, .2), b(S, "报到处", .5, 2.55, 1.7, 2), x("reporting-shed", -23, 16, 5.5, 4.8, 3.5);
	for (let [e, t, n] of ze) {
		let r = g("STORY_TIMBER_BUNDLES", e, t);
		for (let e = 0; e < n; e++) {
			for (let t = 0; t < 4; t++) p(r, 1.8, .08, .15, 0, .1 + e * .14, t * .17);
			for (let t of [-.6, .6]) p(r, .025, .13, .75, t, .1 + e * .14, .25, l.dark);
		}
		x("timber-bundle", e, t, 1.8, .8, .7);
	}
	let { x: w, z: E } = Fe, D = g("STORY_HARBOR_COUNTING_CANOPY", w, E), O = c("#8e9791"), k = c("#a6aa9e");
	k.emissive.set("#c7bda4"), k.emissiveIntensity = .18, p(D, 4.2, .07, 4, 0, 3.8, 0, O);
	let j = new n(new T(4.2, 4), k);
	j.rotation.x = Math.PI / 2, j.position.y = 3.759, j.receiveShadow = !0, D.add(j);
	for (let e = 0; e < 16; e++) p(D, .045, .075, 4, -2 + e * .267, 3.86, 0, O);
	for (let e of [-1.84, 1.84]) p(D, 4.2, .14, .12, 0, 3.69, e, l.wood);
	for (let e of [-1.97, 1.97]) for (let t of [-1.84, 1.84]) h(D, .045, 3.8, e, 1.9, t, l.wood);
	h(D, .025, .35, -1.3, 3.5, .1, l.dark);
	let M = new n(new be(.24, .18, 12), l.dark);
	M.position.set(-1.3, 3.27, .1), D.add(M);
	let N = new n(new F(.09, 8, 6), new C({
		color: "#e8d6ac",
		emissive: "#e8b75b",
		emissiveIntensity: .6
	}));
	N.position.set(-1.3, 3.18, .1), D.add(N), p(D, .13, 2.2, 2.8, 1.9, 1.7, 0, l.wall);
	let P = b(D, "计工处 · 多装多运", 1.825, 2.6, 0, 2.4);
	P && (P.rotation.y = -Math.PI / 2);
	let I = new t();
	I.name = "STORY_COUNTING_DESK_FALLBACK", D.add(I), _(I, 0, 0, 2.8, 1.15), x("counting-desk-v4", w, E, 3, 1.35, 1.35), x("counting-canopy-sidewall", w + 1.9, E, .16, 2.8, 2.8);
	for (let e of [-1.97, 1.97]) for (let t of [-1.84, 1.84]) x("counting-canopy-post", w + e, E + t, .16, .16, 3.8);
	let L = g("STORY_WHEELBARROW", -19, 20.2);
	p(L, .8, .12, 1.3, 0, .65, 0);
	for (let e of [-.43, .43]) p(L, .08, .4, 1.3, e, .85, 0);
	for (let e of [-.3, .3]) p(L, .06, .06, 2.3, e, .67, .4);
	let R = h(L, .28, .12, 0, .3, -.65);
	R.rotation.z = Math.PI / 2, x("wheelbarrow", -19, 20.2, .95, 2.3, 1.1);
	let z = g("STORY_MARKET", 9, 28);
	for (let e = 0; e < 3; e++) {
		let r = new t();
		r.position.z = (e - 1) * 3.1, z.add(r), y(r, 2.7, 2.7, 2.7), _(r, 0, 0, 2.4, 1.1);
		for (let t = 0; t < 3; t++) {
			let i = (t - 1) * .76;
			v(r, i, .99, 0, .67);
			for (let a = 0; a < 8; a++) {
				let o = new n(f, [
					l.green,
					l.red,
					l.yellow
				][(e + t) % 3]);
				o.position.set(i + (a % 3 - 1) * .18, 1.2 + Math.floor(a / 6) * .14, (Math.floor(a / 3) % 2 - .5) * .25), o.scale.set(.12, .1 + (t === 0 ? .12 : 0), .12), o.castShadow = !0, r.add(o);
			}
		}
	}
	b(z, "街坊菜市", 0, 2.25, 4.5, 2.3), x("market-stalls", 9, 28, 2.9, 9, 3);
	let te = g("STORY_QUARRY_OBSERVATION", 38, -43);
	y(te, 5, 3.5, 3.2), _(te, 0, 0, 2.5, 1.1), p(te, 1.2, .025, .8, 0, .98, 0, l.paper);
	for (let e of [-2.4, 2.4]) h(te, .1, 1.2, e, .6, -2, l.wood);
	return p(te, 5, .1, .1, 0, 1.1, -2), b(te, "山前观察点", 0, 2.2, -.3, 2.8), e.userData.campaignSets = [
		"arrival",
		"quarry",
		"wages",
		"daily"
	], a;
}
//#endregion
//#region src/reusedAssets.js
async function ht(e, { whitebox: n = !1 } = {}) {
	let r = new oe(), i = /* @__PURE__ */ new Map(), a = [], o = je(n);
	await Promise.all([
		"gantry_crane",
		"cargo_ship",
		"fishing_boat",
		"hill_tree_lychee",
		"hill_tree_pine",
		"shrub_bush",
		"coastal_fern",
		"coastal_shade_tree",
		"warehouse",
		"crate_stack",
		"bollard_rope",
		"dl_mountain",
		"dl_palm",
		"dl_bulldozer"
	].filter((e) => !["hill_tree_lychee", "coastal_shade_tree"].includes(e)).map(async (e) => {
		try {
			let t = (await r.loadAsync(V("/models/reused/" + e + ".glb"))).scene, a = /* @__PURE__ */ new Map();
			t.traverse((e) => {
				if (!e.isMesh) return;
				e.castShadow = e.receiveShadow = !0;
				let t = (e) => (a.has(e) || a.set(e, et(e, n)), a.get(e));
				e.material = Array.isArray(e.material) ? e.material.map(t) : t(e.material);
			}), i.set(e, t);
		} catch (t) {
			console.warn("[reused-asset] unavailable", e, t.message);
		}
	}));
	for (let e of ["hill_tree_lychee", "coastal_shade_tree"]) i.set(e, new t());
	function s(n, r, s, c, l = 0, u = 0) {
		if (n === "hill_tree_lychee" || n === "coastal_shade_tree") {
			let t = o(c, r + s);
			return t.name = "REUSED_" + n, t.position.set(r, u, s), t.rotation.y = l, e.add(t), a.push({
				name: n,
				position: [
					r,
					u,
					s
				],
				fit: c,
				rotation: l
			}), t;
		}
		let d = i.get(n);
		if (!d) return null;
		let f = d.clone(!0), p = new t();
		p.add(f), p.rotation.y = l, p.updateMatrixWorld(!0);
		let m = new H().setFromObject(p), h = m.getSize(new W()), g = m.getCenter(new W()), _ = c / Math.max(h.x, h.y, h.z, .001);
		p.position.set(-g.x, -m.min.y, -g.z);
		let v = new t();
		v.scale.setScalar(_), v.add(p);
		let y = new t();
		return y.name = "REUSED_" + n, y.position.set(r, u, s), y.add(v), e.add(y), a.push({
			name: n,
			position: [
				r,
				u,
				s
			],
			fit: c,
			rotation: l
		}), y;
	}
	let c = (t) => {
		e.children.filter((e) => e.name.startsWith(t)).forEach((e) => e.removeFromParent());
	};
	i.has("gantry_crane") && (c("Fallback_Crane"), K.forEach(([e, t], n) => s("gantry_crane", e, t, 14 - n, Math.PI / 2))), i.has("cargo_ship") && i.has("fishing_boat") && (c("Fallback_Boat"), s("cargo_ship", -41, -17, 23, Math.PI / 2, -2.2), s("fishing_boat", -40, 12, 14, Math.PI / 2, -1.1), s("cargo_ship", -51, 31, 19, Math.PI / 2, -1.7)), i.has("warehouse") && (c("Workshop_码头仓库"), s("warehouse", -19, -16, 8, Math.PI / 2));
	for (let [t, n] of Ie) {
		if (Le.some((e) => e[0] === t && e[1] === n)) continue;
		let r = Math.abs(t) > 25 ? "coastal_shade_tree" : "hill_tree_lychee";
		i.has(r) && (e.getObjectByName("Fallback_Tree_" + t + "_" + n)?.removeFromParent(), s(r, t, n, Math.abs(t) > 25 ? 6.2 : 6.5, Math.sin(t + n) * 2));
	}
	for (let e = 0; e < 210; e++) {
		let t = -67 + e % 21 * 6.6 + Math.sin(e * 4.1) * 1.7, n = -106 + Math.floor(e / 21) * 6.2;
		Ze(t, n) || s(e % 7 ? "hill_tree_lychee" : "hill_tree_pine", t, n, 6.2 + e % 5 * .5, e * 1.7, $e(t, n));
	}
	for (let e = 0; e < 84; e++) {
		let t = -66 + e % 14 * 9.7 + Math.sin(e * 2.7) * 2, n = -96 + Math.floor(e / 14) * 8.1;
		Ze(t, n) || s(e % 3 ? "shrub_bush" : "coastal_fern", t, n, 2.3 + e % 4 * .3, e * 1.1, $e(t, n));
	}
	for (let [t, n] of Le) i.has("dl_palm") && (e.getObjectByName("Fallback_Tree_" + t + "_" + n)?.removeFromParent(), s("dl_palm", t, n, 7.3, (t + n) * .4));
	for (let [e, t] of [
		[-32, -42],
		[-31, 41],
		[32, -35],
		[32, -19],
		[32, 8],
		[31, 39],
		[-12, -44],
		[36, -53],
		[40, -61],
		[-31, -53],
		[-39, -69],
		[-46, -82]
	]) s("shrub_bush", e, t, 1.7, (e + t) * .1, t < -43 ? $e(e, t) : 0), s("coastal_fern", e + 1.2, t + .7, 1.1, .4, t < -43 ? $e(e + 1.2, t + .7) : 0);
	s("dl_mountain", -58, -87, 42, .45, -1), s("dl_bulldozer", 22, -54, 3.5, Math.PI / 2, 4.2), s("dl_bulldozer", -2, -67, 3.2, 1.2, 11.5);
	for (let e = -35; e < 40; e += 12) s("bollard_rope", -32.5, e, 1.1, 0);
	return e.userData.reusedAssets = a, a;
}
//#endregion
//#region src/compactDistrict.js
var gt = {
	walkSpeed: 3.8,
	runSpeed: 6,
	radius: .25,
	routeWidth: 3,
	bounds: {
		minX: -34,
		maxX: 34,
		minZ: -45,
		maxZ: 43
	},
	spawn: [
		0,
		0,
		17
	]
}, _t = [
	{
		id: "quay",
		name: "顺岸码头",
		point: [
			-29,
			0,
			13
		]
	},
	{
		id: "mill",
		name: "大成面粉厂",
		point: [
			-15.2,
			0,
			-27
		]
	},
	{
		id: "housing",
		name: "职工生活区",
		point: [
			22,
			0,
			-22
		]
	},
	{
		id: "quarry",
		name: "微波山采石场",
		point: [
			32,
			0,
			-42
		]
	},
	{
		id: "commerce",
		name: "招商大厦",
		point: [
			-13,
			0,
			28
		]
	}
];
function vt(e, r, { whitebox: i = !1 } = {}) {
	let o = new t();
	o.name = "COMPACT_PORT_DISTRICT_20261028";
	let s = [], c = [], l = [{
		min: [
			-34,
			-.2,
			-45
		],
		max: [
			34,
			0,
			43
		]
	}], u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = 1983, h = () => (p = p * 1664525 + 1013904223 >>> 0, p / 4294967296);
	function g(e, t) {
		let n = document.createElement("canvas");
		n.width = n.height = 256;
		let r = n.getContext("2d");
		r.fillStyle = e, r.fillRect(0, 0, 256, 256);
		for (let e = 0; e < 3500; e++) r.fillStyle = h() > .5 ? "rgba(255,250,235,.10)" : "rgba(26,42,52,.08)", r.fillRect(h() * 256, h() * 256, h() * 3 + 1, h() * 2 + 1);
		if (t === "plaster") for (let e = 0; e < 18; e++) {
			let e = h() * 256;
			r.fillStyle = "#52626d0b", r.fillRect(e, 0, 1 + h() * 5, 80 + h() * 176);
		}
		if (t === "paving") {
			r.strokeStyle = "#5a687443", r.lineWidth = 2;
			for (let e = 0; e < 256; e += 64) {
				r.beginPath(), r.moveTo(0, e), r.lineTo(256, e), r.stroke();
				for (let t = e % 128 ? 32 : 0; t < 256; t += 64) r.beginPath(), r.moveTo(t, e), r.lineTo(t, e + 64), r.stroke();
			}
		}
		if (t === "wood") {
			for (let e = 0; e < 256; e += 7) r.strokeStyle = "#503b2f55", r.beginPath(), r.moveTo(0, e), r.bezierCurveTo(70, e - 4, 160, e + 4, 256, e), r.stroke();
			r.fillStyle = "#26394766", r.fillRect(0, 0, 256, 3), r.fillRect(0, 125, 256, 3);
		}
		if (t === "roof") {
			r.strokeStyle = "#26394777", r.lineWidth = 2;
			for (let e = 0; e < 256; e += 13) r.beginPath(), r.moveTo(e, 0), r.lineTo(e, 256), r.stroke();
		}
		let i = new le(n);
		return i.colorSpace = A, i.wrapS = i.wrapT = pe, i.anisotropy = 4, f.add(i), i;
	}
	let _ = i ? {} : {
		plaster: g("#d8d6cc", "plaster"),
		paving: g("#c7bfaa", "paving"),
		asphalt: g("#747b75", "asphalt"),
		wood: g("#a18c70", "wood"),
		roof: g("#65747a", "roof"),
		rust: g("#806256", "metal")
	};
	if (!i) {
		let e = new ee().load(V("/images/campaign/texture-plaster.png"));
		e.colorSpace = A, e.wrapS = e.wrapT = pe, e.anisotropy = 8, f.add(e), _.plaster = e;
	}
	let v = {
		plaster: "#d6d6ce",
		cream: "#ede6d5",
		blue: "#71899a",
		dark: "#3e5361",
		roof: "#5a6c75",
		wood: "#b09b7c",
		rust: "#a76b50",
		glass: "#344e60",
		stone: "#aeb7b8",
		paving: "#c5c5bb",
		asphalt: "#747b75",
		soil: "#9b947b",
		leaf: "#556b5e",
		leaf2: "#7c8870",
		red: "#a66d56",
		water: "#56788c",
		yellow: "#c7a874",
		white: "#e9e5d9"
	}, y = {};
	for (let [e, t] of Object.entries(v)) {
		let n = new C({
			color: i ? "#d4d7d8" : t,
			roughness: e === "glass" ? .3 : .83,
			metalness: ["rust", "dark"].includes(e) ? .25 : 0
		});
		if (!i) {
			let t = _[e];
			t && (n.color.set("#ffffff"), n.map = t, n.bumpMap = t, n.bumpScale = e === "wood" ? .018 : .025);
		}
		u.add(n), y[e] = n;
	}
	let x = new ve(1, 1, 1);
	d.add(x);
	let S = new we(1, 1, 1, 12);
	d.add(S);
	function w(e, t, r, a, o, s, c, l = "plaster") {
		let u = x;
		if (!i && y[l].map) {
			u = new ve(t, r, a);
			let e = u.attributes.uv, n = [
				[a, r],
				[a, r],
				[t, a],
				[t, a],
				[t, r],
				[t, r]
			];
			for (let t = 0; t < e.count; t++) {
				let [r, i] = n[Math.floor(t / 4)];
				e.setXY(t, e.getX(t) * r / 3, e.getY(t) * i / 3);
			}
			d.add(u);
		}
		let f = new n(u, y[l]);
		return f.position.set(o, s, c), u === x && f.scale.set(t, r, a), f.castShadow = f.receiveShadow = !0, e.add(f), f;
	}
	function E(e, t, r, i, a, o, s = "dark") {
		let c = new n(S, y[s]);
		return c.position.set(i, a, o), c.scale.set(t, r, t), c.castShadow = c.receiveShadow = !0, e.add(c), c;
	}
	function D(e, t, n, r, i = "dark") {
		let a = new W(...t), o = new W(...n), s = o.clone().sub(a), c = E(e, r, s.length(), 0, 0, 0, i);
		return c.position.copy(a.add(o).multiplyScalar(.5)), c.quaternion.setFromUnitVectors(new W(0, 1, 0), s.normalize()), c;
	}
	function O(e = 0, n = 0) {
		let r = new t();
		return r.position.set(e, 0, n), o.add(r), r;
	}
	function k(e, t, n, r, i = 10, a = "prop") {
		s.push({
			name: a,
			min: [
				e - n / 2,
				-.1,
				t - r / 2
			],
			max: [
				e + n / 2,
				i,
				t + r / 2
			]
		});
	}
	function j(e, t, r, a, o, s, c) {
		if (i) return;
		let l = document.createElement("canvas");
		l.width = 1024, l.height = 128;
		let p = l.getContext("2d");
		p.fillStyle = "#d7c393", p.fillRect(0, 0, 1024, 128), p.fillStyle = "#304656", p.font = "bold 66px \"Songti SC\",serif", p.textAlign = "center", p.textBaseline = "middle", p.fillText(t, 512, 64, 980);
		let m = new le(l);
		m.colorSpace = A, f.add(m);
		let h = new C({
			map: m,
			roughness: .95
		});
		u.add(h);
		let g = new T(r, a);
		d.add(g);
		let _ = new n(g, h);
		_.position.set(o, s, c), e.add(_);
	}
	w(o, 68, .28, 88, 0, -.16, -1, "paving"), w(o, 11, .025, 86, 0, -.006, -1, "asphalt"), w(o, 62, .025, 8, -1, -.003, 10, "asphalt"), w(o, 12, .025, 87, -28, -.002, -1, "paving");
	for (let e of [-10, 10]) w(o, 7.4, .026, 25, e, -.001, 4, "paving");
	for (let e of [-6, 6]) for (let t = -43; t < 42; t += 2.4) w(o, .13, .04, 2.2, e, .025, t, "cream");
	for (let e = -42; e < 42; e += 3.8) w(o, .11, .015, 1.65, 0, .025, e, "yellow");
	for (let e = -40; e < 42; e += 4) w(o, .2, .1, 3, -33, .02, e, "cream");
	w(o, 41, .28, 4.8, -54.5, -.16, -45, "paving");
	for (let e = -73; e < -34; e += 4) {
		E(o, .16, .55, e, .28, -42.9, "dark"), w(o, .5, .13, .24, e, .57, -42.9, "dark");
		let t = new U(.43, .13, 6, 14);
		d.add(t);
		let r = new n(t, y.dark);
		r.position.set(e, -.12, -42.48), o.add(r);
	}
	e.updateMatrixWorld(!0);
	for (let t of [
		{
			name: "Building_Office",
			x: -17,
			z: 0
		},
		{
			name: "Building_Hall",
			x: 17,
			z: 0
		},
		{
			name: "Building_Press_24m",
			x: 0,
			z: -29
		}
	]) {
		let n = e.getObjectByName(t.name);
		if (!n) throw Error("Missing civic building " + t.name);
		let r = new H().setFromObject(n), a = r.getCenter(new W());
		o.attach(n), n.position.add(new W(t.x - a.x, -r.min.y, t.z - a.z)), n.updateMatrixWorld(!0);
		let s = new H().setFromObject(n), l = t.name === "Building_Office" ? 1 : -1;
		c.push({
			name: t.name,
			min: s.min.toArray(),
			max: s.max.toArray(),
			door: [
				(l < 0 ? s.min.x : s.max.x) + l * 1.1,
				0,
				t.z
			]
		}), k(t.x, t.z, s.max.x - s.min.x, s.max.z - s.min.z, s.max.y, t.name), i && n.traverse((e) => {
			e.isMesh && (e.material = y.plaster);
		}), w(o, s.max.x - s.min.x + .25, .22, s.max.z - s.min.z + .25, t.x, .1, t.z, "stone");
		let u = t.x > 0 ? -1 : 1, d = (u < 0 ? s.min.x : s.max.x) + u * .7;
		if (t.name !== "Building_Hall") for (let e of [-1.8, 1.8]) {
			let n = E(o, .12, .4, d, 2.5, t.z + e, "yellow");
			n.castShadow = !1;
		}
	}
	let M = O(-23, -30);
	w(M, 12, 9, 12, 0, 4.5, 0, "plaster");
	let N = new L(), P = [], I = [], R = [];
	for (let e of [-1, 1]) {
		let t = e < 0 ? -6.4 : 0, n = e < 0 ? 0 : 6.4, r = e < 0 ? 9.1 : 10.7, i = e < 0 ? 10.7 : 9.1, a = P.length / 3;
		P.push(t, r, -6.4, n, i, -6.4, n, i, 6.4, t, r, 6.4), I.push(0, 0, 2.2, 0, 2.2, 4.2, 0, 4.2), R.push(a, a + 2, a + 1, a, a + 3, a + 2);
	}
	N.setAttribute("position", new a(P, 3)), N.setAttribute("uv", new a(I, 2)), N.setIndex(R), N.computeVertexNormals(), d.add(N);
	let z = new n(N, y.roof);
	z.name = "Mill_Pitched_Corrugated_Roof", z.castShadow = z.receiveShadow = !0, M.add(z);
	for (let e of [-6, 6]) {
		let t = new L();
		t.setAttribute("position", new a([
			-6,
			9,
			e,
			6,
			9,
			e,
			0,
			10.6,
			e
		], 3)), t.setAttribute("uv", new a([
			0,
			0,
			4,
			0,
			2,
			.5
		], 2)), t.setIndex(e < 0 ? [
			0,
			2,
			1
		] : [
			0,
			1,
			2
		]), t.computeVertexNormals(), d.add(t), M.add(new n(t, y.plaster));
	}
	for (let e = 0; e < 3; e++) for (let t = -4; t <= 4; t += 2) w(M, 1.15, 1.35, .09, t, 1.9 + e * 2.55, 6.06, "glass"), w(M, 1.4, .13, .28, t, 1.2 + e * 2.55, 6.15, "cream");
	for (let e of [
		-4,
		0,
		4
	]) E(M, 1.7, 15, e, 7.6, -8, "cream"), E(M, 1.8, .3, e, 15.2, -8, "dark"), D(M, [
		e,
		15.4,
		-8
	], [
		e,
		17,
		-8
	], .18, "rust");
	D(M, [
		-5,
		14,
		-8
	], [
		5,
		14,
		-8
	], .12, "dark"), j(M, "大成面粉厂", 6, .7, 0, 7.3, 6.1), k(-23, -32, 13, 19, 18, "flour-mill");
	function te(e, t) {
		let n = O(e, t);
		w(n, 12, 8, 8, 0, 4, 0, "cream"), w(n, 12.6, .3, 8.5, 0, 8.2, 0, "red");
		for (let e = 0; e < 3; e++) {
			w(n, 12.5, .16, 1.5, 0, 1.1 + e * 2.55, 4.4, "stone");
			for (let t = -5; t <= 5; t += 2) {
				w(n, .85, 1.5, .07, t, 2 + e * 2.55, 4.06, "blue");
				for (let r of [-.6, .6]) w(n, .045, .8, .045, t + r, 1.6 + e * 2.55, 5, "dark");
			}
			w(n, 12.4, .05, .05, 0, 2 + e * 2.55, 5, "dark");
		}
		D(n, [
			-5,
			6.5,
			5
		], [
			5,
			6.5,
			5
		], .015, "dark");
		for (let e = 0; e < 6; e++) w(n, .65, .8, .02, -4 + e * 1.5, 6, 5, [
			"white",
			"blue",
			"cream"
		][e % 3]);
		return k(e, t, 12.5, 9, 9, "workers-housing"), n;
	}
	te(22, -28).name = "Compact_Housing_0", te(22, -41).name = "Compact_Housing_1", j(o, "职工生活区", 5, .6, 22, 4.2, -23.9);
	let B = O(-21, 28);
	w(B, 10, 21, 11, 0, 10.5, 0, "plaster"), w(B, 10.6, .35, 11.6, 0, 21.2, 0, "cream");
	for (let e = 0; e < 7; e++) for (let t of [
		-2.8,
		0,
		2.8
	]) {
		let n = 1.6 + e * 2.75;
		w(B, 1.65, 1.9, .08, t, n, 5.56, "glass");
		for (let e of [
			-.9,
			0,
			.9
		]) w(B, .1, 2.1, .22, t + e, n, 5.65, "cream");
		for (let e of [-1, 1]) w(B, 1.9, .1, .22, t, n + e, 5.65, "cream");
		w(B, 1.9, .13, .32, t, n - 1.09, 5.67, "stone");
	}
	for (let e = 0; e < 7; e++) {
		let t = 1.6 + e * 2.75;
		for (let e of [
			-2.8,
			0,
			2.8
		]) w(B, 1.65, 1.9, .09, e, t, -5.56, "glass"), w(B, 1.9, .13, .3, e, t - 1, -5.65, "cream");
		for (let e of [-1, 1]) for (let n of [
			-3.4,
			0,
			3.4
		]) {
			w(B, .09, 1.9, 1.65, e * 5.05, t, n, "glass");
			for (let r of [
				-.9,
				0,
				.9
			]) w(B, .16, 2, .08, e * 5.12, t, n + r, "cream");
			for (let r of [-1, 1]) w(B, .16, .1, 1.9, e * 5.12, t + r, n, "cream");
			w(B, .33, .13, 1.98, e * 5.17, t - 1.08, n, "stone");
		}
		w(B, 10.2, .09, 11.2, 0, t + 1.23, 0, "cream");
	}
	j(B, "招商大厦", 7, 1, 0, 19.6, 5.6), k(-21, 28, 10.5, 11.5, 22, "commerce");
	function ne(e, t, n) {
		let r = O(e, t);
		r.name = "Workshop_" + n, w(r, 8, 4.2, 6, 0, 2.1, 0, "plaster"), w(r, 8.5, .25, 6.6, 0, 4.35, 0, "roof"), w(r, 3, 2.8, .1, 0, 1.4, 3.06, "blue"), w(r, 4.6, .1, 1.7, 0, 3.1, 3.7, "blue");
		for (let e of [-3, 3]) w(r, 1.1, 1.4, .1, e, 2.1, 3.07, "glass");
		j(r, n, 4.5, .55, 0, 3.65, 3.12), k(e, t, 8.4, 6.4, 5, "workshop");
	}
	ne(18, 22, "供销服务站"), ne(18, 34, "工人食堂"), ne(-19, -16, "码头仓库");
	let re = new T(190, 200, 90, 90);
	d.add(re);
	let ae = new n(re, y.water);
	ae.rotation.x = -Math.PI / 2, ae.position.set(-129, -.42, -2), ae.name = "Sea_Static_Compact", ae.castShadow = !1, o.add(ae);
	for (let e = -39; e < 41; e += 5) {
		E(o, .17, .6, -32.4, .3, e, "rust");
		for (let t of [-.25, .25]) w(o, .55, .12, .1, -32.4, .62, e + t, "dark");
	}
	for (let e = -40; e < 42; e += 3) {
		let t = new U(.42, .12, 6, 12);
		d.add(t);
		let r = new n(t, y.dark);
		r.rotation.y = Math.PI / 2, r.position.set(-34.05, -.12, e), o.add(r);
	}
	function oe(e, t) {
		let n = O(e, t);
		n.name = "Fallback_Crane_" + e + "_" + t;
		for (let e of [-1, 1]) for (let t of [-1, 1]) D(n, [
			e,
			0,
			t
		], [
			e * .6,
			5,
			t * .6
		], .1, "rust");
		w(n, 2.1, 1.6, 2, 0, 5.4, 0, "rust"), D(n, [
			0,
			5.9,
			0
		], [
			-6,
			12,
			0
		], .16, "rust"), D(n, [
			1,
			6,
			0
		], [
			-6,
			12,
			0
		], .08, "dark"), D(n, [
			-6,
			12,
			0
		], [
			-6,
			1.6,
			0
		], .025, "dark"), w(n, .7, .4, .7, -6, 1.4, 0, "dark"), k(e, t, 2.5, 2.5, 12, "crane");
	}
	for (let [e, t] of K) oe(e, t);
	function se(e, t, r = 1) {
		let i = O(e, t);
		i.name = "Fallback_Boat_" + e + "_" + t, i.scale.setScalar(r);
		let a = new ie();
		a.moveTo(-1.5, -4), a.lineTo(1.5, -4), a.lineTo(1.5, 2), a.quadraticCurveTo(1, 4.8, 0, 5.3), a.quadraticCurveTo(-1, 4.8, -1.5, 2), a.closePath();
		let o = new b(a, {
			depth: 1,
			bevelEnabled: !0,
			bevelSegments: 1,
			bevelThickness: .15,
			bevelSize: .12
		});
		d.add(o);
		let s = new n(o, y.dark);
		return s.rotation.x = -Math.PI / 2, s.position.y = -.4, i.add(s), w(i, 2.7, .1, 7.2, 0, .65, .1, "wood"), w(i, 2.5, 1.8, 2.2, 0, 1.65, -2, "cream"), w(i, 2.8, .2, 2.5, 0, 2.65, -2, "blue"), w(i, 1.8, .8, .08, 0, 1.9, -.85, "glass"), D(i, [
			0,
			.6,
			1
		], [
			0,
			5.2,
			1
		], .06, "rust"), D(i, [
			-1,
			3.5,
			1
		], [
			1,
			3.5,
			1
		], .04, "dark"), i;
	}
	se(-39, 10, 1.45), se(-43, -18, 1.3), se(-51, 29, 1.6);
	function ce(e, t, n = 1) {
		let r = O(e, t);
		w(r, n, n * .8, n, 0, n * .4, 0, "wood");
		for (let e of [.15, .65]) w(r, n + .06, .07, n + .06, 0, e * n, 0, "dark");
		for (let e of [-.4, .4]) w(r, .06, n * .8, n + .04, e * n, n * .4, 0, "cream");
		k(e, t, n + .15, n + .15, n, "cargo");
	}
	for (let [e, t] of Re) for (let n = 0; n < 6; n++) ce(e + n % 3 * .85, t + Math.floor(n / 3) * .95, .75 + n % 2 * .15);
	function ue(e, t, n = 0) {
		let r = O(e, t);
		r.rotation.y = n, w(r, 1.9, .4, 4.6, 0, .7, 0, "dark"), w(r, 1.9, 1.55, 1.5, 0, 1.5, 1.4, "yellow"), w(r, 1.55, .65, .08, 0, 1.9, 2.17, "glass"), w(r, 1.9, .8, 2.9, 0, 1.25, -.6, "wood");
		for (let e of [-1, 1]) for (let t of [-1.4, 1.4]) {
			let n = E(r, .4, .18, e, .5, t, "dark");
			n.rotation.z = Math.PI / 2;
		}
		k(e, t, 2.8, 5.6, 3, "parked-truck");
	}
	ue(-29, -30), ue(29, 30, Math.PI), ue(29, -16, Math.PI);
	function de(e, t) {
		let r = O(e, t);
		for (let e of [-.65, .65]) {
			let t = new U(.34, .035, 6, 16);
			d.add(t);
			let i = new n(t, y.dark);
			i.rotation.y = Math.PI / 2, i.position.set(0, .37, e), r.add(i);
		}
		for (let [e, t] of [
			[[
				0,
				.37,
				-.65
			], [
				0,
				.9,
				0
			]],
			[[
				0,
				.9,
				0
			], [
				0,
				.37,
				.65
			]],
			[[
				0,
				.37,
				.65
			], [
				0,
				.37,
				-.65
			]],
			[[
				0,
				.37,
				-.65
			], [
				0,
				.95,
				-.25
			]],
			[[
				0,
				.95,
				-.25
			], [
				0,
				.37,
				.65
			]]
		]) D(r, e, t, .025, "blue");
		w(r, .2, .06, .25, 0, 1, -.25, "dark"), D(r, [
			0,
			.9,
			.6
		], [
			0,
			1.2,
			.65
		], .025, "dark"), D(r, [
			-.23,
			1.2,
			.65
		], [
			.23,
			1.2,
			.65
		], .025, "dark");
	}
	for (let [e, t] of [
		[-9, 6],
		[-10, 8],
		[27, 6],
		[28, 7],
		[17, -21],
		[18, -21]
	]) de(e, t);
	function fe(e, t, r = 5.5, i = !1) {
		let a = O(e, t);
		if (a.name = "Fallback_Tree_" + e + "_" + t, E(a, .12, r * .72, 0, r * .36, 0, "wood"), i) for (let e = 0; e < 7; e++) {
			let t = e * Math.PI * 2 / 7, i = new F(1, 6, 4);
			d.add(i);
			let o = new n(i, y.leaf);
			o.position.set(Math.cos(t) * 1.2, r - .4, Math.sin(t) * 1.2), o.scale.set(2, .12, .45), o.rotation.y = -t, o.rotation.z = .2, a.add(o);
		}
		else for (let e = 0; e < 7; e++) {
			let t = e * 2.4, i = new m(1, 1);
			d.add(i);
			let o = new n(i, e % 2 ? y.leaf : y.leaf2);
			o.position.set(Math.cos(t) * .95, r - .9 + e % 3 * .45, Math.sin(t) * .95), o.scale.set(1.65, 1, 1.4), o.castShadow = !0, a.add(o);
		}
		k(e, t, .55, .55, r, "tree");
	}
	for (let [e, t] of Ie) fe(e, t, 5 + h() * 1.5, Le.some((n) => n[0] === e && n[1] === t));
	for (let [e, t] of [[-7, 7], [8, 9]]) {
		w(o, 2.5, .35, 2.5, e, .15, t, "cream");
		for (let n of [-1, 1]) w(o, .35, .45, 3, e + n, .35, t, "stone");
	}
	for (let e of [
		-18,
		15,
		35
	]) E(o, .07, 6, -7, 3, e, "dark"), D(o, [
		-7,
		6,
		e
	], [
		-5.6,
		6,
		e
	], .05, "dark"), w(o, .55, .18, .4, -5.5, 5.9, e, "cream");
	for (let [e, t] of [
		[-10, 11],
		[10, 15],
		[-25.4, 5.4]
	]) {
		w(o, 2, .15, .5, e, .65, t, "wood");
		for (let n of [-.7, .7]) w(o, .12, .65, .4, e + n, .32, t, "dark");
		w(o, 2, .55, .1, e, 1.05, t - .2, "wood"), k(e, t, 2.2, .8, 1.2, "bench");
	}
	o.add(Y({ whitebox: i })), j(o, "微波山 · 开山建设", 7, .7, 24, 3, -48), j(o, "顺岸码头", 4, .7, -29, 2.3, 1);
	let me = O(8, 16);
	me.name = "Civic_Pedestrian_Wayfinding";
	for (let e of [-.95, .95]) w(me, .1, 2.3, .1, e, 1.15, 0, "dark");
	return j(me, "职工礼堂  ↗", 2.4, .42, 0, 2.05, .07), j(me, "蛇口通讯  ↑", 2.4, .42, 0, 1.56, .07), k(8, 16, 2.6, .35, 2.3, "pedestrian-wayfinding"), o.userData.metrics = gt, {
		model: o,
		metadata: {
			...r,
			version: "compact-port-20261028-v1",
			source: "engine-source/src/compactDistrict.js",
			spawn: gt.spawn,
			buildings: c,
			colliders: s,
			walkAreas: l,
			places: _t,
			actors: [
				{ position: [
					4.9,
					.05,
					14.2
				] },
				{ position: [
					-4.9,
					.05,
					5
				] },
				{ position: [
					4.9,
					.05,
					-8
				] },
				{ position: [
					-12,
					.05,
					-15
				] },
				{ position: [
					-28,
					.05,
					13
				] },
				{ position: [
					24,
					.05,
					14
				] },
				{ position: [
					22,
					.05,
					-19
				] }
			]
		}
	};
}
//#endregion
//#region src/editedStreet.js
function yt(e, t) {
	let n = !1, r = null, i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
	function s() {
		i.forEach((e) => e.dispose()), a.forEach((e) => e.dispose()), o.forEach((e) => {
			e.dispose(), e.source?.data?.close?.();
		}), r?.removeFromParent();
	}
	return (async () => {
		let t = await fetch(V("/models/edited-street.json"), { cache: "no-cache" });
		if (!t.ok) throw Error("Edited street manifest unavailable");
		let c = await t.json();
		if (n) return;
		let l = new URLSearchParams(location.search).get("layout") === "legacy" ? c.file : "civic-buildings.glb";
		if (r = (await new oe().loadAsync(V("/models/") + l + "?v=" + c.version)).scene, r.traverse((e) => {
			if (e.isMesh) {
				i.add(e.geometry);
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
					a.add(t);
					for (let e of Object.values(t)) e?.isTexture && o.add(e);
				}
			}
		}), n) {
			s();
			return;
		}
		if (new URLSearchParams(location.search).get("layout") !== "legacy") {
			let e = vt(r, c, { whitebox: new URLSearchParams(location.search).get("stage") === "whitebox" });
			if (r = e.model, c = e.metadata, mt(r, c, { whitebox: new URLSearchParams(location.search).get("stage") === "whitebox" }), await ht(r, { whitebox: new URLSearchParams(location.search).get("stage") === "whitebox" }), n) {
				r.traverse((e) => {
					if (e.isMesh) {
						i.add(e.geometry);
						for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
							a.add(t);
							for (let e of Object.values(t)) e?.isTexture && o.add(e);
						}
					}
				}), s();
				return;
			}
			r.traverse((e) => {
				if (e.isMesh) {
					i.add(e.geometry);
					for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
						a.add(t);
						for (let e of Object.values(t)) e?.isTexture && o.add(e);
					}
				}
			});
		}
		await e(r, c), console.info("[edited-street] loaded", JSON.stringify({
			version: c.version,
			sourceSaved: c.sourceSaved,
			buildings: c.buildings.map((e) => e.name)
		}));
	})().catch((e) => {
		n || (s(), console.error("[edited-street] current district unavailable", e), t?.(e));
	}), () => {
		n = !0, s();
	};
}
//#endregion
//#region src/walkingNpc.js
function bt(e, n, { maxAnisotropy: r = 1, file: i = "npc-walking-men1.glb", x: a = 4.9, minZ: o = -4, maxZ: s = 10, speed: c = 1.05, phaseOffset: l = 0 } = {}) {
	n.forEach((e) => {
		e.visible = !1;
	});
	let u = !1, d = null, p = null, m = !1, h = 0, g = null, _ = 1, y = [], b = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), w = () => {
		C.forEach((e) => e.dispose()), b.forEach((e) => e.dispose()), x.forEach((e) => e.dispose()), S.forEach((e) => {
			e.dispose(), e.source?.data?.close?.();
		});
	};
	return new oe().load(V("/models/" + i) + "?v=20261028-no-case-2", (i) => {
		let c = i.scene;
		if (c.traverse((e) => {
			if (e.isMesh) {
				b.add(e.geometry), e.isSkinnedMesh && C.add(e.skeleton), e.castShadow = e.receiveShadow = !0;
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
					x.add(t);
					for (let e of Object.values(t)) e?.isTexture && (S.add(e), e.anisotropy = Math.min(16, r), e.needsUpdate = !0);
				}
			}
		}), u) {
			w();
			return;
		}
		let l = i.animations.find((e) => /walk/i.test(e.name)) || i.animations[0];
		if (!l || C.size === 0) {
			w(), console.warn("[walking-npc] missing skin or animation; retaining passerby");
			return;
		}
		p = new me(c), p.clipAction(l).setLoop(f, Infinity).play(), p.update(0), c.updateMatrixWorld(!0), c.traverse((e) => {
			e.isSkinnedMesh && e.computeBoundingBox();
		});
		let h = new H().setFromObject(c), v = h.getCenter(new W());
		for (let e = 0; e <= 48; e++) p.setTime(l.duration * e / 48), c.updateMatrixWorld(!0), c.traverse((e) => {
			e.isSkinnedMesh && e.computeBoundingBox();
		}), y.push(-new H().setFromObject(c).min.y);
		p.setTime(0), g = c, _ = l.duration, c.position.set(-v.x, y[0], -v.z);
		let T = new t();
		T.add(c), T.scale.setScalar(1.72 / Math.max(h.max.y - h.min.y, .001)), T.rotation.y = Math.PI, d = new t(), d.name = "NPC_Walking_Men1", d.add(T), e.add(d), e.scale.setScalar(1), e.position.set(a, .18, s), e.rotation.y = 0, n.forEach((e) => {
			e.visible = !1;
		}), m = !0, e.userData.walkingNpc = {
			clip: l.name,
			duration: l.duration,
			height: 1.72,
			route: [s, o],
			x: a
		}, console.info("[walking-npc] loaded", JSON.stringify(e.userData.walkingNpc));
	}, void 0, (e) => {
		u || console.warn("[walking-npc] load failed; retaining passerby", e);
	}), {
		get ready() {
			return m;
		},
		update(t, n) {
			if (!m || !n) return;
			h += t;
			let r = s - o, i = (h * c + l) % (r * 2), u = i < r;
			e.position.x = a, e.position.z = s - (u ? i : r * 2 - i);
			let d = u ? 0 : Math.PI, f = Math.atan2(Math.sin(d - e.rotation.y), Math.cos(d - e.rotation.y));
			e.rotation.y += f * (1 - Math.exp(-t * 12)), p.update(t);
			let b = p.time % _ / _ * 48, x = Math.floor(b);
			g.position.y = v.lerp(y[x], y[x + 1], b - x);
		},
		dispose() {
			u = !0, m = !1, p && d && (p.stopAllAction(), p.uncacheRoot(p.getRoot())), d?.removeFromParent(), w();
		}
	};
}
//#endregion
//#region src/playerAvatar.js
function xt(e, n, r) {
	n.forEach((e) => {
		e.visible = !1;
	});
	let i = !1, a = null, o = null, s = null, c = null, l = !1, u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = (e) => e.traverse((e) => {
		if (e.isMesh) {
			u.add(e.geometry);
			for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
				d.add(t);
				for (let e of Object.values(t)) e?.isTexture && f.add(e);
			}
		}
	}), m = () => {
		u.forEach((e) => e.dispose()), d.forEach((e) => e.dispose()), f.forEach((e) => {
			e.dispose(), e.source?.data?.close?.();
		});
	};
	return new oe().load(V("/models/hero-walk.glb"), (r) => {
		if (p(r.scene), i) {
			m();
			return;
		}
		let u = r.scene;
		u.updateMatrixWorld(!0);
		let d = new H().setFromObject(u), f = d.getSize(new W()), h = d.getCenter(new W());
		u.position.set(-h.x, -d.min.y, -h.z);
		let g = new t();
		g.add(u), g.scale.setScalar(1.42 / Math.max(f.y, .001)), g.rotation.y = Math.PI, a = new t(), a.name = "PLAYER_BOY", a.add(g), u.traverse((e) => {
			if (e.isMesh) {
				e.castShadow = !0, e.receiveShadow = !0;
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) ge(t);
			}
		}), o = new me(u), s = o.clipAction(r.animations[0]), s.play(), s.paused = !0, new oe().load(V("/models/hero-idle.glb"), (e) => {
			if (p(e.scene), i) {
				m();
				return;
			}
			c = o.clipAction(e.animations[0]), c.play(), l ? (c.setEffectiveWeight(0), s.paused = !1) : s.setEffectiveWeight(0);
		}), e.add(a), n.forEach((e) => {
			e.visible = !1;
		}), e.userData.modelLoaded = !0, console.info("[player-avatar] loaded: rigged hero, idle/walk, height 1.42m");
	}, void 0, (e) => {
		i || (console.warn("[player-avatar] model unavailable", e), r?.(e));
	}), {
		update(e, t, n = 1 / 60) {
			a && (e !== l && (e ? (s.paused = !1, s.reset().setEffectiveWeight(1).fadeIn(.2).play(), c?.fadeOut(.2)) : c ? (c.reset().setEffectiveWeight(1).fadeIn(.2).play(), s.fadeOut(.2)) : s.paused = !0, l = e), o?.update(n));
		},
		dispose() {
			i = !0, o?.stopAllAction(), a?.removeFromParent(), m();
		}
	};
}
//#endregion
//#region node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js
var St = new W();
function Ct(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	St.copy(t), St[r] = 0, St.normalize();
	let l = .5 * o / (o + s), u = 1 - St.angleTo(e) / c;
	return Math.sign(St[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var wt = class e extends ve {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let a = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, a === 1) return;
		let o = this.toNonIndexed();
		this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
		let s = new W(), c = new W(), l = new W(e, t, n).divideScalar(2).subScalar(i), u = this.attributes.position.array, d = this.attributes.normal.array, f = this.attributes.uv.array, p = u.length / 6, m = new W(), h = .5 / a;
		for (let r = 0, a = 0; r < u.length; r += 3, a += 2) switch (s.fromArray(u, r), c.copy(s), c.x -= Math.sign(c.x) * h, c.y -= Math.sign(c.y) * h, c.z -= Math.sign(c.z) * h, c.normalize(), u[r + 0] = l.x * Math.sign(s.x) + c.x * i, u[r + 1] = l.y * Math.sign(s.y) + c.y * i, u[r + 2] = l.z * Math.sign(s.z) + c.z * i, d[r + 0] = c.x, d[r + 1] = c.y, d[r + 2] = c.z, Math.floor(r / p)) {
			case 0:
				m.set(1, 0, 0), f[a + 0] = Ct(m, c, "z", "y", i, n), f[a + 1] = 1 - Ct(m, c, "y", "z", i, t);
				break;
			case 1:
				m.set(-1, 0, 0), f[a + 0] = 1 - Ct(m, c, "z", "y", i, n), f[a + 1] = 1 - Ct(m, c, "y", "z", i, t);
				break;
			case 2:
				m.set(0, 1, 0), f[a + 0] = 1 - Ct(m, c, "x", "z", i, e), f[a + 1] = Ct(m, c, "z", "x", i, n);
				break;
			case 3:
				m.set(0, -1, 0), f[a + 0] = 1 - Ct(m, c, "x", "z", i, e), f[a + 1] = 1 - Ct(m, c, "z", "x", i, n);
				break;
			case 4:
				m.set(0, 0, 1), f[a + 0] = 1 - Ct(m, c, "x", "y", i, e), f[a + 1] = 1 - Ct(m, c, "y", "x", i, t);
				break;
			case 5:
				m.set(0, 0, -1), f[a + 0] = Ct(m, c, "x", "y", i, e), f[a + 1] = 1 - Ct(m, c, "y", "x", i, t);
				break;
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
};
//#endregion
//#region src/pressRoom.js
function Tt({ group: e, materials: r, geometries: i, textures: a, collision: o, colliders: s }) {
	let c = new URLSearchParams(location.search).get("stage") === "whitebox", l = {};
	for (let [e, t] of Object.entries({
		plaster: "#eee4cf",
		trim: "#e8ddc4",
		dado: "#89988a",
		wood: "#926542",
		edge: "#694a33",
		cork: "#a78960",
		iron: "#3e5751",
		file: "#879487",
		paper: "#f1e7cd",
		ink: "#3b4239",
		brass: "#b39a68",
		red: "#9e4939",
		leaf: "#587450",
		pot: "#a17554",
		ceramic: "#eee8d9",
		black: "#303933",
		floor: "#b18b61",
		pageedge: "#e9ddc4",
		archive: "#c1a681",
		notebook: "#7e3f37",
		book0: "#4b6069",
		book1: "#7c4140",
		book2: "#a28b56",
		book3: "#60756c",
		book4: "#655343",
		book5: "#465e78",
		book6: "#5d6750",
		book7: "#cdc2a3"
	})) {
		let n = new C({
			color: c ? [
				"ink",
				"black",
				"iron"
			].includes(e) ? "#b4b7b7" : "#e2e3e0" : t,
			roughness: .8,
			metalness: !c && [
				"iron",
				"brass",
				"file"
			].includes(e) ? .25 : 0
		});
		r.add(n), l[e] = n;
	}
	for (let e = 0; e < 5; e++) l["floor" + e] = l.floor.clone(), r.add(l["floor" + e]);
	let u = new ve(1, 1, 1);
	i.add(u);
	let d = /* @__PURE__ */ new Map();
	function f(e, t, r, a = 0, o = 0, s = 0) {
		i.add(t);
		let c = new n(t, r);
		return c.position.set(a, o, s), c.castShadow = !0, c.receiveShadow = !0, e.add(c), c;
	}
	function p(e, t, n, r, a, o, s, c = "wood", p = !1) {
		let m = u;
		if (p) {
			let e = [
				t,
				n,
				r
			].join(",");
			d.has(e) || (d.set(e, new wt(t, n, r, 2, Math.min(.025, t * .08, n * .08, r * .08))), i.add(d.get(e))), m = d.get(e);
		}
		let h = f(e, m, l[c], a, o, s);
		return p || h.scale.set(t, n, r), h;
	}
	function m(e, t, n, r, i, a, o = "iron", s = t) {
		return f(e, new we(s, t, n, 20), l[o], r, i, a);
	}
	function h(e, t, n, r, i = "iron") {
		let a = new W(...t), o = new W(...n), s = o.clone().sub(a), c = m(e, r, s.length(), 0, 0, 0, i);
		return c.position.copy(a.add(o).multiplyScalar(.5)), c.quaternion.setFromUnitVectors(new W(0, 1, 0), s.normalize()), c;
	}
	function g(e, t, n, r, i, a, o = "brass") {
		return f(e, new U(t, n, 8, 36), l[o], r, i, a);
	}
	function _(n, r, i, a = 0) {
		let o = new t();
		return o.position.set(n, r, i), o.rotation.y = a, e.add(o), o;
	}
	function v(e, t, n, r, i, a, o = "news", s = "") {
		let c = f(e, new T(t, n), l.paper, r, i, a);
		return c.userData.print = {
			kind: o,
			text: s
		}, c.castShadow = !1, c;
	}
	p(e, 12, .18, 15, 0, -.16, 0, "edge");
	for (let t = 0; t < 30; t++) for (let n = -1; n < 7; n++) {
		let r = Math.max(-7.5, -7.5 + n * 2.4 + t % 3 * .8), i = Math.min(7.5, -7.5 + (n + 1) * 2.4 + t % 3 * .8);
		i - r > .05 && p(e, .396, .075, i - r - .008, -5.8 + t * .4, -.045, (r + i) / 2, "floor" + (t * 3 + n + 5) % 5, !0);
	}
	p(e, 12, .2, 15, 0, 4.8, 0, "plaster"), p(e, 12, 4.7, .22, 0, 2.35, -7.5, "plaster"), p(e, 12, 1.3, .06, 0, .65, -7.35, "dado"), p(e, 12, .045, .075, 0, 1.32, -7.3, "trim"), p(e, 12, .14, .08, 0, .07, -7.28, "edge"), p(e, .24, 4.7, 15, 6, 2.35, 0, "plaster"), p(e, .06, 1.3, 15, 5.85, .65, 0, "dado"), p(e, .08, .045, 15, 5.8, 1.32, 0, "trim"), p(e, .08, .14, 15, 5.8, .07, 0, "edge");
	for (let t of [-3.55, 3.55]) p(e, 4.9, 4.7, .2, t, 2.35, 7.5, "plaster");
	p(e, 2.2, 1.7, .2, 0, 3.85, 7.5, "plaster"), p(e, .22, 1.3, 15, -6, .65, 0, "dado"), p(e, .22, .65, 15, -6, 4.375, 0, "plaster");
	for (let t of [
		-7.2,
		-3.3,
		.6,
		4.5,
		7.3
	]) p(e, .24, 2.75, .55, -6, 2.675, t, "plaster");
	for (let t of [
		-5.25,
		-1.35,
		2.55
	]) {
		p(e, .5, .12, 3.4, -5.85, 1.32, t, "trim", !0);
		for (let n of [
			-1.65,
			0,
			1.65
		]) p(e, .14, 2.7, .09, -5.94, 2.7, t + n, "trim");
		for (let n of [
			1.38,
			3.2,
			4.02
		]) p(e, .14, .08, 3.4, -5.94, n, t, "trim");
		let n = _(-5.9, 0, t + 1.58, -.4);
		for (let e of [0, -1.5]) p(n, .07, 1.75, .07, 0, 2.3, e, "trim");
		for (let e of [1.43, 3.17]) p(n, .07, .07, 1.56, 0, e, -.75, "trim");
	}
	p(e, .1, .15, 15, -5.84, .08, 0, "edge");
	for (let t of [
		-6.8,
		-2.1,
		2.6
	]) p(e, 12, .24, .22, 0, 4.59, t, "trim");
	for (let t of [-5.75, 5.75]) p(e, .15, .17, 15, t, 4.57, 0, "trim");
	function y(e, t, n, r) {
		p(e, .22, .04, .055, t, n, r, "brass", !0);
		for (let i of [-.1, .1]) p(e, .025, .04, .07, t + i, n, r - .025, "brass");
	}
	function b(e, t, n = 3.8, r = 1.7, i = 0) {
		let a = _(e, 0, t, i), o = 1.16;
		p(a, n, .14, r, 0, o, 0, "wood", !0), p(a, n - .05, .06, r - .06, 0, o - .09, 0, "edge", !0);
		for (let e of [-1, 1]) {
			let t = e * (n / 2 - .48);
			p(a, .82, .95, r - .16, t, .57, 0, "wood", !0), p(a, .72, .11, r - .25, t, .08, 0, "edge");
			for (let e = 0; e < 3; e++) {
				let n = .34 + e * .25;
				p(a, .73, .22, .055, t, n, r / 2 - .04, "wood", !0), y(a, t, n + .015, r / 2 + .005);
			}
		}
		return p(a, n - 1.8, .2, .065, 0, .97, r / 2 - .07, "wood"), a;
	}
	function x(e, t, n = 0) {
		let r = _(e, 0, t, n);
		p(r, .65, .09, .65, 0, .64, 0, "wood", !0);
		for (let e of [-.26, .26]) for (let t of [-.25, .25]) p(r, .065, .62, .065, e, .31, t, "edge");
		for (let e of [-.27, .27]) p(r, .065, .9, .065, e, 1.02, -.27, "edge");
		p(r, .67, .16, .08, 0, 1.42, -.27, "wood", !0);
		for (let e of [
			-.14,
			0,
			.14
		]) p(r, .045, .62, .05, e, 1.07, -.27, "wood");
		return r;
	}
	let S = b(1.15, -2.55);
	o(1.15, -2.55, 3.8, 1.7, s), x(1.15, -4.05), o(1.15, -4.05, .7, .7, s), b(-4.95, .1, 3, 1.15, Math.PI / 2), o(-4.95, .1, 1.15, 3, s), x(-3.95, .2, Math.PI / 2), o(-3.95, .2, .75, .75, s);
	function w(e, t, n, r, i = 1) {
		for (let a = 0; a < i; a++) {
			let i = p(e, .67, .018, .48, t + Math.sin(a * 2) * .025, n + a * .019, r, "pageedge");
			i.rotation.y = .04 * Math.sin(a);
		}
		let a = v(e, .66, .47, t, n + i * .019 + .002, r, "news");
		a.rotation.x = -Math.PI / 2;
	}
	w(S, -1.25, 1.245, -.05, 10), w(S, -.92, 1.25, .29, 4), v(S, .55, .66, .06, 1.244, .3, "letter").rotation.set(-Math.PI / 2, 0, -.08), v(S, .39, .25, -.36, 1.247, .31, "envelope").rotation.set(-Math.PI / 2, 0, .18), h(S, [
		.46,
		1.265,
		.22
	], [
		.62,
		1.265,
		.54
	], .014, "red");
	function E(e, t, n, r) {
		m(e, .105, .22, t, n + .11, r, "ceramic"), g(e, .105, .012, t, n + .22, r, "iron").rotation.x = Math.PI / 2, g(e, .07, .018, t + .11, n + .11, r, "ceramic"), m(e, .092, .005, t, n + .224, r, "edge");
	}
	E(S, -.52, 1.24, -.24);
	function D(e, t, n, r) {
		m(e, .19, .055, t, n + .028, r, "iron"), h(e, [
			t,
			n + .05,
			r
		], [
			t + .12,
			n + .58,
			r
		], .022), h(e, [
			t + .12,
			n + .58,
			r
		], [
			t - .12,
			n + .85,
			r
		], .023), m(e, .05, .07, t + .12, n + .58, r, "brass").rotation.x = Math.PI / 2;
		let i = f(e, new F(.22, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), l.iron, t - .12, n + .76, r);
		i.rotation.z = .2;
		let a = f(e, new te(.2, 24), l.paper, t - .12, n + .75, r);
		a.rotation.x = Math.PI / 2;
	}
	D(S, .9, 1.24, -.35);
	function O(e, n, r, i) {
		let a = new t();
		a.position.set(n, r, i), e.add(a);
		let o = p(a, .42, .12, .36, 0, .06, 0, "black", !0);
		o.rotation.x = .13;
		let s = m(a, .1, .018, 0, .136, .05, "brass");
		s.rotation.x = .18;
		for (let e = 0; e < 10; e++) {
			let t = e * Math.PI / 5;
			m(a, .012, .022, Math.cos(t) * .072, .15, .05 + Math.sin(t) * .072, "black");
		}
		p(a, .5, .07, .09, 0, .23, -.1, "black", !0);
		for (let e of [-.2, .2]) m(a, .072, .11, e, .19, -.1, "black");
		for (let e = 0; e < 16; e++) g(a, .024, .006, .28 + .008 * Math.sin(e), .18 - e * .008, -.09 + e * .013, "black");
	}
	O(S, 1.5, 1.24, .12), m(S, .07, .15, -.77, 1.32, -.39, "wood");
	for (let e = 0; e < 6; e++) h(S, [
		-.8 + e * .013,
		1.32,
		-.39
	], [
		-.84 + e * .027,
		1.61,
		-.4
	], .007, e % 3 ? "edge" : "red");
	w(e, -4.95, 1.245, -.6, 7), E(e, -4.9, 1.24, .85), p(e, 6.1, 2.05, .1, .05, 2.63, -7.25, "edge", !0), p(e, 5.93, 1.88, .025, .05, 2.63, -7.18, "cork"), p(e, 4.9, .85, .1, .05, 4.05, -7.23, "edge", !0), v(e, 4.68, .65, .05, 4.05, -7.165, "title", "蛇 口 通 讯"), [
		"读者来信",
		"一线采访",
		"校样待审",
		"本期刊发"
	].forEach((t, n) => {
		let r = -2.17 + n * 1.47;
		v(e, 1.16, .2, r, 3.4, -7.15, "label", t);
		let i = v(e, 1.13, 1.28, r, 2.55, -7.14, "editorial", String(n));
		i.rotation.z = (n % 2 ? 1 : -1) * .025;
		let a = m(e, .022, .035, r, 3.17, -7.11, "red");
		a.rotation.x = Math.PI / 2;
	});
	let k = _(-3.5, 0, -5.4);
	for (let e of [-.67, .67]) p(k, .18, 1.53, 1, e, .83, 0, "iron", !0), p(k, .34, .12, 1.18, e, .09, 0, "iron", !0);
	p(k, 1.5, .16, 1.05, 0, .78, 0, "iron", !0);
	for (let e of [-.35, .27]) {
		let t = m(k, .17, 1.46, 0, 1.38, e, "black");
		t.rotation.z = Math.PI / 2;
		let n = m(k, .065, 1.85, 0, 1.38, e, "brass");
		n.rotation.z = Math.PI / 2;
	}
	p(k, 1.44, .055, .95, 0, 1.03, .76, "iron", !0), w(k, 0, 1.08, .74, 3);
	let A = g(k, .56, .035, .9, .96, .1, "black");
	A.rotation.y = Math.PI / 2;
	for (let e = 0; e < 6; e++) {
		let t = e * Math.PI / 3;
		h(k, [
			.9,
			.96,
			.1
		], [
			.9,
			.96 + Math.cos(t) * .53,
			.1 + Math.sin(t) * .53
		], .018, "iron");
	}
	h(k, [
		.9,
		1.48,
		.1
	], [
		1.15,
		1.48,
		.1
	], .045, "edge"), o(-3.5, -5.05, 2.3, 2.3, s);
	let j = _(-1.8, 0, -6.52);
	p(j, .85, .95, .7, 0, .49, 0, "wood", !0);
	for (let e = 0; e < 3; e++) p(j, .76, .24, .04, 0, .25 + e * .27, .37, "wood", !0), y(j, 0, .25 + e * .27, .4);
	w(j, 0, .98, 0, 11), o(-1.8, -6.52, .9, .75, s);
	let M = _(4.58, 0, -6.65);
	p(M, 1.85, 3.55, .07, 0, 1.8, -.36, "edge");
	for (let e of [-.94, .94]) p(M, .1, 3.65, .85, e, 1.83, 0, "wood", !0);
	for (let e of [
		.12,
		.92,
		1.72,
		2.52,
		3.63
	]) p(M, 1.9, .1, .85, 0, e, 0, "wood", !0);
	for (let e = 0; e < 3; e++) if (e === 1) for (let e = 0; e < 8; e++) {
		let t = -.76 + e * .218, n = .59 + e % 3 * .035;
		p(M, .195, n, .56, t, .99 + n / 2, .04, "book" + e, !0), v(M, .192, n - .01, t, .99 + n / 2, .326, "spine", String(e));
	}
	else for (let t = 0; t < 6; t++) {
		let n = -.72 + t * .29;
		p(M, .23, .6, .6, n, .48 + e * .8, 0, "archive", !0), v(M, .225, .59, n, .48 + e * .8, .306, "binder");
	}
	p(S, .47, .055, .58, .68, 1.28, .36, "notebook", !0), p(S, .44, .035, .55, .68, 1.284, .36, "pageedge");
	let N = v(S, .47, .58, .68, 1.315, .36, "cover");
	N.rotation.x = -Math.PI / 2, w(M, -.38, 2.58, 0, 13), w(M, .4, 2.58, 0, 18), o(4.58, -6.65, 2, .85, s);
	for (let e of [-3.8, -1.4]) {
		let t = _(5.15, 0, e, -Math.PI / 2);
		p(t, 1.65, 1.48, .85, 0, .82, 0, "file", !0);
		for (let e of [-.68, .68]) for (let n of [-.28, .28]) p(t, .05, .17, .05, e, .1, n, "iron");
		for (let e of [-.4, .4]) for (let n of [.47, 1.13]) p(t, .76, .61, .045, e, n, .45, "file", !0), y(t, e, n, .49), p(t, .24, .12, .01, e, n + .15, .48, "brass"), v(t, .2, .08, e, n + .15, .49, "label", n < .8 ? "来信" : "校样");
		w(t, -.35, 1.58, 0, 7), o(5.15, e, .9, 1.7, s);
	}
	function P(e, t, n = 1) {
		let r = _(e, 0, t);
		r.scale.setScalar(n), m(r, .23, .42, 0, .27, 0, "pot", .29), m(r, .3, .06, 0, .49, 0, "pot"), m(r, .25, .02, 0, .5, 0, "edge");
		for (let e = 0; e < 13; e++) {
			let t = e * 2.4, n = .95 + e % 4 * .17, i = .3 + e % 3 * .09, a = [
				Math.cos(t) * i,
				n,
				Math.sin(t) * i
			];
			h(r, [
				0,
				.5,
				0
			], a, .012, "leaf");
			let o = f(r, new F(1, 8, 6), l.leaf, ...a);
			o.scale.set(.13, .035, .33), o.rotation.set(.6 + e % 3 * .2, t, .35);
		}
		o(e, t, .7 * n, .7 * n, s);
	}
	P(-5.05, -6.65, 1.3), P(-5, 2.35, .9);
	for (let t of [-2.6, 2.4]) {
		m(e, .018, .62, t, 4.35, -3.4, "black"), f(e, new F(.38, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), l.iron, t, 3.93, -3.4);
		let n = f(e, new te(.36, 24), l.paper, t, 3.925, -3.4);
		n.rotation.x = Math.PI / 2;
	}
	p(e, 22, .2, 32, -18, -.5, -2, "trim");
	for (let t = 0; t < 4; t++) p(e, 3.2, 2.4 + t % 2, 4, -15 - t % 2 * 2, 1.1, -10 + t * 6, "plaster"), p(e, 3.4, .18, 4.2, -15 - t % 2 * 2, 2.4 + t % 2, -10 + t * 6, "dado");
	return {
		palette: l,
		whitebox: c,
		printSurfaces: (() => {
			let t = [];
			return e.traverse((e) => {
				e.userData.print && t.push(e);
			}), t;
		})()
	};
}
//#endregion
//#region src/pressFinishes.js
function Et(e, { group: t, textures: n, materials: r }) {
	if (e.whitebox) return;
	let i = e.palette, a = 1983, o = () => (a = a * 1664525 + 1013904223 >>> 0, a / 4294967296);
	function s(e, t = 1024, r = 1024) {
		let i = document.createElement("canvas");
		i.width = t, i.height = r, e(i.getContext("2d"), t, r);
		let a = new le(i);
		return a.colorSpace = A, a.anisotropy = 8, n.add(a), a;
	}
	let c = s((e, t, n) => {
		e.fillStyle = "#f5f2e9", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 18e3; r++) e.fillStyle = `rgba(102,91,70,${o() * .025})`, e.fillRect(o() * t, o() * n, 1 + o() * 2, 1 + o() * 2);
	}, 512, 512);
	i.plaster.map = c, i.plaster.bumpMap = c, i.plaster.bumpScale = .008;
	let l = s((e, t, n) => {
		e.fillStyle = "#e4d0ae", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 500; r++) {
			let i = o() * n;
			e.strokeStyle = `rgba(89,57,30,${.015 + o() * .065})`, e.lineWidth = .5 + o(), e.beginPath(), e.moveTo(0, i);
			for (let n = 0; n <= t; n += 16) e.lineTo(n, i + Math.sin(n * .014 + r) * 1.8);
			e.stroke();
		}
		for (let r = 0; r < 9; r++) {
			let r = o() * t, i = o() * n;
			e.strokeStyle = "#8a68401a", e.beginPath(), e.ellipse(r, i, 40 + o() * 100, 2 + o() * 5, 0, 0, Math.PI * 2), e.stroke();
		}
	});
	i.wood.color.set("#b58b5f"), i.wood.map = l, i.wood.roughness = .68, i.wood.bumpMap = l, i.wood.bumpScale = .012, i.edge.map = l, i.edge.roughness = .72;
	let u = s((e, t, n) => {
		e.fillStyle = "#6f5944", e.fillRect(0, 0, t, n);
		for (let t = 0; t < 8; t++) for (let n = -1; n < 3; n++) {
			let r = t * 128, i = n * 512 + t % 3 * 170;
			e.fillStyle = `hsl(31 27% ${43 + o() * 7}%)`, e.fillRect(r + 1, i + 1, 126, 510);
			let a = e.createLinearGradient(r, 0, r + 128, 0);
			a.addColorStop(0, "#fff0"), a.addColorStop(.4, "#ffe5bc0b"), a.addColorStop(1, "#21140712"), e.fillStyle = a, e.fillRect(r + 2, i + 2, 124, 508);
			for (let t = 0; t < 22; t++) {
				let n = r + o() * 125;
				e.strokeStyle = `rgba(52,32,18,${o() * .075})`, e.lineWidth = .5, e.beginPath(), e.moveTo(n, i + 2);
				for (let r = 0; r < 508; r += 32) e.lineTo(n + Math.sin(r * .012 + t) * 1.5, i + r);
				e.stroke();
			}
			e.fillStyle = "#44392950";
			for (let t of [r + 9, r + 119]) for (let n of [i + 9, i + 501]) e.fillRect(t, n, 1.3, 1.3);
		}
	});
	u.wrapS = u.wrapT = pe, u.repeat.set(3, 3.5), i.floor.color.set("#e6d3b7"), i.floor.map = u, i.floor.bumpMap = u, i.floor.bumpScale = .018, i.floor.roughness = .78, i.cork.map = s((e, t, n) => {
		e.fillStyle = "#d7c4a6", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 16e3; r++) e.fillStyle = `rgba(75,52,31,${o() * .09})`, e.fillRect(o() * t, o() * n, o() * 3, o() * 2);
	}, 512, 512);
	function d(e, t, n, r, i) {
		e.fillStyle = "#9b9b87", e.fillRect(t, n, r, i), e.fillStyle = "#c2bda5", e.fillRect(t, n, r, i * .42), e.fillStyle = "#727f76", e.beginPath(), e.moveTo(t, n + i * .5);
		for (let a = 0; a <= 8; a++) e.lineTo(t + a * r / 8, n + i * (.29 + o() * .18));
		e.lineTo(t + r, n + i * .65), e.lineTo(t, n + i * .65), e.fill(), e.strokeStyle = "#555f53", e.lineWidth = 2;
		for (let a = 0; a < 3; a++) {
			let o = t + r * (.2 + a * .26);
			e.beginPath(), e.moveTo(o, n + i * .8), e.lineTo(o, n + i * .24), e.lineTo(o + r * .16, n + i * .36), e.moveTo(o, n + i * .3), e.lineTo(o - r * .08, n + i * .45), e.stroke();
		}
		e.fillStyle = "#535c51", e.fillRect(t + r * .12, n + i * .76, r * .7, i * .06);
	}
	let f = /* @__PURE__ */ new Map();
	for (let [t, n] of e.printSurfaces.entries()) {
		let { kind: e, text: i } = n.userData.print;
		if ([
			"editorial",
			"spine",
			"binder",
			"cover"
		].includes(e)) continue;
		let a = e === "title" ? 1536 : e === "label" ? 640 : e === "number" ? 128 : 512, c = e === "title" ? 220 : e === "label" || e === "number" ? 128 : e === "envelope" ? 320 : 700, l = e === "news" ? `news-${t % 4}` : `${e}-${i}`;
		if (!f.has(l)) {
			let n = new C({
				map: s((n, r, a) => {
					if (n.fillStyle = e === "title" ? "#eee1c3" : "#ece1c7", n.fillRect(0, 0, r, a), n.fillStyle = "#474b3e", e === "title") n.strokeStyle = "#9a8560", n.lineWidth = 3, n.strokeRect(14, 14, r - 28, a - 28), n.textAlign = "center", n.textBaseline = "middle", n.font = "100px \"Songti SC\", \"STSong\", serif", n.fillText(i, r / 2, a * .48), n.font = "16px Georgia", n.fillStyle = "#8a8066", n.fillText("S H E K O U   ·   E D I T O R I A L   O F F I C E", r / 2, a * .86);
					else if (e === "label" || e === "number") n.textAlign = "center", n.textBaseline = "middle", n.font = `${e === "label" ? 55 : 48}px "Songti SC",serif`, n.fillText(i, r / 2, a / 2);
					else if (e === "envelope") {
						n.strokeStyle = "#a9513d", n.lineWidth = 3;
						for (let e = 0; e < 6; e++) n.strokeRect(25 + e * 40, 26, 31, 36);
						n.strokeStyle = "#a79a7c", n.lineWidth = 1, n.strokeRect(r - 88, 25, 60, 75), n.font = "23px \"Songti SC\",serif", n.fillText("蛇口通讯 编辑部收", 60, 155), n.fillText("读者来信", 60, 210), n.beginPath(), n.moveTo(20, a - 45), n.lineTo(r - 20, a - 45), n.stroke();
					} else if (e === "letter") {
						n.strokeStyle = "#b7a588", n.lineWidth = 1;
						for (let e = 100; e < a - 35; e += 38) n.beginPath(), n.moveTo(40, e), n.lineTo(r - 40, e), n.stroke();
						n.fillStyle = "#905344", n.font = "30px \"Songti SC\",serif", n.fillText("致编辑部", 42, 65), n.fillStyle = "#666150", n.font = "19px \"Songti SC\",serif", [
							"厂里的变化越来越快。",
							"我们关心生产，也关心生活。",
							"住处、食堂和每天的工作，",
							"都有一些想说的话。",
							"希望我们的声音能被听见。"
						].forEach((e, t) => n.fillText(e, 44, 145 + t * 38)), n.fillText("一位读者", r - 160, a - 100), n.font = "12px sans-serif", n.fillStyle = "#9b927c", n.fillText("叙事道具 · 非历史原件", 42, a - 30);
					} else {
						n.textAlign = "center", n.font = "bold 55px \"Songti SC\",serif", n.fillText("蛇 口 通 讯", r / 2, 74), n.font = "14px \"Songti SC\",serif", n.fillText("城 市 · 生 产 · 生 活", r / 2, 104), n.strokeStyle = "#6e705c", n.lineWidth = 2, n.beginPath(), n.moveTo(26, 119), n.lineTo(r - 26, 119), n.stroke(), n.textAlign = "left", n.font = "bold 25px \"Songti SC\",serif", n.fillText([
							"来自建设一线的声音",
							"城市生活里的新变化",
							"把读者的来信带上版面",
							"人与城，一同向前"
						][t % 4], 28, 157), d(n, 29, 178, r * .56, 160), n.fillStyle = "#777763";
						for (let e = 0; e < 4; e++) {
							let t = 28 + e * 118;
							for (let r = 0; r < 43; r++) {
								let i = 184 + r * 11;
								if (i > a - 48) break;
								e < 3 && i < 354 || (n.globalAlpha = .45 + o() * .3, n.fillRect(t, i, 85 + o() * 20, 1.7));
							}
						}
						n.globalAlpha = 1, n.strokeStyle = "#a1967b", n.lineWidth = 1, n.beginPath(), n.moveTo(26, a - 38), n.lineTo(r - 26, a - 38), n.stroke(), n.fillStyle = "#9c927c", n.font = "12px sans-serif", n.fillText("场景排版示意 · 非历史报刊原件", 28, a - 17);
					}
				}, a, c),
				color: "#ffffff",
				roughness: .95,
				polygonOffset: !0,
				polygonOffsetFactor: -1,
				polygonOffsetUnits: -1
			});
			r.add(n), f.set(l, n);
		}
		n.material = f.get(l);
	}
	let p = [], m = new ee().load(V("/images/press-study/walnut-albedo.png"), () => p.forEach((e) => {
		e.needsUpdate = !0;
	}));
	m.colorSpace = A, m.wrapS = m.wrapT = pe, m.anisotropy = 8, n.add(m), i.wood.map = m, i.wood.color.set("#eadbc5"), i.wood.roughness = .43, i.wood.bumpMap = m, i.wood.bumpScale = .045, i.edge.map = m, i.edge.color.set("#a98c6b"), i.edge.roughness = .55, i.edge.bumpMap = m, i.edge.bumpScale = .025;
	let h = s((e, t, n) => {
		e.fillStyle = "#b8b8b8", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 450; r++) {
			let r = 145 + Math.floor(o() * 70);
			e.strokeStyle = `rgb(${r},${r},${r})`, e.lineWidth = 1 + o() * 3, e.beginPath();
			let i = o() * n;
			e.moveTo(0, i), e.lineTo(t, i + o() * 4), e.stroke();
		}
	}, 512, 512);
	h.colorSpace = "", i.wood.roughnessMap = h, i.wood.roughness = .64, i.edge.roughnessMap = h;
	for (let e = 0; e < 5; e++) {
		let t = m.clone();
		p.push(t), t.colorSpace = A, t.rotation = Math.PI / 2, t.center.set(.5, .5), t.repeat.set(.65, .23), t.offset.set(e * .13, e * .17), n.add(t);
		let r = i["floor" + e];
		r.map = t, r.bumpMap = t, r.bumpScale = .025, r.color.set([
			"#cfbb9e",
			"#c0af98",
			"#d5c1a7",
			"#bba78c",
			"#c7b397"
		][e]), r.roughnessMap = h, r.roughness = .72 + e * .025;
	}
	let g = s((e, t, n) => {
		e.fillStyle = "#d1d6ca", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 4e3; r++) e.fillStyle = `rgba(55,68,57,${o() * .08})`, e.fillRect(o() * t, o() * n, 1, 1);
		e.strokeStyle = "#e5e5d180", e.lineWidth = 3, e.strokeRect(3, 3, t - 6, n - 6);
		for (let r = 0; r < 70; r++) {
			let r = o() * t, i = o() > .5 ? o() * 10 : n - o() * 10;
			e.fillStyle = "#656c5c60", e.fillRect(r, i, 1 + o() * 9, 1);
		}
	}, 512, 512);
	i.file.map = g, i.file.color.set("#7f9585"), i.file.roughness = .39, i.file.metalness = .32, i.file.bumpMap = g, i.file.bumpScale = .012, i.iron.roughness = .3, i.iron.metalness = .5, i.brass.roughness = .31, i.brass.metalness = .7, i.ceramic.roughness = .21, i.ceramic.metalness = .04, i.black.roughness = .28, i.black.metalness = .13, i.paper.roughness = .94, i.plaster.roughness = .96, i.dado.roughness = .7;
	function _(e) {
		let t = [], r = new ee().load(V("/images/press-study/" + e), () => t.forEach((e) => {
			e.needsUpdate = !0;
		}));
		return r.colorSpace = A, r.anisotropy = 8, n.add(r), (e, i, a, o) => {
			let s = r.clone();
			return s.repeat.set(a, o), s.offset.set(e, 1 - i - o), s.colorSpace = A, s.anisotropy = 8, n.add(s), t.push(s), r.image && (s.needsUpdate = !0), s;
		};
	}
	let v = _("material-atlas.png"), y = _("archive-atlas.png"), b = _("editorial-paper-atlas.png"), x = v(.003, .003, .494, .494), S = v(.503, .003, .494, .494);
	v(.003, .503, .494, .494);
	let T = v(.503, .503, .494, .494);
	i.file.map = x, i.file.color.set("#e8eee3"), i.file.bumpMap = x, i.file.bumpScale = .025, i.file.roughness = .46, i.iron.map = S, i.iron.color.set("#cadbd2"), i.iron.bumpMap = S, i.iron.bumpScale = .009, i.iron.roughness = .36, i.iron.metalness = .22, i.plaster.map = c, i.plaster.color.set("#eee4d2"), i.plaster.bumpMap = c, i.plaster.bumpScale = .006, i.pageedge.map = T, i.pageedge.color.set("#f4e9d3"), i.pageedge.bumpMap = T, i.pageedge.bumpScale = .015, i.pageedge.roughness = .98, i.cork.map = y(.004, .004, .492, .492), i.cork.color.set("#d8bc96"), i.cork.bumpMap = i.cork.map, i.cork.bumpScale = .035, i.archive.map = y(.62, .04, .2, .04), i.archive.color.set("#eee0c5"), i.archive.roughness = .95, i.notebook.map = y(.55, .84, .37, .09), i.notebook.color.set("#ffffff"), i.notebook.roughness = .88;
	let E = [
		[
			.632,
			.004,
			.364,
			.52
		],
		[
			.004,
			.004,
			.618,
			.52
		],
		[
			.004,
			.539,
			.535,
			.457
		],
		[
			.547,
			.539,
			.449,
			.457
		]
	], D = /* @__PURE__ */ new Map();
	function O(e, t) {
		if (D.has(t)) return D.get(t);
		let n = new C({
			map: e,
			color: "#fff9ee",
			roughness: .93,
			polygonOffset: !0,
			polygonOffsetFactor: -1,
			polygonOffsetUnits: -1
		});
		return r.add(n), D.set(t, n), n;
	}
	for (let t of e.printSurfaces) {
		let { kind: e, text: n } = t.userData.print;
		e === "editorial" ? t.material = O(b(...E[Number(n)]), "editorial" + n) : e === "news" ? t.material = O(b(...E[1]), "news") : e === "letter" ? t.material = O(b(...E[0]), "letter") : e === "binder" ? t.material = O(y(.503, .003, .494, .494), "binder") : e === "spine" ? t.material = O(y(Number(n) * .0625 + .002, .503, .0585, .494), "spine" + n) : e === "cover" && (t.material = O(y(.503, .503, .494, .494), "cover"));
	}
	for (let e of [-2.6, 2.4]) {
		let n = new w("#f4e7d0", 4.5, 7, 2);
		n.position.set(e, 3.7, -3.4), t.add(n);
	}
	let k = new w("#dce6ea", 13, 13, 2);
	k.position.set(-4, 2.3, -1.3), t.add(k);
	for (let e of Object.values(i)) e.needsUpdate = !0;
}
//#endregion
//#region node_modules/three/examples/jsm/environments/RoomEnvironment.js
var Dt = class extends he {
	constructor() {
		super(), this.name = "RoomEnvironment", this.position.y = -3.5;
		let e = new ve();
		e.deleteAttribute("uv");
		let t = new C({ side: 1 }), r = new C(), i = new w(16777215, 900, 28, 2);
		i.position.set(.418, 16.199, .3), this.add(i);
		let a = new n(e, t);
		a.position.set(-.757, 13.219, .717), a.scale.set(31.713, 28.305, 28.591), this.add(a);
		let o = new g(e, r, 6), s = new d();
		s.position.set(-10.906, 2.009, 1.846), s.rotation.set(0, -.195, 0), s.scale.set(2.328, 7.905, 4.651), s.updateMatrix(), o.setMatrixAt(0, s.matrix), s.position.set(-5.607, -.754, -.758), s.rotation.set(0, .994, 0), s.scale.set(1.97, 1.534, 3.955), s.updateMatrix(), o.setMatrixAt(1, s.matrix), s.position.set(6.167, .857, 7.803), s.rotation.set(0, .561, 0), s.scale.set(3.927, 6.285, 3.687), s.updateMatrix(), o.setMatrixAt(2, s.matrix), s.position.set(-2.017, .018, 6.124), s.rotation.set(0, .333, 0), s.scale.set(2.002, 4.566, 2.064), s.updateMatrix(), o.setMatrixAt(3, s.matrix), s.position.set(2.291, -.756, -2.621), s.rotation.set(0, -.286, 0), s.scale.set(1.546, 1.552, 1.496), s.updateMatrix(), o.setMatrixAt(4, s.matrix), s.position.set(-2.193, -.369, -5.547), s.rotation.set(0, .516, 0), s.scale.set(3.875, 3.487, 2.986), s.updateMatrix(), o.setMatrixAt(5, s.matrix), this.add(o);
		let c = new n(e, Ot(50));
		c.position.set(-16.116, 14.37, 8.208), c.scale.set(.1, 2.428, 2.739), this.add(c);
		let l = new n(e, Ot(50));
		l.position.set(-16.109, 18.021, -8.207), l.scale.set(.1, 2.425, 2.751), this.add(l);
		let u = new n(e, Ot(17));
		u.position.set(14.904, 12.198, -1.832), u.scale.set(.15, 4.265, 6.331), this.add(u);
		let f = new n(e, Ot(43));
		f.position.set(-.462, 8.89, 14.52), f.scale.set(4.38, 5.441, .088), this.add(f);
		let p = new n(e, Ot(20));
		p.position.set(3.235, 11.486, -12.541), p.scale.set(2.5, 2, .1), this.add(p);
		let m = new n(e, Ot(100));
		m.position.set(0, 20, 0), m.scale.set(1, .1, 1), this.add(m);
	}
	dispose() {
		let e = /* @__PURE__ */ new Set();
		this.traverse((t) => {
			t.isMesh && (e.add(t.geometry), e.add(t.material));
		});
		for (let t of e) t.dispose();
	}
};
function Ot(e) {
	return new c({
		color: 0,
		emissive: 16777215,
		emissiveIntensity: e
	});
}
//#endregion
//#region node_modules/three/examples/jsm/shaders/CopyShader.js
var kt = {
	name: "CopyShader",
	uniforms: {
		tDiffuse: { value: null },
		opacity: { value: 1 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform float opacity;\n\n		uniform sampler2D tDiffuse;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n			gl_FragColor = opacity * texel;\n\n\n		}"
}, At = class {
	constructor() {
		this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}, jt = new de(-1, 1, 1, -1, 0, 1), Mt = new class extends L {
	constructor() {
		super(), this.setAttribute("position", new a([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3)), this.setAttribute("uv", new a([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}(), Nt = class {
	constructor(e) {
		this._mesh = new n(Mt, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, jt);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}, Pt = class extends At {
	constructor(e, t = "tDiffuse") {
		super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof N ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = z.clone(e.uniforms), this.material = new N({
			name: e.name === void 0 ? "unspecified" : e.name,
			defines: Object.assign({}, e.defines),
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		})), this._fsQuad = new Nt(this.material);
	}
	render(e, t, n) {
		this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this._fsQuad.dispose();
	}
}, Ft = class extends At {
	constructor(e, t) {
		super(), this.scene = e, this.camera = t, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
	}
	render(e, t, n) {
		let r = e.getContext(), i = e.state;
		i.buffers.color.setMask(!1), i.buffers.depth.setMask(!1), i.buffers.color.setLocked(!0), i.buffers.depth.setLocked(!0);
		let a, o;
		this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), i.buffers.stencil.setTest(!0), i.buffers.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE), i.buffers.stencil.setFunc(r.ALWAYS, a, 4294967295), i.buffers.stencil.setClear(o), i.buffers.stencil.setLocked(!0), e.setRenderTarget(n), this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera), i.buffers.color.setLocked(!1), i.buffers.depth.setLocked(!1), i.buffers.color.setMask(!0), i.buffers.depth.setMask(!0), i.buffers.stencil.setLocked(!1), i.buffers.stencil.setFunc(r.EQUAL, 1, 4294967295), i.buffers.stencil.setOp(r.KEEP, r.KEEP, r.KEEP), i.buffers.stencil.setLocked(!0);
	}
}, It = class extends At {
	constructor() {
		super(), this.needsSwap = !1;
	}
	render(e) {
		e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1);
	}
}, Lt = class {
	constructor(e, t) {
		if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
			let n = e.getSize(new xe());
			this._width = n.width, this._height = n.height, t = new M(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: re }), t.texture.name = "EffectComposer.rt1";
		} else this._width = t.width, this._height = t.height;
		this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Pt(kt), this.copyPass.material.blending = 0, this.timer = new ue();
	}
	swapBuffers() {
		let e = this.readBuffer;
		this.readBuffer = this.writeBuffer, this.writeBuffer = e;
	}
	addPass(e) {
		this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	insertPass(e, t) {
		this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	removePass(e) {
		let t = this.passes.indexOf(e);
		t !== -1 && this.passes.splice(t, 1);
	}
	isLastEnabledPass(e) {
		for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return !1;
		return !0;
	}
	render(e) {
		this.timer.update(), e === void 0 && (e = this.timer.getDelta());
		let t = this.renderer.getRenderTarget(), n = !1;
		for (let t = 0, r = this.passes.length; t < r; t++) {
			let r = this.passes[t];
			if (r.enabled !== !1) {
				if (r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(t), r.render(this.renderer, this.writeBuffer, this.readBuffer, e, n), r.needsSwap) {
					if (n) {
						let t = this.renderer.getContext(), n = this.renderer.state.buffers.stencil;
						n.setFunc(t.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), n.setFunc(t.EQUAL, 1, 4294967295);
					}
					this.swapBuffers();
				}
				Ft !== void 0 && (r instanceof Ft ? n = !0 : r instanceof It && (n = !1));
			}
		}
		this.renderer.setRenderTarget(t);
	}
	reset(e) {
		if (e === void 0) {
			let t = this.renderer.getSize(new xe());
			this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
		}
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
	}
	setSize(e, t) {
		this._width = e, this._height = t;
		let n = this._width * this._pixelRatio, r = this._height * this._pixelRatio;
		this.renderTarget1.setSize(n, r), this.renderTarget2.setSize(n, r);
		for (let e = 0; e < this.passes.length; e++) this.passes[e].setSize(n, r);
	}
	setPixelRatio(e) {
		this._pixelRatio = e, this.setSize(this._width, this._height);
	}
	dispose() {
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
	}
}, Rt = class {
	constructor(e = Math) {
		this.grad3 = [
			[
				1,
				1,
				0
			],
			[
				-1,
				1,
				0
			],
			[
				1,
				-1,
				0
			],
			[
				-1,
				-1,
				0
			],
			[
				1,
				0,
				1
			],
			[
				-1,
				0,
				1
			],
			[
				1,
				0,
				-1
			],
			[
				-1,
				0,
				-1
			],
			[
				0,
				1,
				1
			],
			[
				0,
				-1,
				1
			],
			[
				0,
				1,
				-1
			],
			[
				0,
				-1,
				-1
			]
		], this.grad4 = [
			[
				0,
				1,
				1,
				1
			],
			[
				0,
				1,
				1,
				-1
			],
			[
				0,
				1,
				-1,
				1
			],
			[
				0,
				1,
				-1,
				-1
			],
			[
				0,
				-1,
				1,
				1
			],
			[
				0,
				-1,
				1,
				-1
			],
			[
				0,
				-1,
				-1,
				1
			],
			[
				0,
				-1,
				-1,
				-1
			],
			[
				1,
				0,
				1,
				1
			],
			[
				1,
				0,
				1,
				-1
			],
			[
				1,
				0,
				-1,
				1
			],
			[
				1,
				0,
				-1,
				-1
			],
			[
				-1,
				0,
				1,
				1
			],
			[
				-1,
				0,
				1,
				-1
			],
			[
				-1,
				0,
				-1,
				1
			],
			[
				-1,
				0,
				-1,
				-1
			],
			[
				1,
				1,
				0,
				1
			],
			[
				1,
				1,
				0,
				-1
			],
			[
				1,
				-1,
				0,
				1
			],
			[
				1,
				-1,
				0,
				-1
			],
			[
				-1,
				1,
				0,
				1
			],
			[
				-1,
				1,
				0,
				-1
			],
			[
				-1,
				-1,
				0,
				1
			],
			[
				-1,
				-1,
				0,
				-1
			],
			[
				1,
				1,
				1,
				0
			],
			[
				1,
				1,
				-1,
				0
			],
			[
				1,
				-1,
				1,
				0
			],
			[
				1,
				-1,
				-1,
				0
			],
			[
				-1,
				1,
				1,
				0
			],
			[
				-1,
				1,
				-1,
				0
			],
			[
				-1,
				-1,
				1,
				0
			],
			[
				-1,
				-1,
				-1,
				0
			]
		], this.p = [];
		for (let t = 0; t < 256; t++) this.p[t] = Math.floor(e.random() * 256);
		this.perm = [];
		for (let e = 0; e < 512; e++) this.perm[e] = this.p[e & 255];
		this.simplex = [
			[
				0,
				1,
				2,
				3
			],
			[
				0,
				1,
				3,
				2
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				2,
				3,
				1
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				1,
				2,
				3,
				0
			],
			[
				0,
				2,
				1,
				3
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				3,
				1,
				2
			],
			[
				0,
				3,
				2,
				1
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				1,
				3,
				2,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				1,
				2,
				0,
				3
			],
			[
				0,
				0,
				0,
				0
			],
			[
				1,
				3,
				0,
				2
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				2,
				3,
				0,
				1
			],
			[
				2,
				3,
				1,
				0
			],
			[
				1,
				0,
				2,
				3
			],
			[
				1,
				0,
				3,
				2
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				2,
				0,
				3,
				1
			],
			[
				0,
				0,
				0,
				0
			],
			[
				2,
				1,
				3,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				2,
				0,
				1,
				3
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				3,
				0,
				1,
				2
			],
			[
				3,
				0,
				2,
				1
			],
			[
				0,
				0,
				0,
				0
			],
			[
				3,
				1,
				2,
				0
			],
			[
				2,
				1,
				0,
				3
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				0,
				0,
				0,
				0
			],
			[
				3,
				1,
				0,
				2
			],
			[
				0,
				0,
				0,
				0
			],
			[
				3,
				2,
				0,
				1
			],
			[
				3,
				2,
				1,
				0
			]
		];
	}
	noise(e, t) {
		let n, r, i, a = .5 * (Math.sqrt(3) - 1), o = (e + t) * a, s = Math.floor(e + o), c = Math.floor(t + o), l = (3 - Math.sqrt(3)) / 6, u = (s + c) * l, d = s - u, f = c - u, p = e - d, m = t - f, h, g;
		p > m ? (h = 1, g = 0) : (h = 0, g = 1);
		let _ = p - h + l, v = m - g + l, y = p - 1 + 2 * l, b = m - 1 + 2 * l, x = s & 255, S = c & 255, C = this.perm[x + this.perm[S]] % 12, w = this.perm[x + h + this.perm[S + g]] % 12, T = this.perm[x + 1 + this.perm[S + 1]] % 12, E = .5 - p * p - m * m;
		E < 0 ? n = 0 : (E *= E, n = E * E * this._dot(this.grad3[C], p, m));
		let D = .5 - _ * _ - v * v;
		D < 0 ? r = 0 : (D *= D, r = D * D * this._dot(this.grad3[w], _, v));
		let O = .5 - y * y - b * b;
		return O < 0 ? i = 0 : (O *= O, i = O * O * this._dot(this.grad3[T], y, b)), 70 * (n + r + i);
	}
	noise3d(e, t, n) {
		let r, i, a, o, s = (e + t + n) * (1 / 3), c = Math.floor(e + s), l = Math.floor(t + s), u = Math.floor(n + s), d = 1 / 6, f = (c + l + u) * d, p = c - f, m = l - f, h = u - f, g = e - p, _ = t - m, v = n - h, y, b, x, S, C, w;
		g >= _ ? _ >= v ? (y = 1, b = 0, x = 0, S = 1, C = 1, w = 0) : g >= v ? (y = 1, b = 0, x = 0, S = 1, C = 0, w = 1) : (y = 0, b = 0, x = 1, S = 1, C = 0, w = 1) : _ < v ? (y = 0, b = 0, x = 1, S = 0, C = 1, w = 1) : g < v ? (y = 0, b = 1, x = 0, S = 0, C = 1, w = 1) : (y = 0, b = 1, x = 0, S = 1, C = 1, w = 0);
		let T = g - y + d, E = _ - b + d, D = v - x + d, O = g - S + 2 * d, k = _ - C + 2 * d, A = v - w + 2 * d, j = g - 1 + 3 * d, M = _ - 1 + 3 * d, N = v - 1 + 3 * d, P = c & 255, F = l & 255, I = u & 255, L = this.perm[P + this.perm[F + this.perm[I]]] % 12, ee = this.perm[P + y + this.perm[F + b + this.perm[I + x]]] % 12, R = this.perm[P + S + this.perm[F + C + this.perm[I + w]]] % 12, z = this.perm[P + 1 + this.perm[F + 1 + this.perm[I + 1]]] % 12, te = .6 - g * g - _ * _ - v * v;
		te < 0 ? r = 0 : (te *= te, r = te * te * this._dot3(this.grad3[L], g, _, v));
		let B = .6 - T * T - E * E - D * D;
		B < 0 ? i = 0 : (B *= B, i = B * B * this._dot3(this.grad3[ee], T, E, D));
		let V = .6 - O * O - k * k - A * A;
		V < 0 ? a = 0 : (V *= V, a = V * V * this._dot3(this.grad3[R], O, k, A));
		let ne = .6 - j * j - M * M - N * N;
		return ne < 0 ? o = 0 : (ne *= ne, o = ne * ne * this._dot3(this.grad3[z], j, M, N)), 32 * (r + i + a + o);
	}
	noise4d(e, t, n, r) {
		let i = this.grad4, a = this.simplex, o = this.perm, s = (Math.sqrt(5) - 1) / 4, c = (5 - Math.sqrt(5)) / 20, l, u, d, f, p, m = (e + t + n + r) * s, h = Math.floor(e + m), g = Math.floor(t + m), _ = Math.floor(n + m), v = Math.floor(r + m), y = (h + g + _ + v) * c, b = h - y, x = g - y, S = _ - y, C = v - y, w = e - b, T = t - x, E = n - S, D = r - C, O = w > T ? 32 : 0, k = w > E ? 16 : 0, A = T > E ? 8 : 0, j = w > D ? 4 : 0, M = T > D ? 2 : 0, N = +(E > D), P = O + k + A + j + M + N, F = +(a[P][0] >= 3), I = +(a[P][1] >= 3), L = +(a[P][2] >= 3), ee = +(a[P][3] >= 3), R = +(a[P][0] >= 2), z = +(a[P][1] >= 2), te = +(a[P][2] >= 2), B = +(a[P][3] >= 2), V = +(a[P][0] >= 1), ne = +(a[P][1] >= 1), re = +(a[P][2] >= 1), H = +(a[P][3] >= 1), ie = w - F + c, ae = T - I + c, U = E - L + c, oe = D - ee + c, se = w - R + 2 * c, ce = T - z + 2 * c, le = E - te + 2 * c, ue = D - B + 2 * c, de = w - V + 3 * c, fe = T - ne + 3 * c, pe = E - re + 3 * c, me = D - H + 3 * c, he = w - 1 + 4 * c, ge = T - 1 + 4 * c, _e = E - 1 + 4 * c, ve = D - 1 + 4 * c, ye = h & 255, be = g & 255, xe = _ & 255, Se = v & 255, Ce = o[ye + o[be + o[xe + o[Se]]]] % 32, we = o[ye + F + o[be + I + o[xe + L + o[Se + ee]]]] % 32, W = o[ye + R + o[be + z + o[xe + te + o[Se + B]]]] % 32, Te = o[ye + V + o[be + ne + o[xe + re + o[Se + H]]]] % 32, Ee = o[ye + 1 + o[be + 1 + o[xe + 1 + o[Se + 1]]]] % 32, De = .6 - w * w - T * T - E * E - D * D;
		De < 0 ? l = 0 : (De *= De, l = De * De * this._dot4(i[Ce], w, T, E, D));
		let Oe = .6 - ie * ie - ae * ae - U * U - oe * oe;
		Oe < 0 ? u = 0 : (Oe *= Oe, u = Oe * Oe * this._dot4(i[we], ie, ae, U, oe));
		let ke = .6 - se * se - ce * ce - le * le - ue * ue;
		ke < 0 ? d = 0 : (ke *= ke, d = ke * ke * this._dot4(i[W], se, ce, le, ue));
		let G = .6 - de * de - fe * fe - pe * pe - me * me;
		G < 0 ? f = 0 : (G *= G, f = G * G * this._dot4(i[Te], de, fe, pe, me));
		let Ae = .6 - he * he - ge * ge - _e * _e - ve * ve;
		return Ae < 0 ? p = 0 : (Ae *= Ae, p = Ae * Ae * this._dot4(i[Ee], he, ge, _e, ve)), 27 * (l + u + d + f + p);
	}
	_dot(e, t, n) {
		return e[0] * t + e[1] * n;
	}
	_dot3(e, t, n, r) {
		return e[0] * t + e[1] * n + e[2] * r;
	}
	_dot4(e, t, n, r, i) {
		return e[0] * t + e[1] * n + e[2] * r + e[3] * i;
	}
}, Q = {
	name: "SSAOShader",
	defines: {
		PERSPECTIVE_CAMERA: 1,
		KERNEL_SIZE: 32
	},
	uniforms: {
		tNormal: { value: null },
		tDepth: { value: null },
		tNoise: { value: null },
		kernel: { value: null },
		cameraNear: { value: null },
		cameraFar: { value: null },
		resolution: { value: new xe() },
		cameraProjectionMatrix: { value: new Te() },
		cameraInverseProjectionMatrix: { value: new Te() },
		kernelRadius: { value: 8 },
		minDistance: { value: .005 },
		maxDistance: { value: .05 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n		uniform highp sampler2D tNormal;\n		uniform highp sampler2D tDepth;\n		uniform sampler2D tNoise;\n\n		uniform vec3 kernel[ KERNEL_SIZE ];\n\n		uniform vec2 resolution;\n\n		uniform float cameraNear;\n		uniform float cameraFar;\n		uniform mat4 cameraProjectionMatrix;\n		uniform mat4 cameraInverseProjectionMatrix;\n\n		uniform float kernelRadius;\n		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference\n		uniform float maxDistance; // avoid the influence of fragments which are too far away\n\n		varying vec2 vUv;\n\n		#include <packing>\n\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n\n			const float depthThreshold = 0.0;\n\n		#else\n\n			const float depthThreshold = 1.0;\n\n		#endif\n\n		float getDepth( const in vec2 screenPosition ) {\n\n			return texture2D( tDepth, screenPosition ).x;\n\n		}\n\n		float getLinearDepth( const in vec2 screenPosition ) {\n\n			#if PERSPECTIVE_CAMERA == 1\n\n				float fragCoordZ = texture2D( tDepth, screenPosition ).x;\n				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );\n				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );\n\n			#else\n\n				return texture2D( tDepth, screenPosition ).x;\n\n			#endif\n\n		}\n\n		float getViewZ( const in float depth ) {\n\n			#if PERSPECTIVE_CAMERA == 1\n\n				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );\n\n			#else\n\n				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );\n\n			#endif\n\n		}\n\n		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {\n\n			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];\n\n			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );\n\n			clipPosition *= clipW; // unprojection.\n\n			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;\n\n		}\n\n		vec3 getViewNormal( const in vec2 screenPosition ) {\n\n			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );\n\n		}\n\n		void main() {\n\n			float depth = getDepth( vUv );\n\n			if ( depth == depthThreshold ) {\n\n				gl_FragColor = vec4( 1.0 ); // don't influence background\n\n			} else {\n\n				float viewZ = getViewZ( depth );\n\n				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );\n				vec3 viewNormal = getViewNormal( vUv );\n\n				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );\n				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );\n\n				// compute matrix used to reorient a kernel vector\n\n				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );\n				vec3 bitangent = cross( viewNormal, tangent );\n				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );\n\n				float occlusion = 0.0;\n\n				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {\n\n					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space\n					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point\n\n					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC\n					samplePointNDC /= samplePointNDC.w;\n\n					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates\n\n					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture\n					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value\n					float delta = sampleDepth - realDepth;\n\n					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion\n\n						occlusion += 1.0;\n\n					}\n\n				}\n\n				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );\n\n				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );\n\n			}\n\n		}"
}, zt = {
	name: "SSAODepthShader",
	defines: { PERSPECTIVE_CAMERA: 1 },
	uniforms: {
		tDepth: { value: null },
		cameraNear: { value: null },
		cameraFar: { value: null }
	},
	vertexShader: "varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "uniform sampler2D tDepth;\n\n		uniform float cameraNear;\n		uniform float cameraFar;\n\n		varying vec2 vUv;\n\n		#include <packing>\n\n		float getLinearDepth( const in vec2 screenPosition ) {\n\n			#if PERSPECTIVE_CAMERA == 1\n\n				float fragCoordZ = texture2D( tDepth, screenPosition ).x;\n				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );\n				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );\n\n			#else\n\n				return texture2D( tDepth, screenPosition ).x;\n\n			#endif\n\n		}\n\n		void main() {\n\n			float depth = getLinearDepth( vUv );\n			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );\n\n		}"
}, Bt = {
	name: "SSAOBlurShader",
	uniforms: {
		tDiffuse: { value: null },
		resolution: { value: new xe() }
	},
	vertexShader: "varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "uniform sampler2D tDiffuse;\n\n		uniform vec2 resolution;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec2 texelSize = ( 1.0 / resolution );\n			float result = 0.0;\n\n			for ( int i = - 2; i <= 2; i ++ ) {\n\n				for ( int j = - 2; j <= 2; j ++ ) {\n\n					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;\n					result += texture2D( tDiffuse, vUv + offset ).r;\n\n				}\n\n			}\n\n			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );\n\n		}"
}, Vt = class e extends At {
	constructor(e, t, n = 512, r = 512, i = 32) {
		super(), this.width = n, this.height = r, this.clear = !0, this.needsSwap = !1, this.camera = t, this.scene = e, this.kernelRadius = 8, this.kernel = [], this.noiseTexture = null, this.output = 0, this.minDistance = .005, this.maxDistance = .1, this._visibilityCache = [], this._generateSampleKernel(i), this._generateRandomKernelRotations();
		let a = new y();
		a.format = Ce, a.type = O, this.normalRenderTarget = new M(this.width, this.height, {
			minFilter: s,
			magFilter: s,
			type: re,
			depthTexture: a
		}), this.ssaoRenderTarget = new M(this.width, this.height, { type: re }), this.blurRenderTarget = this.ssaoRenderTarget.clone(), this.ssaoMaterial = new N({
			defines: Object.assign({}, Q.defines),
			uniforms: z.clone(Q.uniforms),
			vertexShader: Q.vertexShader,
			fragmentShader: Q.fragmentShader,
			blending: 0
		}), this.ssaoMaterial.defines.KERNEL_SIZE = i, this.ssaoMaterial.uniforms.tNormal.value = this.normalRenderTarget.texture, this.ssaoMaterial.uniforms.tDepth.value = this.normalRenderTarget.depthTexture, this.ssaoMaterial.uniforms.tNoise.value = this.noiseTexture, this.ssaoMaterial.uniforms.kernel.value = this.kernel, this.ssaoMaterial.uniforms.cameraNear.value = this.camera.near, this.ssaoMaterial.uniforms.cameraFar.value = this.camera.far, this.ssaoMaterial.uniforms.resolution.value.set(this.width, this.height), this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix), this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse), this.normalMaterial = new x(), this.normalMaterial.blending = 0, this.blurMaterial = new N({
			defines: Object.assign({}, Bt.defines),
			uniforms: z.clone(Bt.uniforms),
			vertexShader: Bt.vertexShader,
			fragmentShader: Bt.fragmentShader
		}), this.blurMaterial.uniforms.tDiffuse.value = this.ssaoRenderTarget.texture, this.blurMaterial.uniforms.resolution.value.set(this.width, this.height), this.depthRenderMaterial = new N({
			defines: Object.assign({}, zt.defines),
			uniforms: z.clone(zt.uniforms),
			vertexShader: zt.vertexShader,
			fragmentShader: zt.fragmentShader,
			blending: 0
		}), this.depthRenderMaterial.uniforms.tDepth.value = this.normalRenderTarget.depthTexture, this.depthRenderMaterial.uniforms.cameraNear.value = this.camera.near, this.depthRenderMaterial.uniforms.cameraFar.value = this.camera.far, this.copyMaterial = new N({
			uniforms: z.clone(kt.uniforms),
			vertexShader: kt.vertexShader,
			fragmentShader: kt.fragmentShader,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1,
			blendSrc: 208,
			blendDst: 200,
			blendEquation: 100,
			blendSrcAlpha: 206,
			blendDstAlpha: 200,
			blendEquationAlpha: 100
		}), this._fsQuad = new Nt(null), this._originalClearColor = new R();
	}
	dispose() {
		this.normalRenderTarget.dispose(), this.ssaoRenderTarget.dispose(), this.blurRenderTarget.dispose(), this.normalMaterial.dispose(), this.blurMaterial.dispose(), this.copyMaterial.dispose(), this.depthRenderMaterial.dispose(), this._fsQuad.dispose();
	}
	render(t, n, r) {
		switch (this._overrideVisibility(), this._renderOverride(t, this.normalMaterial, this.normalRenderTarget, 7829503, 1), this._restoreVisibility(), this.ssaoMaterial.uniforms.kernelRadius.value = this.kernelRadius, this.ssaoMaterial.uniforms.minDistance.value = this.minDistance, this.ssaoMaterial.uniforms.maxDistance.value = this.maxDistance, this._renderPass(t, this.ssaoMaterial, this.ssaoRenderTarget), this._renderPass(t, this.blurMaterial, this.blurRenderTarget), this.output) {
			case e.OUTPUT.SSAO:
				this.copyMaterial.uniforms.tDiffuse.value = this.ssaoRenderTarget.texture, this.copyMaterial.blending = 0, this._renderPass(t, this.copyMaterial, this.renderToScreen ? null : r);
				break;
			case e.OUTPUT.Blur:
				this.copyMaterial.uniforms.tDiffuse.value = this.blurRenderTarget.texture, this.copyMaterial.blending = 0, this._renderPass(t, this.copyMaterial, this.renderToScreen ? null : r);
				break;
			case e.OUTPUT.Depth:
				this._renderPass(t, this.depthRenderMaterial, this.renderToScreen ? null : r);
				break;
			case e.OUTPUT.Normal:
				this.copyMaterial.uniforms.tDiffuse.value = this.normalRenderTarget.texture, this.copyMaterial.blending = 0, this._renderPass(t, this.copyMaterial, this.renderToScreen ? null : r);
				break;
			case e.OUTPUT.Default:
				this.copyMaterial.uniforms.tDiffuse.value = this.blurRenderTarget.texture, this.copyMaterial.blending = 5, this._renderPass(t, this.copyMaterial, this.renderToScreen ? null : r);
				break;
			default: console.warn("THREE.SSAOPass: Unknown output type.");
		}
	}
	setSize(e, t) {
		this.width = e, this.height = t, this.ssaoRenderTarget.setSize(e, t), this.normalRenderTarget.setSize(e, t), this.blurRenderTarget.setSize(e, t), this.ssaoMaterial.uniforms.resolution.value.set(e, t), this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix), this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse), this.blurMaterial.uniforms.resolution.value.set(e, t);
	}
	_renderPass(e, t, n, r, i) {
		e.getClearColor(this._originalClearColor);
		let a = e.getClearAlpha(), o = e.autoClear;
		e.setRenderTarget(n), e.autoClear = !1, r != null && (e.setClearColor(r), e.setClearAlpha(i || 0), e.clear()), this._fsQuad.material = t, this._fsQuad.render(e), e.autoClear = o, e.setClearColor(this._originalClearColor), e.setClearAlpha(a);
	}
	_renderOverride(e, t, n, r, i) {
		e.getClearColor(this._originalClearColor);
		let a = e.getClearAlpha(), o = e.autoClear;
		e.setRenderTarget(n), e.autoClear = !1, r = t.clearColor || r, i = t.clearAlpha || i, r != null && (e.setClearColor(r), e.setClearAlpha(i || 0), e.clear()), this.scene.overrideMaterial = t, e.render(this.scene, this.camera), this.scene.overrideMaterial = null, e.autoClear = o, e.setClearColor(this._originalClearColor), e.setClearAlpha(a);
	}
	_generateSampleKernel(e) {
		let t = this.kernel;
		for (let n = 0; n < e; n++) {
			let r = new W();
			r.x = Math.random() * 2 - 1, r.y = Math.random() * 2 - 1, r.z = Math.random(), r.normalize();
			let i = n / e;
			i = v.lerp(.1, 1, i * i), r.multiplyScalar(i), t.push(r);
		}
	}
	_generateRandomKernelRotations() {
		let e = new Rt(), t = new Float32Array(16);
		for (let n = 0; n < 16; n++) {
			let r = Math.random() * 2 - 1, i = Math.random() * 2 - 1;
			t[n] = e.noise3d(r, i, 0);
		}
		this.noiseTexture = new j(t, 4, 4, se, i), this.noiseTexture.wrapS = pe, this.noiseTexture.wrapT = pe, this.noiseTexture.needsUpdate = !0;
	}
	_overrideVisibility() {
		let e = this.scene, t = this._visibilityCache;
		e.traverse(function(e) {
			(e.isPoints || e.isLine || e.isLine2) && e.visible && (e.visible = !1, t.push(e));
		});
	}
	_restoreVisibility() {
		let e = this._visibilityCache;
		for (let t = 0; t < e.length; t++) e[t].visible = !0;
		e.length = 0;
	}
};
Vt.OUTPUT = {
	Default: 0,
	SSAO: 1,
	Blur: 2,
	Depth: 3,
	Normal: 4
};
//#endregion
//#region node_modules/three/examples/jsm/postprocessing/RenderPass.js
var Ht = class extends At {
	constructor(e, t, n = null, r = null, i = null) {
		super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = r, this.clearAlpha = i, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this.isRenderPass = !0, this._oldClearColor = new R();
	}
	render(e, t, n) {
		let r = e.autoClear;
		e.autoClear = !1;
		let i, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (i = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)), this.clearDepth == 1 && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor), this.clearAlpha !== null && e.setClearAlpha(i), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = r;
	}
}, Ut = {
	name: "OutputShader",
	uniforms: {
		tDiffuse: { value: null },
		toneMappingExposure: { value: 1 }
	},
	vertexShader: "\n		precision highp float;\n\n		uniform mat4 modelViewMatrix;\n		uniform mat4 projectionMatrix;\n\n		attribute vec3 position;\n		attribute vec2 uv;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		precision highp float;\n\n		uniform sampler2D tDiffuse;\n\n		#include <tonemapping_pars_fragment>\n		#include <colorspace_pars_fragment>\n\n		varying vec2 vUv;\n\n		void main() {\n\n			gl_FragColor = texture2D( tDiffuse, vUv );\n\n			// tone mapping\n\n			#ifdef LINEAR_TONE_MAPPING\n\n				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n\n			#elif defined( REINHARD_TONE_MAPPING )\n\n				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CINEON_TONE_MAPPING )\n\n				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n\n			#elif defined( ACES_FILMIC_TONE_MAPPING )\n\n				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n\n			#elif defined( AGX_TONE_MAPPING )\n\n				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n\n			#elif defined( NEUTRAL_TONE_MAPPING )\n\n				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CUSTOM_TONE_MAPPING )\n\n				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );\n\n			#endif\n\n			// color space\n\n			#ifdef SRGB_TRANSFER\n\n				gl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n			#endif\n\n		}"
}, Wt = class extends At {
	constructor() {
		super(), this.isOutputPass = !0, this.uniforms = z.clone(Ut.uniforms), this.material = new I({
			name: Ut.name,
			uniforms: this.uniforms,
			vertexShader: Ut.vertexShader,
			fragmentShader: Ut.fragmentShader
		}), this._fsQuad = new Nt(this.material), this._outputColorSpace = null, this._toneMapping = null;
	}
	render(e, t, n) {
		this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace, this._toneMapping = e.toneMapping, this.material.defines = {}, D.getTransfer(this._outputColorSpace) === "srgb" && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === 1 ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === 2 ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === 3 ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === 4 ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === 6 ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === 7 ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === 5 && (this.material.defines.CUSTOM_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this._fsQuad.dispose();
	}
};
//#endregion
//#region node_modules/gsap/gsap-core.js
function Gt(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Kt(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
var qt = {
	autoSleep: 120,
	force3D: "auto",
	nullTargetWarn: 1,
	units: { lineHeight: "" }
}, Jt = {
	duration: .5,
	overwrite: !1,
	delay: 0
}, Yt, Xt, Zt, Qt = 1e8, $t = 1 / Qt, en = Math.PI * 2, tn = en / 4, nn = 0, rn = Math.sqrt, an = Math.cos, on = Math.sin, sn = function(e) {
	return typeof e == "string";
}, cn = function(e) {
	return typeof e == "function";
}, ln = function(e) {
	return typeof e == "number";
}, un = function(e) {
	return e === void 0;
}, dn = function(e) {
	return typeof e == "object";
}, fn = function(e) {
	return e !== !1;
}, pn = function() {
	return typeof window < "u";
}, mn = function(e) {
	return cn(e) || sn(e);
}, hn = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {}, gn = Array.isArray, _n = /random\([^)]+\)/g, vn = /,\s*/g, yn = /(?:-?\.?\d|\.)+/gi, bn = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, xn = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Sn = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, Cn = /[+-]=-?[.\d]+/, wn = /[^,'"\[\]\s]+/gi, Tn = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, En, Dn, On, kn, An = {}, jn = {}, Mn, Nn = function(e) {
	return (jn = dr(e, An)) && ka;
}, Pn = function(e, t) {
	return console.warn("Invalid property", e, "set to", t, "Missing plugin? gsap.registerPlugin()");
}, Fn = function(e, t) {
	return !t && console.warn(e);
}, In = function(e, t) {
	return e && (An[e] = t) && jn && (jn[e] = t) || An;
}, Ln = function() {
	return 0;
}, Rn = {
	suppressEvents: !0,
	isStart: !0,
	kill: !1
}, zn = {
	suppressEvents: !0,
	kill: !1
}, Bn = { suppressEvents: !0 }, Vn = {}, Hn = [], Un = {}, Wn, Gn = {}, Kn = {}, qn = 30, Jn = [], Yn = "", Xn = function(e) {
	var t = e[0], n, r;
	if (dn(t) || cn(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
		for (r = Jn.length; r-- && !Jn[r].targetTest(t););
		n = Jn[r];
	}
	for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new zi(e[r], n))) || e.splice(r, 1);
	return e;
}, Zn = function(e) {
	return e._gsap || Xn(Jr(e))[0]._gsap;
}, Qn = function(e, t, n) {
	return (n = e[t]) && cn(n) ? e[t]() : un(n) && e.getAttribute && e.getAttribute(t) || n;
}, $n = function(e, t) {
	return (e = e.split(",")).forEach(t) || e;
}, er = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
}, tr = function(e) {
	return Math.round(e * 1e7) / 1e7 || 0;
}, nr = function(e, t) {
	var n = t.charAt(0), r = parseFloat(t.substr(2));
	return e = parseFloat(e), n === "+" ? e + r : n === "-" ? e - r : n === "*" ? e * r : e / r;
}, rr = function(e, t) {
	for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
	return r < n;
}, ir = function() {
	var e = Hn.length, t = Hn.slice(0), n, r;
	for (Un = {}, Hn.length = 0, n = 0; n < e; n++) r = t[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, ar = function(e) {
	return !!(e._initted || e._startAt || e.add);
}, or = function(e, t, n, r) {
	Hn.length && !Xt && ir(), e.render(t, n, r || !!(Xt && t < 0 && ar(e))), Hn.length && !Xt && ir();
}, sr = function(e) {
	var t = parseFloat(e);
	return (t || t === 0) && (e + "").match(wn).length < 2 ? t : sn(e) ? e.trim() : e;
}, cr = function(e) {
	return e;
}, lr = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
}, ur = function(e) {
	return function(t, n) {
		for (var r in n) r in t || r === "duration" && e || r === "ease" || (t[r] = n[r]);
	};
}, dr = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, fr = function e(t, n) {
	for (var r in n) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (t[r] = dn(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
	return t;
}, pr = function(e, t) {
	var n = {}, r;
	for (r in e) r in t || (n[r] = e[r]);
	return n;
}, mr = function(e) {
	var t = e.parent || En, n = e.keyframes ? ur(gn(e.keyframes)) : lr;
	if (fn(e.inherit)) for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
	return e;
}, hr = function(e, t) {
	for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
	return n < 0;
}, gr = function(e, t, n, r, i) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var a = e[r], o;
	if (i) for (o = t[i]; a && a[i] > o;) a = a._prev;
	return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t;
}, _r = function(e, t, n, r) {
	n === void 0 && (n = "_first"), r === void 0 && (r = "_last");
	var i = t._prev, a = t._next;
	i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null;
}, vr = function(e, t) {
	e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
}, yr = function(e, t) {
	if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n;) n._dirty = 1, n = n.parent;
	return e;
}, br = function(e) {
	for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
	return e;
}, xr = function(e, t, n, r) {
	return e._startAt && (Xt ? e._startAt.revert(zn) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
}, Sr = function e(t) {
	return !t || t._ts && e(t.parent);
}, Cr = function(e) {
	return e._repeat ? wr(e._tTime, e = e.duration() + e._rDelay) * e : 0;
}, wr = function(e, t) {
	var n = Math.floor(e = tr(e / t));
	return e && n === e ? n - 1 : n;
}, Tr = function(e, t) {
	return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
}, Er = function(e) {
	return e._end = tr(e._start + (e._tDur / Math.abs(e._ts || e._rts || $t) || 0));
}, Dr = function(e, t) {
	var n = e._dp;
	return n && n.smoothChildTiming && e._ts && (e._start = tr(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), Er(e), n._dirty || yr(n, e)), e;
}, Or = function(e, t) {
	var n;
	if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = Tr(e.rawTime(), t), (!t._dur || Hr(0, t.totalDuration(), n) - t._tTime > $t) && t.render(n, !0)), yr(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
		if (e._dur < e.duration()) for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
		e._zTime = -$t;
	}
}, kr = function(e, t, n, r) {
	return t.parent && vr(t), t._start = tr((ln(n) ? n : n || e !== En ? zr(e, n, t) : e._time) + t._delay), t._end = tr(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), gr(e, t, "_first", "_last", e._sort ? "_start" : 0), Nr(t) || (e._recent = t), r || Or(e, t), e._ts < 0 && Dr(e, e._tTime), e;
}, Ar = function(e, t) {
	return (An.ScrollTrigger || Pn("scrollTrigger", t)) && An.ScrollTrigger.create(t, e);
}, jr = function(e, t, n, r, i) {
	if (Ji(e, t, i), !e._initted) return 1;
	if (!n && e._pt && !Xt && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && Wn !== Ei.frame) return Hn.push(e), e._lazy = [i, r], 1;
}, Mr = function e(t) {
	var n = t.parent;
	return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
}, Nr = function(e) {
	var t = e.data;
	return t === "isFromStart" || t === "isStart";
}, Pr = function(e, t, n, r) {
	var i = e.ratio, a = t < 0 || !t && (!e._start && Mr(e) && !(!e._initted && Nr(e)) || (e._ts < 0 || e._dp._ts < 0) && !Nr(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
	if (o && e._repeat && (s = Hr(0, e._tDur, t), l = wr(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== wr(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || Xt || r || e._zTime === $t || !t && e._zTime) {
		if (!e._initted && jr(e, t, r, n, s)) return;
		for (u = e._zTime, e._zTime = t || (n ? $t : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
		t < 0 && xr(e, t, n, !0), e._onUpdate && !n && di(e, "onUpdate"), s && e._repeat && !n && e.parent && di(e, "onRepeat"), (t >= e._tDur || t < 0) && e.ratio === a && (a && vr(e, 1), !n && !Xt && (di(e, a ? "onComplete" : "onReverseComplete", !0), e._prom && e._prom()));
	} else e._zTime ||= t;
}, Fr = function(e, t, n) {
	var r;
	if (n > t) for (r = e._first; r && r._start <= n;) {
		if (r.data === "isPause" && r._start > t) return r;
		r = r._next;
	}
	else for (r = e._last; r && r._start >= n;) {
		if (r.data === "isPause" && r._start < t) return r;
		r = r._prev;
	}
}, Ir = function(e, t, n, r) {
	var i = e._repeat, a = tr(t) || 0, o = e._tTime / e._tDur;
	return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : tr(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && Dr(e, e._tTime = e._tDur * o), e.parent && Er(e), n || yr(e.parent, e), e;
}, Lr = function(e) {
	return e instanceof Vi ? yr(e) : Ir(e, e._dur);
}, Rr = {
	_start: 0,
	endTime: Ln,
	totalDuration: Ln
}, zr = function e(t, n, r) {
	var i = t.labels, a = t._recent || Rr, o = t.duration() >= Qt ? a.endTime(!1) : t._dur, s, c, l;
	return sn(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === "%", s = n.indexOf("="), c === "<" || c === ">" ? (s >= 0 && (n = n.replace(/=/, "")), (c === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (gn(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n;
}, Br = function(e, t, n) {
	var r = ln(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
	if (r && (a.duration = t[1]), a.parent = n, e) {
		for (o = a, s = n; s && !("immediateRender" in o);) o = s.vars.defaults || {}, s = fn(s.vars.inherit) && s.parent;
		a.immediateRender = fn(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1];
	}
	return new ta(t[0], a, t[i + 1]);
}, Vr = function(e, t) {
	return e || e === 0 ? t(e) : t;
}, Hr = function(e, t, n) {
	return n < e ? e : n > t ? t : n;
}, Ur = function(e, t) {
	return !sn(e) || !(t = Tn.exec(e)) ? "" : t[1];
}, Wr = function(e, t, n) {
	return Vr(n, function(n) {
		return Hr(e, t, n);
	});
}, Gr = [].slice, Kr = function(e, t) {
	return e && dn(e) && "length" in e && (!t && !e.length || e.length - 1 in e && dn(e[0])) && !e.nodeType && e !== Dn;
}, qr = function(e, t, n) {
	return n === void 0 && (n = []), e.forEach(function(e) {
		var r;
		return sn(e) && !t || Kr(e, 1) ? (r = n).push.apply(r, Jr(e)) : n.push(e);
	}) || n;
}, Jr = function(e, t, n) {
	return Zt && !t && Zt.selector ? Zt.selector(e) : sn(e) && !n && (On || !Di()) ? Gr.call((t || kn).querySelectorAll(e), 0) : gn(e) ? qr(e, n) : Kr(e) ? Gr.call(e, 0) : e ? [e] : [];
}, Yr = function(e) {
	return e = Jr(e)[0] || Fn("Invalid scope") || {}, function(t) {
		var n = e.current || e.nativeElement || e;
		return Jr(t, n.querySelectorAll ? n : n === e ? Fn("Invalid scope") || kn.createElement("div") : e);
	};
}, Xr = function(e) {
	return e.sort(function() {
		return .5 - Math.random();
	});
}, Zr = function(e) {
	if (cn(e)) return e;
	var t = dn(e) ? e : { each: e }, n = Pi(t.ease), r = t.from || 0, i = parseFloat(t.base) || 0, a = {}, o = r > 0 && r < 1, s = isNaN(r) || o, c = t.axis, l = r, u = r;
	return sn(r) ? l = u = {
		center: .5,
		edges: .5,
		end: 1
	}[r] || 0 : !o && s && (l = r[0], u = r[1]), function(e, o, d) {
		var f = (d || t).length, p = a[f], m, h, g, _, v, y, b, x, S;
		if (!p) {
			if (S = t.grid === "auto" ? 0 : (t.grid || [1, Qt])[1], !S) {
				for (b = -Qt; b < (b = d[S++].getBoundingClientRect().left) && S < f;);
				S < f && S--;
			}
			for (p = a[f] = [], m = s ? Math.min(S, f) * l - .5 : r % S, h = S === Qt ? 0 : s ? f * u / S - .5 : r / S | 0, b = 0, x = Qt, y = 0; y < f; y++) g = y % S - m, _ = h - (y / S | 0), p[y] = v = c ? Math.abs(c === "y" ? _ : g) : rn(g * g + _ * _), v > b && (b = v), v < x && (x = v);
			r === "random" && Xr(p), p.max = b - x, p.min = x, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (S > f ? f - 1 : c ? c === "y" ? f / S : S : Math.max(S, f / S)) || 0) * (r === "edges" ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = Ur(t.amount || t.each) || 0, n = n && f < 0 ? Ni(n) : n;
		}
		return f = (p[e] - p.min) / p.max || 0, tr(p.b + (n ? n(f) : f) * p.v) + p.u;
	};
}, Qr = function(e) {
	var t = 10 ** ((e + "").split(".")[1] || "").length;
	return function(n) {
		var r = tr(Math.round(parseFloat(n) / e) * e * t);
		return (r - r % 1) / t + (ln(n) ? 0 : Ur(n));
	};
}, $r = function(e, t) {
	var n = gn(e), r, i;
	return !n && dn(e) && (r = n = e.radius || Qt, e.values ? (e = Jr(e.values), (i = !ln(e[0])) && (r *= r)) : e = Qr(e.increment)), Vr(t, n ? cn(e) ? function(t) {
		return i = e(t), Math.abs(i - t) <= r ? i : t;
	} : function(t) {
		for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = Qt, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
		return s = !r || o <= r ? e[s] : t, i || s === t || ln(t) ? s : s + Ur(t);
	} : Qr(e));
}, ei = function(e, t, n, r) {
	return Vr(gn(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
		return gn(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + "").length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r;
	});
}, ti = function() {
	var e = [...arguments];
	return function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
}, ni = function(e, t) {
	return function(n) {
		return e(parseFloat(n)) + (t || Ur(n));
	};
}, ri = function(e, t, n) {
	return ci(e, t, 0, 1, n);
}, ii = function(e, t, n) {
	return Vr(n, function(n) {
		return e[~~t(n)];
	});
}, ai = function e(t, n, r) {
	var i = n - t;
	return gn(t) ? ii(t, e(0, t.length), n) : Vr(r, function(e) {
		return (i + (e - t) % i) % i + t;
	});
}, oi = function e(t, n, r) {
	var i = n - t, a = i * 2;
	return gn(t) ? ii(t, e(0, t.length - 1), n) : Vr(r, function(e) {
		return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e);
	});
}, si = function(e) {
	return e.replace(_n, function(e) {
		var t = e.indexOf("[") + 1, n = e.substring(t || 7, t ? e.indexOf("]") : e.length - 1).split(vn);
		return ei(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
	});
}, ci = function(e, t, n, r, i) {
	var a = t - e, o = r - n;
	return Vr(i, function(t) {
		return n + ((t - e) / a * o || 0);
	});
}, li = function e(t, n, r, i) {
	var a = isNaN(t + n) ? 0 : function(e) {
		return (1 - e) * t + e * n;
	};
	if (!a) {
		var o = sn(t), s = {}, c, l, u, d, f;
		if (r === !0 && (i = 1) && (r = null), o) t = { p: t }, n = { p: n };
		else if (gn(t) && !gn(n)) {
			for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
			d--, a = function(e) {
				e *= d;
				var t = Math.min(f, ~~e);
				return u[t](e - t);
			}, r = n;
		} else i || (t = dr(gn(t) ? [] : {}, t));
		if (!u) {
			for (c in n) Ui.call(s, t, c, "get", n[c]);
			a = function(e) {
				return ua(e, s) || (o ? t.p : t);
			};
		}
	}
	return Vr(r, a);
}, ui = function(e, t, n) {
	var r = e.labels, i = Qt, a, o, s;
	for (a in r) o = r[a] - t, o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
	return s;
}, di = function(e, t, n) {
	var r = e.vars, i = r[t], a = Zt, o = e._ctx, s, c, l;
	if (i) return s = r[t + "Params"], c = r.callbackScope || e, n && Hn.length && ir(), o && (Zt = o), l = s ? i.apply(c, s) : i.call(c), Zt = a, l;
}, fi = function(e) {
	return vr(e), e.scrollTrigger && e.scrollTrigger.kill(!!Xt), e.progress() < 1 && di(e, "onInterrupt"), e;
}, pi, mi = [], hi = function(e) {
	if (e) if (e = !e.name && e.default || e, pn() || e.headless) {
		var t = e.name, n = cn(e), r = t && !n && e.init ? function() {
			this._props = [];
		} : e, i = {
			init: Ln,
			render: ua,
			add: Ui,
			kill: fa,
			modifier: da,
			rawVars: 0
		}, a = {
			targetTest: 0,
			get: 0,
			getSetter: oa,
			aliases: {},
			register: 0
		};
		if (Di(), e !== r) {
			if (Gn[t]) return;
			lr(r, lr(pr(e, i), a)), dr(r.prototype, dr(i, pr(e, a))), Gn[r.prop = t] = r, e.targetTest && (Jn.push(r), Vn[t] = 1), t = (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin";
		}
		In(t, r), e.register && e.register(ka, r, ha);
	} else mi.push(e);
}, gi = 255, _i = {
	aqua: [
		0,
		gi,
		gi
	],
	lime: [
		0,
		gi,
		0
	],
	silver: [
		192,
		192,
		192
	],
	black: [
		0,
		0,
		0
	],
	maroon: [
		128,
		0,
		0
	],
	teal: [
		0,
		128,
		128
	],
	blue: [
		0,
		0,
		gi
	],
	navy: [
		0,
		0,
		128
	],
	white: [
		gi,
		gi,
		gi
	],
	olive: [
		128,
		128,
		0
	],
	yellow: [
		gi,
		gi,
		0
	],
	orange: [
		gi,
		165,
		0
	],
	gray: [
		128,
		128,
		128
	],
	purple: [
		128,
		0,
		128
	],
	green: [
		0,
		128,
		0
	],
	red: [
		gi,
		0,
		0
	],
	pink: [
		gi,
		192,
		203
	],
	cyan: [
		0,
		gi,
		gi
	],
	transparent: [
		gi,
		gi,
		gi,
		0
	]
}, vi = function(e, t, n) {
	return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * gi + .5 | 0;
}, yi = function(e, t, n) {
	var r = e ? ln(e) ? [
		e >> 16,
		e >> 8 & gi,
		e & gi
	] : 0 : _i.black, i, a, o, s, c, l, u, d, f, p;
	if (!r) {
		if (e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), _i[e]) r = _i[e];
		else if (e.charAt(0) === "#") {
			if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = "#" + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : "")), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [
				r >> 16,
				r >> 8 & gi,
				r & gi,
				parseInt(e.substr(7), 16) / 255
			];
			e = parseInt(e.substr(1), 16), r = [
				e >> 16,
				e >> 8 & gi,
				e & gi
			];
		} else if (e.substr(0, 3) === "hsl") {
			if (r = p = e.match(yn), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = vi(s + 1 / 3, i, a), r[1] = vi(s, i, a), r[2] = vi(s - 1 / 3, i, a);
			else if (~e.indexOf("=")) return r = e.match(bn), n && r.length < 4 && (r[3] = 1), r;
		} else r = e.match(yn) || _i.transparent;
		r = r.map(Number);
	}
	return t && !p && (i = r[0] / gi, a = r[1] / gi, o = r[2] / gi, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r;
}, bi = function(e) {
	var t = [], n = [], r = -1;
	return e.split(Si).forEach(function(e) {
		var i = e.match(xn) || [];
		t.push.apply(t, i), n.push(r += i.length + 1);
	}), t.c = n, t;
}, xi = function(e, t, n) {
	var r = "", i = (e + r).match(Si), a = t ? "hsla(" : "rgba(", o = 0, s, c, l, u;
	if (!i) return e;
	if (i = i.map(function(e) {
		return (e = yi(e, t, 1)) && a + (t ? e[0] + "," + e[1] + "%," + e[2] + "%," + e[3] : e.join(",")) + ")";
	}), n && (l = bi(e), s = n.c, s.join(r) !== l.c.join(r))) for (c = e.replace(Si, "1").split(xn), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + "0,0,0,0)" : (l.length ? l : i.length ? i : n).shift());
	if (!c) for (c = e.split(Si), u = c.length - 1; o < u; o++) r += c[o] + i[o];
	return r + c[u];
}, Si = function() {
	var e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
	for (t in _i) e += "|" + t + "\\b";
	return RegExp(e + ")", "gi");
}(), Ci = /hsl[a]?\(/, wi = function(e) {
	var t = e.join(" "), n;
	if (Si.lastIndex = 0, Si.test(t)) return n = Ci.test(t), e[1] = xi(e[1], n), e[0] = xi(e[0], n, bi(e[1])), !0;
}, Ti, Ei = function() {
	var e = Date.now, t = 500, n = 33, r = e(), i = r, a = 1e3 / 240, o = a, s = [], c, l, u, d, f, p, m = function u(m) {
		var h = e() - i, g = m === !0, _, v, y, b;
		if ((h > t || h < 0) && (r += h - n), i += h, y = i - r, _ = y - o, (_ > 0 || g) && (b = ++d.frame, f = y - d.time * 1e3, d.time = y /= 1e3, o += _ + (_ >= a ? 4 : a - _), v = 1), g || (c = l(u)), v) for (p = 0; p < s.length; p++) s[p](y, f, b, m);
	};
	return d = {
		time: 0,
		frame: 0,
		tick: function() {
			m(!0);
		},
		deltaRatio: function(e) {
			return f / (1e3 / (e || 60));
		},
		wake: function() {
			Mn && (!On && pn() && (Dn = On = window, kn = Dn.document || {}, An.gsap = ka, (Dn.gsapVersions ||= []).push(ka.version), Nn(jn || Dn.GreenSockGlobals || !Dn.gsap && Dn || {}), mi.forEach(hi)), u = typeof requestAnimationFrame < "u" && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
				return setTimeout(e, o - d.time * 1e3 + 1 | 0);
			}, Ti = 1, m(2));
		},
		sleep: function() {
			(u ? cancelAnimationFrame : clearTimeout)(c), Ti = 0, l = Ln;
		},
		lagSmoothing: function(e, r) {
			t = e || Infinity, n = Math.min(r || 33, t);
		},
		fps: function(e) {
			a = 1e3 / (e || 240), o = d.time * 1e3 + a;
		},
		add: function(e, t, n) {
			var r = t ? function(t, n, i, a) {
				e(t, n, i, a), d.remove(r);
			} : e;
			return d.remove(e), s[n ? "unshift" : "push"](r), Di(), r;
		},
		remove: function(e, t) {
			~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
		},
		_listeners: s
	}, d;
}(), Di = function() {
	return !Ti && Ei.wake();
}, $ = {}, Oi = /^[\d.\-M][\d.\-,\s]/, ki = /["']/g, Ai = function(e) {
	for (var t = {}, n = e.substr(1, e.length - 3).split(":"), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(","), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(ki, "").trim() : +c, r = s.substr(o + 1).trim();
	return t;
}, ji = function(e) {
	var t = e.indexOf("(") + 1, n = e.indexOf(")"), r = e.indexOf("(", t);
	return e.substring(t, ~r && r < n ? e.indexOf(")", n + 1) : n);
}, Mi = function(e) {
	var t = (e + "").split("("), n = $[t[0]];
	return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf("{") ? [Ai(t[1])] : ji(e).split(",").map(sr)) : $._CE && Oi.test(e) ? $._CE("", e) : n;
}, Ni = function(e) {
	return function(t) {
		return 1 - e(1 - t);
	};
}, Pi = function(e, t) {
	return e && (cn(e) ? e : $[e] || Mi(e)) || t;
}, Fi = function(e, t, n, r) {
	n === void 0 && (n = function(e) {
		return 1 - t(1 - e);
	}), r === void 0 && (r = function(e) {
		return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2;
	});
	var i = {
		easeIn: t,
		easeOut: n,
		easeInOut: r
	}, a;
	return $n(e, function(e) {
		for (var t in $[e] = An[e] = i, $[a = e.toLowerCase()] = n, i) $[a + (t === "easeIn" ? ".in" : t === "easeOut" ? ".out" : ".inOut")] = $[e + "." + t] = i[t];
	}), i;
}, Ii = function(e) {
	return function(t) {
		return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2;
	};
}, Li = function e(t, n, r) {
	var i = n >= 1 ? n : 1, a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1), o = a / en * (Math.asin(1 / i) || 0), s = function(e) {
		return e === 1 ? 1 : i * 2 ** (-10 * e) * on((e - o) * a) + 1;
	}, c = t === "out" ? s : t === "in" ? function(e) {
		return 1 - s(1 - e);
	} : Ii(s);
	return a = en / a, c.config = function(n, r) {
		return e(t, n, r);
	}, c;
}, Ri = function e(t, n) {
	n === void 0 && (n = 1.70158);
	var r = function(e) {
		return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
	}, i = t === "out" ? r : t === "in" ? function(e) {
		return 1 - r(1 - e);
	} : Ii(r);
	return i.config = function(n) {
		return e(t, n);
	}, i;
};
$n("Linear,Quad,Cubic,Quart,Quint,Strong", function(e, t) {
	var n = t < 5 ? t + 1 : t;
	Fi(e + ",Power" + (n - 1), t ? function(e) {
		return e ** +n;
	} : function(e) {
		return e;
	}, function(e) {
		return 1 - (1 - e) ** n;
	}, function(e) {
		return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
	});
}), $.Linear.easeNone = $.none = $.Linear.easeIn, Fi("Elastic", Li("in"), Li("out"), Li()), (function(e, t) {
	var n = 1 / t, r = 2 * n, i = 2.5 * n, a = function(a) {
		return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375;
	};
	Fi("Bounce", function(e) {
		return 1 - a(1 - e);
	}, a);
})(7.5625, 2.75), Fi("Expo", function(e) {
	return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
}), Fi("Circ", function(e) {
	return -(rn(1 - e * e) - 1);
}), Fi("Sine", function(e) {
	return e === 1 ? 1 : -an(e * tn) + 1;
}), Fi("Back", Ri("in"), Ri("out"), Ri()), $.SteppedEase = $.steps = An.SteppedEase = { config: function(e, t) {
	e === void 0 && (e = 1);
	var n = 1 / e, r = e + +!t, i = +!!t, a = 1 - $t;
	return function(e) {
		return ((r * Hr(0, a, e) | 0) + i) * n;
	};
} }, Jt.ease = $["quad.out"], $n("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(e) {
	return Yn += e + "," + e + "Params,";
});
var zi = function(e, t) {
	this.id = nn++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : Qn, this.set = t ? t.getSetter : oa;
}, Bi = /* @__PURE__ */ function() {
	function e(e) {
		this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === Infinity ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, Ir(this, +e.duration, 1, 1), this.data = e.data, Zt && (this._ctx = Zt, Zt.data.push(this)), Ti || Ei.wake();
	}
	var t = e.prototype;
	return t.delay = function(e) {
		return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
	}, t.duration = function(e) {
		return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
	}, t.totalDuration = function(e) {
		return arguments.length ? (this._dirty = 0, Ir(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
	}, t.totalTime = function(e, t) {
		if (Di(), !arguments.length) return this._tTime;
		var n = this._dp;
		if (n && n.smoothChildTiming && this._ts) {
			for (Dr(this, e), !n._dp || n.parent || Or(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
			!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && kr(this._dp, this, this._start - this._delay);
		}
		return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === $t || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), or(this, e, t)), this;
	}, t.time = function(e, t) {
		return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + Cr(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time;
	}, t.totalProgress = function(e, t) {
		return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
	}, t.progress = function(e, t) {
		return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + Cr(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0);
	}, t.iteration = function(e, t) {
		var n = this.duration() + this._rDelay;
		return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? wr(this._tTime, n) + 1 : 1;
	}, t.timeScale = function(e, t) {
		if (!arguments.length) return this._rts === -$t ? 0 : this._rts;
		if (this._rts === e) return this;
		var n = this.parent && this._ts ? Tr(this.parent._time, this) : this._tTime;
		return this._rts = +e || 0, this._ts = this._ps || e === -$t ? 0 : this._rts, this.totalTime(Hr(-Math.abs(this._delay), this.totalDuration(), n), t !== !1), Er(this), br(this);
	}, t.paused = function(e) {
		return arguments.length ? (this._ps !== e && (this._ps = e, e ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (Di(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== $t && (this._tTime -= $t)))), this) : this._ps;
	}, t.startTime = function(e) {
		if (arguments.length) {
			this._start = tr(e);
			var t = this.parent || this._dp;
			return t && (t._sort || !this.parent) && kr(t, this, this._start - this._delay), this;
		}
		return this._start;
	}, t.endTime = function(e) {
		return this._start + (fn(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
	}, t.rawTime = function(e) {
		var t = this.parent || this._dp;
		return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Tr(t.rawTime(e), this) : this._tTime : this._tTime;
	}, t.revert = function(e) {
		e === void 0 && (e = Bn);
		var t = Xt;
		return Xt = e, ar(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== "nested" && e.kill !== !1 && this.kill(), Xt = t, this;
	}, t.globalTime = function(e) {
		for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
		return !this.parent && this._sat ? this._sat.globalTime(e) : n;
	}, t.repeat = function(e) {
		return arguments.length ? (this._repeat = e === Infinity ? -2 : e, Lr(this)) : this._repeat === -2 ? Infinity : this._repeat;
	}, t.repeatDelay = function(e) {
		if (arguments.length) {
			var t = this._time;
			return this._rDelay = e, Lr(this), t ? this.time(t) : this;
		}
		return this._rDelay;
	}, t.yoyo = function(e) {
		return arguments.length ? (this._yoyo = e, this) : this._yoyo;
	}, t.seek = function(e, t) {
		return this.totalTime(zr(this, e), fn(t));
	}, t.restart = function(e, t) {
		return this.play().totalTime(e ? -this._delay : 0, fn(t)), this._dur || (this._zTime = -$t), this;
	}, t.play = function(e, t) {
		return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
	}, t.reverse = function(e, t) {
		return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
	}, t.pause = function(e, t) {
		return e != null && this.seek(e, t), this.paused(!0);
	}, t.resume = function() {
		return this.paused(!1);
	}, t.reversed = function(e) {
		return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -$t : 0)), this) : this._rts < 0;
	}, t.invalidate = function() {
		return this._initted = this._act = 0, this._zTime = -$t, this;
	}, t.isActive = function() {
		var e = this.parent || this._dp, t = this._start, n;
		return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - $t);
	}, t.eventCallback = function(e, t, n) {
		var r = this.vars;
		return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + "Params"] = n), e === "onUpdate" && (this._onUpdate = t)) : delete r[e], this) : r[e];
	}, t.then = function(e) {
		var t = this, n = t._prom;
		return new Promise(function(r) {
			var i = cn(e) ? e : cr, a = function() {
				var e = t.then;
				t.then = null, n && n(), cn(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e;
			};
			t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a;
		});
	}, t.kill = function() {
		fi(this);
	}, e;
}();
lr(Bi.prototype, {
	_time: 0,
	_start: 0,
	_end: 0,
	_tTime: 0,
	_tDur: 0,
	_dirty: 0,
	_repeat: 0,
	_yoyo: !1,
	parent: null,
	_initted: !1,
	_rDelay: 0,
	_ts: 1,
	_dp: 0,
	ratio: 0,
	_zTime: -$t,
	_prom: 0,
	_ps: !1,
	_rts: 1
});
var Vi = /* @__PURE__ */ function(e) {
	Kt(t, e);
	function t(t, n) {
		var r;
		return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = fn(t.sortChildren), En && kr(t.parent || En, Gt(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && Ar(Gt(r), t.scrollTrigger), r;
	}
	var n = t.prototype;
	return n.to = function(e, t, n) {
		return Br(0, arguments, this), this;
	}, n.from = function(e, t, n) {
		return Br(1, arguments, this), this;
	}, n.fromTo = function(e, t, n, r) {
		return Br(2, arguments, this), this;
	}, n.set = function(e, t, n) {
		return t.duration = 0, t.parent = this, mr(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new ta(e, t, zr(this, n), 1), this;
	}, n.call = function(e, t, n) {
		return kr(this, ta.delayedCall(0, e, t), n);
	}, n.staggerTo = function(e, t, n, r, i, a, o) {
		return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new ta(e, n, zr(this, i)), this;
	}, n.staggerFrom = function(e, t, n, r, i, a, o) {
		return n.runBackwards = 1, mr(n).immediateRender = fn(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o);
	}, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
		return r.startAt = n, mr(r).immediateRender = fn(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s);
	}, n.render = function(e, t, n) {
		var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : tr(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, _, v, y;
		if (this !== En && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
			if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), (e || !t) && (this._zTime = e)), this._repeat) {
				if (v = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
				if (c = tr(o % f), o === i ? (d = this._repeat, c = a) : (_ = tr(o / f), d = ~~_, d && d === _ && (c = a, d--), c > a && (c = a)), _ = wr(this._tTime, f), !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d), v && d & 1 && (c = a - c, y = 1), d !== _ && !this._lock) {
					var b = v && _ & 1, x = b === (v && d & 1);
					if (d < _ && (b = !b), r = b ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (y ? 0 : tr(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && di(this, "onRepeat"), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, _ = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, x && (this._lock = 2, r = b ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !p)) return this;
				}
			}
			if (this._hasPause && !this._forcing && this._lock < 2 && (m = Fr(this, tr(r), tr(c)), m && (o -= c - (c = m._start))), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !_ && (di(this, "onStart"), this._tTime !== o)) return this;
			if (c >= r && e >= 0) for (l = this._first; l;) {
				if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
					if (l.parent !== this) return this.render(e, t, n);
					if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
						m = 0, u && (o += this._zTime = -$t);
						break;
					}
				}
				l = u;
			}
			else {
				l = this._last;
				for (var S = e < 0 ? e : c; l;) {
					if (u = l._prev, (l._act || S <= l._end) && l._ts && m !== l) {
						if (l.parent !== this) return this.render(e, t, n);
						if (l.render(l._ts > 0 ? (S - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts, t, n || Xt && ar(l)), c !== this._time || !this._ts && !p) {
							m = 0, u && (o += this._zTime = S ? -$t : $t);
							break;
						}
					}
					l = u;
				}
			}
			if (m && !t && (this.pause(), m.render(c >= r ? 0 : -$t)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, Er(this), this.render(e, t, n);
			this._onUpdate && !t && di(this, "onUpdate", !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g === this._start || Math.abs(h) !== Math.abs(this._ts)) && (this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && vr(this, 1), !t && !(e < 0 && !r) && (o || r || !i) && (di(this, o === i && e >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
		}
		return this;
	}, n.add = function(e, t) {
		var n = this;
		if (ln(t) || (t = zr(this, t, e)), !(e instanceof Bi)) {
			if (gn(e)) return e.forEach(function(e) {
				return n.add(e, t);
			}), this;
			if (sn(e)) return this.addLabel(e, t);
			if (cn(e)) e = ta.delayedCall(0, e);
			else return this;
		}
		return this === e ? this : kr(this, e, t);
	}, n.getChildren = function(e, t, n, r) {
		e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -Qt);
		for (var i = [], a = this._first; a;) a._start >= r && (a instanceof ta ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
		return i;
	}, n.getById = function(e) {
		for (var t = this.getChildren(1, 1, 1), n = t.length; n--;) if (t[n].vars.id === e) return t[n];
	}, n.remove = function(e) {
		return sn(e) ? this.removeLabel(e) : cn(e) ? this.killTweensOf(e) : (e.parent === this && _r(this, e), e === this._recent && (this._recent = this._last), yr(this));
	}, n.totalTime = function(t, n) {
		return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = tr(Ei.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime;
	}, n.addLabel = function(e, t) {
		return this.labels[e] = zr(this, t), this;
	}, n.removeLabel = function(e) {
		return delete this.labels[e], this;
	}, n.addPause = function(e, t, n) {
		var r = ta.delayedCall(0, t || Ln, n);
		return r.data = "isPause", this._hasPause = 1, kr(this, r, zr(this, e));
	}, n.removePause = function(e) {
		var t = this._first;
		for (e = zr(this, e); t;) t._start === e && t.data === "isPause" && vr(t), t = t._next;
	}, n.killTweensOf = function(e, t, n) {
		for (var r = this.getTweensOf(e, n), i = r.length; i--;) Ki !== r[i] && r[i].kill(e, t);
		return this;
	}, n.getTweensOf = function(e, t) {
		for (var n = [], r = Jr(e), i = this._first, a = ln(t), o; i;) i instanceof ta ? rr(i._targets, r) && (a ? (!Ki || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
		return n;
	}, n.tweenTo = function(e, t) {
		t ||= {};
		var n = this, r = zr(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = ta.to(n, lr({
			ease: t.ease || "none",
			lazy: !1,
			immediateRender: !1,
			time: r,
			overwrite: "auto",
			duration: t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale()) || $t,
			onStart: function() {
				if (n.pause(), !l) {
					var e = t.duration || Math.abs((r - (a && "time" in a ? a.time : n._time)) / n.timeScale());
					u._dur !== e && Ir(u, e, 0, 1).render(u._time, !0, !0), l = 1;
				}
				o && o.apply(u, s || []);
			}
		}, t));
		return c ? u.render(0) : u;
	}, n.tweenFromTo = function(e, t, n) {
		return this.tweenTo(t, lr({ startAt: { time: zr(this, e) } }, n));
	}, n.recent = function() {
		return this._recent;
	}, n.nextLabel = function(e) {
		return e === void 0 && (e = this._time), ui(this, zr(this, e));
	}, n.previousLabel = function(e) {
		return e === void 0 && (e = this._time), ui(this, zr(this, e), 1);
	}, n.currentLabel = function(e) {
		return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + $t);
	}, n.shiftChildren = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this._first, i = this.labels, a;
		for (e = tr(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
		if (t) for (a in i) i[a] >= n && (i[a] += e);
		return yr(this);
	}, n.invalidate = function(t) {
		var n = this._first;
		for (this._lock = 0; n;) n.invalidate(t), n = n._next;
		return e.prototype.invalidate.call(this, t);
	}, n.clear = function(e) {
		e === void 0 && (e = !0);
		for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
		return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), yr(this);
	}, n.totalDuration = function(e) {
		var t = 0, n = this, r = n._last, i = Qt, a, o, s;
		if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
		if (n._dirty) {
			for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), o = r._start, o > i && n._sort && r._ts && !n._lock ? (n._lock = 1, kr(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += tr(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -Infinity), i = 0), r._end > t && r._ts && (t = r._end), r = a;
			Ir(n, n === En && n._time > t ? n._time : t, 1, 1), n._dirty = 0;
		}
		return n._tDur;
	}, t.updateRoot = function(e) {
		if (En._ts && (or(En, Tr(e, En)), Wn = Ei.frame), Ei.frame >= qn) {
			qn += qt.autoSleep || 120;
			var t = En._first;
			if ((!t || !t._ts) && qt.autoSleep && Ei._listeners.length < 2) {
				for (; t && !t._ts;) t = t._next;
				t || Ei.sleep();
			}
		}
	}, t;
}(Bi);
lr(Vi.prototype, {
	_lock: 0,
	_hasPause: 0,
	_forcing: 0
});
var Hi = function(e, t, n, r, i, a, o) {
	var s = new ha(this._pt, e, t, 0, 1, la, null, i), c = 0, l = 0, u, d, f, p, m, h, g, _;
	for (s.b = n, s.e = r, n += "", r += "", (g = ~r.indexOf("random(")) && (r = si(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match(Sn) || []; u = Sn.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === "rgba(" && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
		_next: s._pt,
		p: m || l === 1 ? m : ",",
		s: h,
		c: p.charAt(1) === "=" ? nr(h, p) - h : parseFloat(p) - h,
		m: f && f < 4 ? Math.round : 0
	}, c = Sn.lastIndex);
	return s.c = c < r.length ? r.substring(c, r.length) : "", s.fp = o, (Cn.test(r) || g) && (s.e = 0), this._pt = s, s;
}, Ui = function(e, t, n, r, i, a, o, s, c, l) {
	cn(r) && (r = r(i || 0, e, a));
	var u = e[t], d = n === "get" ? cn(u) ? c ? e[t.indexOf("set") || !cn(e["get" + t.substr(3)]) ? t : "get" + t.substr(3)](c) : e[t]() : u : n, f = cn(u) ? c ? ia : ra : na, p;
	if (sn(r) && (~r.indexOf("random(") && (r = si(r)), r.charAt(1) === "=" && (p = nr(d, r) + (Ur(d) || 0), (p || p === 0) && (r = p))), !l || d !== r || qi) return !isNaN(d * r) && r !== "" ? (p = new ha(this._pt, e, t, +d || 0, r - (d || 0), typeof u == "boolean" ? ca : sa, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && Pn(t, r), Hi.call(this, e, t, d, r, f, s || qt.stringFilter, c));
}, Wi = function(e, t, n, r, i) {
	if (cn(e) && (e = Qi(e, i, t, n, r)), !dn(e) || e.style && e.nodeType || gn(e) || hn(e)) return sn(e) ? Qi(e, i, t, n, r) : e;
	var a = {}, o;
	for (o in e) a[o] = Qi(e[o], i, t, n, r);
	return a;
}, Gi = function(e, t, n, r, i, a) {
	var o, s, c, l;
	if (Gn[e] && (o = new Gn[e]()).init(i, o.rawVars ? t[e] : Wi(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new ha(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== pi)) for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
	return o;
}, Ki, qi, Ji = function e(t, n, r) {
	var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, h = t._startAt, g = t._targets, _ = t.parent, v = _ && _.data === "nested" ? _.vars.targets : g, y = t._overwrite === "auto" && !Yt, b = t.timeline, x = i.easeReverse || d, S, C, w, T, E, D, O, k, A, j, M, N, P;
	if (b && (!f || !a) && (a = "none"), t._ease = Pi(a, Jt.ease), t._rEase = x && (Pi(x) || t._ease), t._from = !b && !!i.runBackwards, t._from && (t.ratio = 1), !b || f && !i.stagger) {
		if (k = g[0] ? Zn(g[0]).harness : 0, N = k && i[k.prop], S = pr(i, Vn), h && (h._zTime < 0 && h.progress(1), n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? zn : Rn), h._lazy = 0), o) {
			if (vr(t._startAt = ta.set(g, lr({
				data: "isStart",
				overwrite: !1,
				parent: _,
				immediateRender: !0,
				lazy: !h && fn(c),
				startAt: null,
				delay: 0,
				onUpdate: l && function() {
					return di(t, "onUpdate");
				},
				stagger: 0
			}, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (Xt || !s && !p) && t._startAt.revert(zn), s && m && n <= 0 && r <= 0) {
				n && (t._zTime = n);
				return;
			}
		} else if (u && m && !h) {
			if (n && (s = !1), w = lr({
				overwrite: !1,
				data: "isFromStart",
				lazy: s && !h && fn(c),
				immediateRender: s,
				stagger: 0,
				parent: _
			}, S), N && (w[k.prop] = N), vr(t._startAt = ta.set(g, w)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (Xt ? t._startAt.revert(zn) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, $t, $t);
			else if (!n) return;
		}
		for (t._pt = t._ptCache = 0, c = m && fn(c) || c && !m, C = 0; C < g.length; C++) {
			if (E = g[C], O = E._gsap || Xn(g)[C]._gsap, t._ptLookup[C] = j = {}, Un[O.id] && Hn.length && ir(), M = v === g ? C : v.indexOf(E), k && (A = new k()).init(E, N || S, t, M, v) !== !1 && (t._pt = T = new ha(t._pt, E, A.name, 0, 1, A.render, A, 0, A.priority), A._props.forEach(function(e) {
				j[e] = T;
			}), A.priority && (D = 1)), !k || N) for (w in S) Gn[w] && (A = Gi(w, S, t, M, E, v)) ? A.priority && (D = 1) : j[w] = T = Ui.call(t, E, w, "get", S[w], M, v, 0, i.stringFilter);
			t._op && t._op[C] && t.kill(E, t._op[C]), y && t._pt && (Ki = t, En.killTweensOf(E, j, t.globalTime(n)), P = !t.parent, Ki = 0), t._pt && c && (Un[O.id] = 1);
		}
		D && ma(t), t._onInit && t._onInit(t);
	}
	t._onUpdate = l, t._initted = (!t._op || t._pt) && !P, f && n <= 0 && b.render(Qt, !0, !0);
}, Yi = function(e, t, n, r, i, a, o, s) {
	var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
	if (!c) for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
		if (l = d[f][t], l && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
		if (!l) return qi = 1, e.vars[t] = "+=0", Ji(e, o), qi = 0, s ? Fn(t + " not eligible for reset. Try splitting into individual properties") : 1;
		c.push(l);
	}
	for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e &&= er(n) + Ur(u.e), u.b &&= l.s + Ur(u.b);
}, Xi = function(e, t) {
	var n = e[0] ? Zn(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
	if (!r) return t;
	for (a in i = dr({}, t), r) if (a in i) for (s = r[a].split(","), o = s.length; o--;) i[s[o]] = i[a];
	return i;
}, Zi = function(e, t, n, r) {
	var i = t.ease || r || "power1.inOut", a, o;
	if (gn(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
		return o.push({
			t: n / (t.length - 1) * 100,
			v: e,
			e: i
		});
	});
	else for (a in t) o = n[a] || (n[a] = []), a === "ease" || o.push({
		t: parseFloat(e),
		v: t[a],
		e: i
	});
}, Qi = function(e, t, n, r, i) {
	return cn(e) ? e.call(t, n, r, i) : sn(e) && ~e.indexOf("random(") ? si(e) : e;
}, $i = Yn + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", ea = {};
$n($i + ",id,stagger,delay,duration,paused,scrollTrigger", function(e) {
	return ea[e] = 1;
});
var ta = /* @__PURE__ */ function(e) {
	Kt(t, e);
	function t(t, n, r, i) {
		var a;
		typeof n == "number" && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : mr(n)) || this;
		var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, f = o.keyframes, p = o.defaults, m = o.scrollTrigger, h = n.parent || En, g = (gn(t) || hn(t) ? ln(t[0]) : "length" in n) ? [t] : Jr(t), _, v, y, b, x, S, C, w;
		if (a._targets = g.length ? Xn(g) : Fn("GSAP target " + t + " not found. https://gsap.com", !qt.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, f || u || mn(s) || mn(c)) {
			n = a.vars;
			var T = n.easeReverse || n.yoyoEase;
			if (_ = a.timeline = new Vi({
				data: "nested",
				defaults: p || {},
				targets: h && h.data === "nested" ? h.vars.targets : g
			}), _.kill(), _.parent = _._dp = Gt(a), _._start = 0, u || mn(s) || mn(c)) {
				if (b = g.length, C = u && Zr(u), dn(u)) for (x in u) ~$i.indexOf(x) && (w ||= {}, w[x] = u[x]);
				for (v = 0; v < b; v++) y = pr(n, ea), y.stagger = 0, T && (y.easeReverse = T), w && dr(y, w), S = g[v], y.duration = +Qi(s, Gt(a), v, S, g), y.delay = (+Qi(c, Gt(a), v, S, g) || 0) - a._delay, !u && b === 1 && y.delay && (a._delay = c = y.delay, a._start += c, y.delay = 0), _.to(S, y, C ? C(v, S, g) : 0), _._ease = $.none;
				_.duration() ? s = c = 0 : a.timeline = 0;
			} else if (f) {
				mr(lr(_.vars.defaults, { ease: "none" })), _._ease = Pi(f.ease || n.ease || "none");
				var E = 0, D, O, k;
				if (gn(f)) f.forEach(function(e) {
					return _.to(g, e, ">");
				}), _.duration();
				else {
					for (x in y = {}, f) x === "ease" || x === "easeEach" || Zi(x, f[x], y, f.easeEach);
					for (x in y) for (D = y[x].sort(function(e, t) {
						return e.t - t.t;
					}), E = 0, v = 0; v < D.length; v++) O = D[v], k = {
						ease: O.e,
						duration: (O.t - (v ? D[v - 1].t : 0)) / 100 * s
					}, k[x] = O.v, _.to(g, k, E), E += k.duration;
					_.duration() < s && _.to({}, { duration: s - _.duration() });
				}
			}
			s || a.duration(s = _.duration());
		} else a.timeline = 0;
		return d === !0 && !Yt && (Ki = Gt(a), En.killTweensOf(g), Ki = 0), kr(h, Gt(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !f && a._start === tr(h._time) && fn(l) && Sr(Gt(a)) && h.data !== "nested") && (a._tTime = -$t, a.render(Math.max(0, -c) || 0)), m && Ar(Gt(a), m), a;
	}
	var n = t.prototype;
	return n.render = function(e, t, n) {
		var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - $t && !o ? i : e < $t ? 0 : e, c, l, u, d, f, p, m, h;
		if (!a) Pr(this, e, t, n);
		else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
			if (c = s, h = this.timeline, this._repeat) {
				if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
				if (c = tr(s % d), s === i ? (u = this._repeat, c = a) : (f = tr(s / d), u = ~~f, u && u === f ? (c = a, u--) : c > a && (c = a)), p = this._yoyo && u & 1, p && (c = a - c), f = wr(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
				u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(tr(d * u), !0).invalidate()._lock = 0);
			}
			if (!this._initted) {
				if (jr(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
				if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
				if (a !== this._dur) return this.render(e, t, n);
			}
			if (this._rEase) {
				var g = c < r;
				if (g !== this._inv) {
					var _ = g ? r : a - r;
					this._inv = g, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = r, this._invRecip = _ ? (g ? -1 : 1) / _ : 0, this._invScale = g ? -this.ratio : 1 - this.ratio, this._invEase = g ? this._rEase : this._ease;
				}
				this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip);
			} else this.ratio = m = this._ease(c / a);
			if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (di(this, "onStart"), this._tTime !== s)) return this;
			for (l = this._pt; l;) l.r(m, l.d), l = l._next;
			h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && xr(this, e, t, n), di(this, "onUpdate")), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && di(this, "onRepeat"), (s === this._tDur || !s) && this._tTime === s && (o && !this._onUpdate && xr(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && vr(this, 1), !t && !(o && !r) && (s || r || p) && (di(this, s === i ? "onComplete" : "onReverseComplete", !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
		}
		return this;
	}, n.targets = function() {
		return this._targets;
	}, n.invalidate = function(t) {
		return (!t || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t);
	}, n.resetTo = function(e, t, n, r, i) {
		Ti || Ei.wake(), this._ts || this.play();
		var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
		return this._initted || Ji(this, a), o = this._ease(a / this._dur), Yi(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (Dr(this, 0), this.parent || gr(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
	}, n.kill = function(e, t) {
		if (t === void 0 && (t = "all"), !e && (!t || t === "all")) return this._lazy = this._pt = 0, this.parent ? fi(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Xt), this;
		if (this.timeline) {
			var n = this.timeline.totalDuration();
			return this.timeline.killTweensOf(e, t, Ki && Ki.vars.overwrite !== !0)._first || fi(this), this.parent && n !== this.timeline.totalDuration() && Ir(this, this._dur * this.timeline._tDur / n, 0, 1), this;
		}
		var r = this._targets, i = e ? Jr(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
		if ((!t || t === "all") && hr(r, i)) return t === "all" && (this._pt = 0), fi(this);
		for (s = this._op = this._op || [], t !== "all" && (sn(t) && (d = {}, $n(t, function(e) {
			return d[e] = 1;
		}), t = d), t = Xi(r, t)), p = r.length; p--;) if (~i.indexOf(r[p])) for (d in c = a[p], t === "all" ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) f = c && c[d], f && ((!("kill" in f.d) || f.d.kill(d) === !0) && _r(this, f, "_pt"), delete c[d]), l !== "all" && (l[d] = 1);
		return this._initted && !this._pt && o && fi(this), this;
	}, t.to = function(e, n) {
		return new t(e, n, arguments[2]);
	}, t.from = function(e, t) {
		return Br(1, arguments);
	}, t.delayedCall = function(e, n, r, i) {
		return new t(n, 0, {
			immediateRender: !1,
			lazy: !1,
			overwrite: !1,
			delay: e,
			onComplete: n,
			onReverseComplete: n,
			onCompleteParams: r,
			onReverseCompleteParams: r,
			callbackScope: i
		});
	}, t.fromTo = function(e, t, n) {
		return Br(2, arguments);
	}, t.set = function(e, n) {
		return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n);
	}, t.killTweensOf = function(e, t, n) {
		return En.killTweensOf(e, t, n);
	}, t;
}(Bi);
lr(ta.prototype, {
	_targets: [],
	_lazy: 0,
	_startAt: 0,
	_op: 0,
	_onInit: 0
}), $n("staggerTo,staggerFrom,staggerFromTo", function(e) {
	ta[e] = function() {
		var t = new Vi(), n = Gr.call(arguments, 0);
		return n.splice(e === "staggerFromTo" ? 5 : 4, 0, 0), t[e].apply(t, n);
	};
});
var na = function(e, t, n) {
	return e[t] = n;
}, ra = function(e, t, n) {
	return e[t](n);
}, ia = function(e, t, n, r) {
	return e[t](r.fp, n);
}, aa = function(e, t, n) {
	return e.setAttribute(t, n);
}, oa = function(e, t) {
	return cn(e[t]) ? ra : un(e[t]) && e.setAttribute ? aa : na;
}, sa = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
}, ca = function(e, t) {
	return t.set(t.t, t.p, !!(t.s + t.c * e), t);
}, la = function(e, t) {
	var n = t._pt, r = "";
	if (!e && t.b) r = t.b;
	else if (e === 1 && t.e) r = t.e;
	else {
		for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
		r += t.c;
	}
	t.set(t.t, t.p, r, t);
}, ua = function(e, t) {
	for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
}, da = function(e, t, n, r) {
	for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a;
}, fa = function(e) {
	for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? _r(this, t, "_pt") : t.dep || (n = 1), t = r;
	return !n;
}, pa = function(e, t, n, r) {
	r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
}, ma = function(e) {
	for (var t = e._pt, n, r, i, a; t;) {
		for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
		(t._prev = r ? r._prev : a) ? t._prev._next = t : i = t, (t._next = r) ? r._prev = t : a = t, t = n;
	}
	e._pt = i;
}, ha = /* @__PURE__ */ function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || sa, this.d = o || this, this.set = s || na, this.pr = c || 0, this._next = e, e && (e._prev = this);
	}
	var t = e.prototype;
	return t.modifier = function(e, t, n) {
		this.mSet = this.mSet || this.set, this.set = pa, this.m = e, this.mt = n, this.tween = t;
	}, e;
}();
$n(Yn + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(e) {
	return Vn[e] = 1;
}), An.TweenMax = An.TweenLite = ta, An.TimelineLite = An.TimelineMax = Vi, En = new Vi({
	sortChildren: !1,
	defaults: Jt,
	autoRemoveChildren: !0,
	id: "root",
	smoothChildTiming: !0
}), qt.stringFilter = wi;
var ga = [], _a = {}, va = [], ya = 0, ba = 0, xa = function(e) {
	return (_a[e] || va).map(function(e) {
		return e();
	});
}, Sa = function() {
	var e = Date.now(), t = [];
	e - ya > 2 && (xa("matchMediaInit"), ga.forEach(function(e) {
		var n = e.queries, r = e.conditions, i, a, o, s;
		for (a in n) i = Dn.matchMedia(n[a]).matches, i && (o = 1), i !== r[a] && (r[a] = i, s = 1);
		s && (e.revert(), o && t.push(e));
	}), xa("matchMediaRevert"), t.forEach(function(e) {
		return e.onMatch(e, function(t) {
			return e.add(null, t);
		});
	}), ya = e, xa("matchMedia"));
}, Ca = /* @__PURE__ */ function() {
	function e(e, t) {
		this.selector = t && Yr(t), this.data = [], this._r = [], this.isReverted = !1, this.id = ba++, e && this.add(e);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		cn(e) && (n = t, t = e, e = cn);
		var r = this, i = function() {
			var e = Zt, i = r.selector, a;
			return e && e !== r && e.data.push(r), n && (r.selector = Yr(n)), Zt = r, a = t.apply(r, arguments), cn(a) && r._r.push(a), Zt = e, r.selector = i, r.isReverted = !1, a;
		};
		return r.last = i, e === cn ? i(r, function(e) {
			return r.add(null, e);
		}) : e ? r[e] = i : i;
	}, t.ignore = function(e) {
		var t = Zt;
		Zt = null, e(this), Zt = t;
	}, t.getTweens = function() {
		var t = [];
		return this.data.forEach(function(n) {
			return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof ta && !(n.parent && n.parent.data === "nested") && t.push(n);
		}), t;
	}, t.clear = function() {
		this._r.length = this.data.length = 0;
	}, t.kill = function(e, t) {
		var n = this;
		if (e ? (function() {
			for (var t = n.getTweens(), r = n.data.length, i; r--;) i = n.data[r], i.data === "isFlip" && (i.revert(), i.getChildren(!0, !0, !1).forEach(function(e) {
				return t.splice(t.indexOf(e), 1);
			}));
			for (t.map(function(e) {
				return {
					g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -Infinity,
					t: e
				};
			}).sort(function(e, t) {
				return t.g - e.g || -Infinity;
			}).forEach(function(t) {
				return t.t.revert(e);
			}), r = n.data.length; r--;) i = n.data[r], i instanceof Vi ? i.data !== "nested" && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof ta) && i.revert && i.revert(e);
			n._r.forEach(function(t) {
				return t(e, n);
			}), n.isReverted = !0;
		})() : this.data.forEach(function(e) {
			return e.kill && e.kill();
		}), this.clear(), t) for (var r = ga.length; r--;) ga[r].id === this.id && ga.splice(r, 1);
	}, t.revert = function(e) {
		this.kill(e || {});
	}, e;
}(), wa = /* @__PURE__ */ function() {
	function e(e) {
		this.contexts = [], this.scope = e, Zt && Zt.data.push(this);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		dn(e) || (e = { matches: e });
		var r = new Ca(0, n || this.scope), i = r.conditions = {}, a, o, s;
		for (o in Zt && !r.selector && (r.selector = Zt.selector), this.contexts.push(r), t = r.add("onMatch", t), r.queries = e, e) o === "all" ? s = 1 : (a = Dn.matchMedia(e[o]), a && (ga.indexOf(r) < 0 && ga.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener(Sa) : a.addEventListener("change", Sa)));
		return s && t(r, function(e) {
			return r.add(null, e);
		}), this;
	}, t.revert = function(e) {
		this.kill(e || {});
	}, t.kill = function(e) {
		this.contexts.forEach(function(t) {
			return t.kill(e, !0);
		});
	}, e;
}(), Ta = {
	registerPlugin: function() {
		[...arguments].forEach(function(e) {
			return hi(e);
		});
	},
	timeline: function(e) {
		return new Vi(e);
	},
	getTweensOf: function(e, t) {
		return En.getTweensOf(e, t);
	},
	getProperty: function(e, t, n, r) {
		sn(e) && (e = Jr(e)[0]);
		var i = Zn(e || {}).get, a = n ? cr : sr;
		return n === "native" && (n = ""), e && (t ? a((Gn[t] && Gn[t].get || i)(e, t, n, r)) : function(t, n, r) {
			return a((Gn[t] && Gn[t].get || i)(e, t, n, r));
		});
	},
	quickSetter: function(e, t, n) {
		if (e = Jr(e), e.length > 1) {
			var r = e.map(function(e) {
				return ka.quickSetter(e, t, n);
			}), i = r.length;
			return function(e) {
				for (var t = i; t--;) r[t](e);
			};
		}
		e = e[0] || {};
		var a = Gn[t], o = Zn(e), s = o.harness && (o.harness.aliases || {})[t] || t, c = a ? function(t) {
			var r = new a();
			pi._pt = 0, r.init(e, n ? t + n : t, pi, 0, [e]), r.render(1, r), pi._pt && ua(1, pi);
		} : o.set(e, s);
		return a ? c : function(t) {
			return c(e, s, n ? t + n : t, o, 1);
		};
	},
	quickTo: function(e, t, n) {
		var r, i = ka.to(e, lr((r = {}, r[t] = "+=0.1", r.paused = !0, r.stagger = 0, r), n || {})), a = function(e, n, r) {
			return i.resetTo(t, e, n, r);
		};
		return a.tween = i, a;
	},
	isTweening: function(e) {
		return En.getTweensOf(e, !0).length > 0;
	},
	defaults: function(e) {
		return e && e.ease && (e.ease = Pi(e.ease, Jt.ease)), fr(Jt, e || {});
	},
	config: function(e) {
		return fr(qt, e || {});
	},
	registerEffect: function(e) {
		var t = e.name, n = e.effect, r = e.plugins, i = e.defaults, a = e.extendTimeline;
		(r || "").split(",").forEach(function(e) {
			return e && !Gn[e] && !An[e] && Fn(t + " effect requires " + e + " plugin.");
		}), Kn[t] = function(e, t, r) {
			return n(Jr(e), lr(t || {}, i), r);
		}, a && (Vi.prototype[t] = function(e, n, r) {
			return this.add(Kn[t](e, dn(n) ? n : (r = n) && {}, this), r);
		});
	},
	registerEase: function(e, t) {
		$[e] = Pi(t);
	},
	parseEase: function(e, t) {
		return arguments.length ? Pi(e, t) : $;
	},
	getById: function(e) {
		return En.getById(e);
	},
	exportRoot: function(e, t) {
		e === void 0 && (e = {});
		var n = new Vi(e), r, i;
		for (n.smoothChildTiming = fn(e.smoothChildTiming), En.remove(n), n._dp = 0, n._time = n._tTime = En._time, r = En._first; r;) i = r._next, (t || !(!r._dur && r instanceof ta && r.vars.onComplete === r._targets[0])) && kr(n, r, r._start - r._delay), r = i;
		return kr(En, n, 0), n;
	},
	context: function(e, t) {
		return e ? new Ca(e, t) : Zt;
	},
	matchMedia: function(e) {
		return new wa(e);
	},
	matchMediaRefresh: function() {
		return ga.forEach(function(e) {
			var t = e.conditions, n, r;
			for (r in t) t[r] && (t[r] = !1, n = 1);
			n && e.revert();
		}) || Sa();
	},
	addEventListener: function(e, t) {
		var n = _a[e] || (_a[e] = []);
		~n.indexOf(t) || n.push(t);
	},
	removeEventListener: function(e, t) {
		var n = _a[e], r = n && n.indexOf(t);
		r >= 0 && n.splice(r, 1);
	},
	utils: {
		wrap: ai,
		wrapYoyo: oi,
		distribute: Zr,
		random: ei,
		snap: $r,
		normalize: ri,
		getUnit: Ur,
		clamp: Wr,
		splitColor: yi,
		toArray: Jr,
		selector: Yr,
		mapRange: ci,
		pipe: ti,
		unitize: ni,
		interpolate: li,
		shuffle: Xr
	},
	install: Nn,
	effects: Kn,
	ticker: Ei,
	updateRoot: Vi.updateRoot,
	plugins: Gn,
	globalTimeline: En,
	core: {
		PropTween: ha,
		globals: In,
		Tween: ta,
		Timeline: Vi,
		Animation: Bi,
		getCache: Zn,
		_removeLinkedListItem: _r,
		reverting: function() {
			return Xt;
		},
		context: function(e) {
			return e && Zt && (Zt.data.push(e), e._ctx = Zt), Zt;
		},
		suppressOverwrites: function(e) {
			return Yt = e;
		}
	}
};
$n("to,from,fromTo,delayedCall,set,killTweensOf", function(e) {
	return Ta[e] = ta[e];
}), Ei.add(Vi.updateRoot), pi = Ta.to({}, { duration: 0 });
var Ea = function(e, t) {
	for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
	return n;
}, Da = function(e, t) {
	var n = e._targets, r, i, a;
	for (r in t) for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = Ea(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
}, Oa = function(e, t) {
	return {
		name: e,
		headless: 1,
		rawVars: 1,
		init: function(e, n, r) {
			r._onInit = function(e) {
				var r, i;
				if (sn(n) && (r = {}, $n(n, function(e) {
					return r[e] = 1;
				}), n = r), t) {
					for (i in r = {}, n) r[i] = t(n[i]);
					n = r;
				}
				Da(e, n);
			};
		}
	};
}, ka = Ta.registerPlugin({
	name: "attr",
	init: function(e, t, n, r, i) {
		var a, o, s;
		for (a in this.tween = n, t) s = e.getAttribute(a) || "", o = this.add(e, "setAttribute", (s || 0) + "", t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a);
	},
	render: function(e, t) {
		for (var n = t._pt; n;) Xt ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next;
	}
}, {
	name: "endArray",
	headless: 1,
	init: function(e, t) {
		for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
	}
}, Oa("roundProps", Qr), Oa("modifiers"), Oa("snap", $r)) || Ta;
ta.version = Vi.version = ka.version = "3.15.0", Mn = 1, pn() && Di(), $.Power0, $.Power1, $.Power2, $.Power3, $.Power4, $.Linear, $.Quad, $.Cubic, $.Quart, $.Quint, $.Strong, $.Elastic, $.Back, $.SteppedEase, $.Bounce, $.Sine, $.Expo, $.Circ;
//#endregion
//#region node_modules/gsap/CSSPlugin.js
var Aa, ja, Ma, Na, Pa, Fa, Ia, La = function() {
	return typeof window < "u";
}, Ra = {}, za = 180 / Math.PI, Ba = Math.PI / 180, Va = Math.atan2, Ha = 1e8, Ua = /([A-Z])/g, Wa = /(left|right|width|margin|padding|x)/i, Ga = /[\s,\(]\S/, Ka = {
	autoAlpha: "opacity,visibility",
	scale: "scaleX,scaleY",
	alpha: "opacity"
}, qa = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, Ja = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
}, Ya = function(e, t) {
	return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, Xa = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
}, Za = function(e, t) {
	var n = t.s + t.c * e;
	t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t);
}, Qa = function(e, t) {
	return t.set(t.t, t.p, e ? t.e : t.b, t);
}, $a = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
}, eo = function(e, t, n) {
	return e.style[t] = n;
}, to = function(e, t, n) {
	return e.style.setProperty(t, n);
}, no = function(e, t, n) {
	return e._gsap[t] = n;
}, ro = function(e, t, n) {
	return e._gsap.scaleX = e._gsap.scaleY = n;
}, io = function(e, t, n, r, i) {
	var a = e._gsap;
	a.scaleX = a.scaleY = n, a.renderTransform(i, a);
}, ao = function(e, t, n, r, i) {
	var a = e._gsap;
	a[t] = n, a.renderTransform(i, a);
}, oo = "transform", so = oo + "Origin", co = function e(t, n) {
	var r = this, i = this.target, a = i.style, o = i._gsap;
	if (t in Ra && a) {
		if (this.tfm = this.tfm || {}, t !== "transform") t = Ka[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(e) {
			return r.tfm[e] = Oo(i, e);
		}) : this.tfm[t] = o.x ? o[t] : Oo(i, t), t === so && (this.tfm.zOrigin = o.zOrigin);
		else return Ka.transform.split(",").forEach(function(t) {
			return e.call(r, t, n);
		});
		if (this.props.indexOf(oo) >= 0) return;
		o.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(so, n, "")), t = oo;
	}
	(a || n) && this.props.push(t, n, a[t]);
}, lo = function(e) {
	e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"));
}, uo = function() {
	var e = this.props, t = this.target, n = t.style, r = t._gsap, i, a;
	for (i = 0; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === "--" ? e[i] : e[i].replace(Ua, "-$1").toLowerCase());
	if (this.tfm) {
		for (a in this.tfm) r[a] = this.tfm[a];
		r.svg && (r.renderTransform(), t.setAttribute("data-svg-origin", this.svgo || "")), i = Ia(), (!i || !i.isStart) && !n[oo] && (lo(n), r.zOrigin && n[so] && (n[so] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
	}
}, fo = function(e, t) {
	var n = {
		target: e,
		props: [],
		revert: uo,
		save: co
	};
	return e._gsap || ka.core.getCache(e), t && e.style && e.nodeType && t.split(",").forEach(function(e) {
		return n.save(e);
	}), n;
}, po, mo = function(e, t) {
	var n = ja.createElementNS ? ja.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : ja.createElement(e);
	return n && n.style ? n : ja.createElement(e);
}, ho = function e(t, n, r) {
	var i = getComputedStyle(t);
	return i[n] || i.getPropertyValue(n.replace(Ua, "-$1").toLowerCase()) || i.getPropertyValue(n) || !r && e(t, _o(n) || n, 1) || "";
}, go = "O,Moz,ms,Ms,Webkit".split(","), _o = function(e, t, n) {
	var r = (t || Pa).style, i = 5;
	if (e in r && !n) return e;
	for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(go[i] + e in r););
	return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? go[i] : "") + e;
}, vo = function() {
	La() && window.document && (Aa = window, ja = Aa.document, Ma = ja.documentElement, Pa = mo("div") || { style: {} }, mo("div"), oo = _o(oo), so = oo + "Origin", Pa.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", po = !!_o("perspective"), Ia = ka.core.reverting, Na = 1);
}, yo = function(e) {
	var t = e.ownerSVGElement, n = mo("svg", t && t.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = e.cloneNode(!0), i;
	r.style.display = "block", n.appendChild(r), Ma.appendChild(n);
	try {
		i = r.getBBox();
	} catch {}
	return n.removeChild(r), Ma.removeChild(n), i;
}, bo = function(e, t) {
	for (var n = t.length; n--;) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
}, xo = function(e) {
	var t, n;
	try {
		t = e.getBBox();
	} catch {
		t = yo(e), n = 1;
	}
	return t && (t.width || t.height) || n || (t = yo(e)), t && !t.width && !t.x && !t.y ? {
		x: +bo(e, [
			"x",
			"cx",
			"x1"
		]) || 0,
		y: +bo(e, [
			"y",
			"cy",
			"y1"
		]) || 0,
		width: 0,
		height: 0
	} : t;
}, So = function(e) {
	return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && xo(e));
}, Co = function(e, t) {
	if (t) {
		var n = e.style, r;
		t in Ra && t !== so && (t = oo), n.removeProperty ? (r = t.substr(0, 2), (r === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t), n.removeProperty(r === "--" ? t : t.replace(Ua, "-$1").toLowerCase())) : n.removeAttribute(t);
	}
}, wo = function(e, t, n, r, i, a) {
	var o = new ha(e._pt, t, n, 0, 1, a ? $a : Qa);
	return e._pt = o, o.b = r, o.e = i, e._props.push(n), o;
}, To = {
	deg: 1,
	rad: 1,
	turn: 1
}, Eo = {
	grid: 1,
	flex: 1
}, Do = function e(t, n, r, i) {
	var a = parseFloat(r) || 0, o = (r + "").trim().substr((a + "").length) || "px", s = Pa.style, c = Wa.test(n), l = t.tagName.toLowerCase() === "svg", u = (l ? "client" : "offset") + (c ? "Width" : "Height"), d = 100, f = i === "px", p = i === "%", m, h, g, _;
	if (i === o || !a || To[i] || To[o]) return a;
	if (o !== "px" && !f && (a = e(t, n, r, "px")), _ = t.getCTM && So(t), (p || o === "%") && (Ra[n] || ~n.indexOf("adius"))) return m = _ ? t.getBBox()[c ? "width" : "height"] : t[u], er(p ? a / m * d : a / 100 * m);
	if (s[c ? "width" : "height"] = d + (f ? o : i), h = i !== "rem" && ~n.indexOf("adius") || i === "em" && t.appendChild && !l ? t : t.parentNode, _ && (h = (t.ownerSVGElement || {}).parentNode), (!h || h === ja || !h.appendChild) && (h = ja.body), g = h._gsap, g && p && g.width && c && g.time === Ei.time && !g.uncache) return er(a / g.width * d);
	if (p && (n === "height" || n === "width")) {
		var v = t.style[n];
		t.style[n] = d + i, m = t[u], v ? t.style[n] = v : Co(t, n);
	} else (p || o === "%") && !Eo[ho(h, "display")] && (s.position = ho(t, "position")), h === t && (s.position = "static"), h.appendChild(Pa), m = Pa[u], h.removeChild(Pa), s.position = "absolute";
	return c && p && (g = Zn(h), g.time = Ei.time, g.width = h[u]), er(f ? m * a / d : m && a ? d / m * a : 0);
}, Oo = function(e, t, n, r) {
	var i;
	return Na || vo(), t in Ka && t !== "transform" && (t = Ka[t], ~t.indexOf(",") && (t = t.split(",")[0])), Ra[t] && t !== "transform" ? (i = Bo(e, r), i = t === "transformOrigin" ? i.svg ? i.origin : Vo(ho(e, so)) + " " + i.zOrigin + "px" : i[t]) : (i = e.style[t], (!i || i === "auto" || r || ~(i + "").indexOf("calc(")) && (i = No[t] && No[t](e, t, n) || ho(e, t) || Qn(e, t) || +(t === "opacity"))), n && !~(i + "").trim().indexOf(" ") ? Do(e, t, i, n) + n : i;
}, ko = function(e, t, n, r) {
	if (!n || n === "none") {
		var i = _o(t, e, 1), a = i && ho(e, i, 1);
		a && a !== n ? (t = i, n = a) : t === "borderColor" && (n = ho(e, "borderTopColor"));
	}
	var o = new ha(this._pt, e.style, t, 0, 1, la), s = 0, c = 0, l, u, d, f, p, m, h, g, _, v, y, b;
	if (o.b = n, o.e = r, n += "", r += "", r.substring(0, 6) === "var(--" && (r = ho(e, r.substring(4, r.indexOf(")")))), r === "auto" && (m = e.style[t], e.style[t] = r, r = ho(e, t) || r, m ? e.style[t] = m : Co(e, t)), l = [n, r], wi(l), n = l[0], r = l[1], d = n.match(xn) || [], b = r.match(xn) || [], b.length) {
		for (; u = xn.exec(r);) h = u[0], _ = r.substring(s, u.index), p ? p = (p + 1) % 5 : (_.substr(-5) === "rgba(" || _.substr(-5) === "hsla(") && (p = 1), h !== (m = d[c++] || "") && (f = parseFloat(m) || 0, y = m.substr((f + "").length), h.charAt(1) === "=" && (h = nr(f, h) + y), g = parseFloat(h), v = h.substr((g + "").length), s = xn.lastIndex - v.length, v || (v = v || qt.units[t] || y, s === r.length && (r += v, o.e += v)), y !== v && (f = Do(e, t, m, v) || 0), o._pt = {
			_next: o._pt,
			p: _ || c === 1 ? _ : ",",
			s: f,
			c: g - f,
			m: p && p < 4 || t === "zIndex" ? Math.round : 0
		});
		o.c = s < r.length ? r.substring(s, r.length) : "";
	} else o.r = t === "display" && r === "none" ? $a : Qa;
	return Cn.test(r) && (o.e = 0), this._pt = o, o;
}, Ao = {
	top: "0%",
	bottom: "100%",
	left: "0%",
	right: "100%",
	center: "50%"
}, jo = function(e) {
	var t = e.split(" "), n = t[0], r = t[1] || "50%";
	return (n === "top" || n === "bottom" || r === "left" || r === "right") && (e = n, n = r, r = e), t[0] = Ao[n] || n, t[1] = Ao[r] || r, t.join(" ");
}, Mo = function(e, t) {
	if (t.tween && t.tween._time === t.tween._dur) {
		var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
		if (i === "all" || i === !0) r.cssText = "", s = 1;
		else for (i = i.split(","), c = i.length; --c > -1;) o = i[c], Ra[o] && (s = 1, o = o === "transformOrigin" ? so : oo), Co(n, o);
		s && (Co(n, oo), a && (a.svg && n.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Bo(n, 1), a.uncache = 1, lo(r)));
	}
}, No = { clearProps: function(e, t, n, r, i) {
	if (i.data !== "isFromStart") {
		var a = e._pt = new ha(e._pt, t, n, 0, 0, Mo);
		return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1;
	}
} }, Po = [
	1,
	0,
	0,
	1,
	0,
	0
], Fo = {}, Io = function(e) {
	return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
}, Lo = function(e) {
	var t = ho(e, oo);
	return Io(t) ? Po : t.substr(7).match(bn).map(er);
}, Ro = function(e, t) {
	var n = e._gsap || Zn(e), r = e.style, i = Lo(e), a, o, s, c;
	return n.svg && e.getAttribute("transform") ? (s = e.transform.baseVal.consolidate().matrix, i = [
		s.a,
		s.b,
		s.c,
		s.d,
		s.e,
		s.f
	], i.join(",") === "1,0,0,1,0,0" ? Po : i) : (i === Po && !e.offsetParent && e !== Ma && !n.svg && (s = r.display, r.display = "block", a = e.parentNode, (!a || !e.offsetParent && !e.getBoundingClientRect().width) && (c = 1, o = e.nextElementSibling, Ma.appendChild(e)), i = Lo(e), s ? r.display = s : Co(e, "display"), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : Ma.removeChild(e))), t && i.length > 6 ? [
		i[0],
		i[1],
		i[4],
		i[5],
		i[12],
		i[13]
	] : i);
}, zo = function(e, t, n, r, i, a) {
	var o = e._gsap, s = i || Ro(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(" "), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
	n ? s !== Po && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = xo(e), y = x.x + (~v[0].indexOf("%") ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf("%") ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[so] = "0px 0px", a && (wo(a, o, "xOrigin", c, y), wo(a, o, "yOrigin", l, b), wo(a, o, "xOffset", u, o.xOffset), wo(a, o, "yOffset", d, o.yOffset)), e.setAttribute("data-svg-origin", y + " " + b);
}, Bo = function(e, t) {
	var n = e._gsap || new zi(e);
	if ("x" in n && !t && !n.uncache) return n;
	var r = e.style, i = n.scaleX < 0, a = "px", o = "deg", s = getComputedStyle(e), c = ho(e, so) || "0", l = u = d = m = h = g = _ = v = y = 0, u, d, f = p = 1, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, ee, R, z;
	return n.svg = !!(e.getCTM && So(e)), s.translate && ((s.translate !== "none" || s.scale !== "none" || s.rotate !== "none") && (r[oo] = (s.translate === "none" ? "" : "translate3d(" + (s.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") ") + (s.rotate === "none" ? "" : "rotate(" + s.rotate + ") ") + (s.scale === "none" ? "" : "scale(" + s.scale.split(" ").join(",") + ") ") + (s[oo] === "none" ? "" : s[oo])), r.scale = r.rotate = r.translate = "none"), S = Ro(e, n.svg), n.svg && (n.uncache ? (N = e.getBBox(), c = n.xOrigin - N.x + "px " + (n.yOrigin - N.y) + "px", M = "") : M = !t && e.getAttribute("data-svg-origin"), zo(e, M || c, !!M || n.originIsAbsolute, n.smooth !== !1, S)), b = n.xOrigin || 0, x = n.yOrigin || 0, S !== Po && (E = S[0], D = S[1], O = S[2], k = S[3], l = A = S[4], u = j = S[5], S.length === 6 ? (f = Math.sqrt(E * E + D * D), p = Math.sqrt(k * k + O * O), m = E || D ? Va(D, E) * za : 0, _ = O || k ? Va(O, k) * za + m : 0, _ && (p *= Math.abs(Math.cos(_ * Ba))), n.svg && (l -= b - (b * E + x * O), u -= x - (b * D + x * k))) : (z = S[6], ee = S[7], F = S[8], I = S[9], L = S[10], R = S[11], l = S[12], u = S[13], d = S[14], C = Va(z, L), h = C * za, C && (w = Math.cos(-C), T = Math.sin(-C), M = A * w + F * T, N = j * w + I * T, P = z * w + L * T, F = A * -T + F * w, I = j * -T + I * w, L = z * -T + L * w, R = ee * -T + R * w, A = M, j = N, z = P), C = Va(-O, L), g = C * za, C && (w = Math.cos(-C), T = Math.sin(-C), M = E * w - F * T, N = D * w - I * T, P = O * w - L * T, R = k * T + R * w, E = M, D = N, O = P), C = Va(D, E), m = C * za, C && (w = Math.cos(C), T = Math.sin(C), M = E * w + D * T, N = A * w + j * T, D = D * w - E * T, j = j * w - A * T, E = M, A = N), h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0, g = 180 - g), f = er(Math.sqrt(E * E + D * D + O * O)), p = er(Math.sqrt(j * j + z * z)), C = Va(A, j), _ = Math.abs(C) > 2e-4 ? C * za : 0, y = R ? 1 / (R < 0 ? -R : R) : 0), n.svg && (M = e.getAttribute("transform"), n.forceCSS = e.setAttribute("transform", "") || !Io(ho(e, oo)), M && e.setAttribute("transform", M))), Math.abs(_) > 90 && Math.abs(_) < 270 && (i ? (f *= -1, _ += m <= 0 ? 180 : -180, m += m <= 0 ? 180 : -180) : (p *= -1, _ += _ <= 0 ? 180 : -180)), t ||= n.uncache, n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a, n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a, n.z = d + a, n.scaleX = er(f), n.scaleY = er(p), n.rotation = er(m) + o, n.rotationX = er(h) + o, n.rotationY = er(g) + o, n.skewX = _ + o, n.skewY = v + o, n.transformPerspective = y + a, (n.zOrigin = parseFloat(c.split(" ")[2]) || !t && n.zOrigin || 0) && (r[so] = Vo(c)), n.xOffset = n.yOffset = 0, n.force3D = qt.force3D, n.renderTransform = n.svg ? Jo : po ? qo : Uo, n.uncache = 0, n;
}, Vo = function(e) {
	return (e = e.split(" "))[0] + " " + e[1];
}, Ho = function(e, t, n) {
	var r = Ur(t);
	return er(parseFloat(t) + parseFloat(Do(e, "x", n + "px", r))) + r;
}, Uo = function(e, t) {
	t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, qo(e, t);
}, Wo = "0deg", Go = "0px", Ko = ") ", qo = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.z, c = n.rotation, l = n.rotationY, u = n.rotationX, d = n.skewX, f = n.skewY, p = n.scaleX, m = n.scaleY, h = n.transformPerspective, g = n.force3D, _ = n.target, v = n.zOrigin, y = "", b = g === "auto" && e && e !== 1 || g === !0;
	if (v && (u !== Wo || l !== Wo)) {
		var x = parseFloat(l) * Ba, S = Math.sin(x), C = Math.cos(x), w;
		x = parseFloat(u) * Ba, w = Math.cos(x), a = Ho(_, a, S * w * -v), o = Ho(_, o, -Math.sin(x) * -v), s = Ho(_, s, C * w * -v + v);
	}
	h !== Go && (y += "perspective(" + h + Ko), (r || i) && (y += "translate(" + r + "%, " + i + "%) "), (b || a !== Go || o !== Go || s !== Go) && (y += s !== Go || b ? "translate3d(" + a + ", " + o + ", " + s + ") " : "translate(" + a + ", " + o + Ko), c !== Wo && (y += "rotate(" + c + Ko), l !== Wo && (y += "rotateY(" + l + Ko), u !== Wo && (y += "rotateX(" + u + Ko), (d !== Wo || f !== Wo) && (y += "skew(" + d + ", " + f + Ko), (p !== 1 || m !== 1) && (y += "scale(" + p + ", " + m + Ko), _.style[oo] = y || "translate(0, 0)";
}, Jo = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
	s = parseFloat(s), c = parseFloat(c), l = parseFloat(l), l && (l = parseFloat(l), c += l, s += l), s || c ? (s *= Ba, c *= Ba, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= Ba, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = er(b), x = er(x), S = er(S), C = er(C)) : (b = u, C = d, x = S = 0), (v && !~(a + "").indexOf("px") || y && !~(o + "").indexOf("px")) && (v = Do(f, "x", a, "px"), y = Do(f, "y", o, "px")), (p || m || h || g) && (v = er(v + p - (p * b + m * S) + h), y = er(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = er(v + r / 100 * w.width), y = er(y + i / 100 * w.height)), w = "matrix(" + b + "," + x + "," + S + "," + C + "," + v + "," + y + ")", f.setAttribute("transform", w), _ && (f.style[oo] = w);
}, Yo = function(e, t, n, r, i) {
	var a = 360, o = sn(i), s = parseFloat(i) * (o && ~i.indexOf("rad") ? za : 1) - r, c = r + s + "deg", l, u;
	return o && (l = i.split("_")[1], l === "short" && (s %= a, s !== s % (a / 2) && (s += s < 0 ? a : -a)), l === "cw" && s < 0 ? s = (s + a * Ha) % a - ~~(s / a) * a : l === "ccw" && s > 0 && (s = (s - a * Ha) % a - ~~(s / a) * a)), e._pt = u = new ha(e._pt, t, n, r, s, Ja), u.e = c, u.u = "deg", e._props.push(n), u;
}, Xo = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}, Zo = function(e, t, n) {
	var r = Xo({}, n._gsap), i = "perspective,force3D,transformOrigin,svgOrigin", a = n.style, o, s, c, l, u, d, f, p;
	for (s in r.svg ? (c = n.getAttribute("transform"), n.setAttribute("transform", ""), a[oo] = t, o = Bo(n, 1), Co(n, oo), n.setAttribute("transform", c)) : (c = getComputedStyle(n)[oo], a[oo] = t, o = Bo(n, 1), a[oo] = c), Ra) c = r[s], l = o[s], c !== l && i.indexOf(s) < 0 && (f = Ur(c), p = Ur(l), u = f === p ? parseFloat(c) : Do(n, s, c, p), d = parseFloat(l), e._pt = new ha(e._pt, o, s, u, d - u, qa), e._pt.u = p || 0, e._props.push(s));
	Xo(o, r);
};
$n("padding,margin,Width,Radius", function(e, t) {
	var n = "Top", r = "Right", i = "Bottom", a = "Left", o = (t < 3 ? [
		n,
		r,
		i,
		a
	] : [
		n + a,
		n + r,
		i + r,
		i + a
	]).map(function(n) {
		return t < 2 ? e + n : "border" + n + e;
	});
	No[t > 1 ? "border" + e : e] = function(e, t, n, r, i) {
		var a, s;
		if (arguments.length < 4) return a = o.map(function(t) {
			return Oo(e, t, n);
		}), s = a.join(" "), s.split(a[0]).length === 5 ? a[0] : s;
		a = (r + "").split(" "), s = {}, o.forEach(function(e, t) {
			return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0];
		}), e.init(t, s, i);
	};
});
var Qo = {
	name: "css",
	register: vo,
	targetTest: function(e) {
		return e.style && e.nodeType;
	},
	init: function(e, t, n, r, i) {
		var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
		for (m in Na || vo(), this.styles = this.styles || fo(e), C = this.styles.props, this.tween = n, t) if (m !== "autoRound" && (l = t[m], !(Gn[m] && Gi(m, t, n, r, e, i)))) {
			if (f = typeof l, p = No[m], f === "function" && (l = l.call(n, r, e, i), f = typeof l), f === "string" && ~l.indexOf("random(") && (l = si(l)), p) p(this, e, m, l, n) && (S = 1);
			else if (m.substr(0, 2) === "--") c = (getComputedStyle(e).getPropertyValue(m) + "").trim(), l += "", Si.lastIndex = 0, Si.test(c) || (h = Ur(c), g = Ur(l), g ? h !== g && (c = Do(e, m, c, g) + g) : h && (l += h)), this.add(o, "setProperty", c, l, r, i, 0, 0, m), a.push(m), C.push(m, 0, o[m]);
			else if (f !== "undefined") {
				if (s && m in s ? (c = typeof s[m] == "function" ? s[m].call(n, r, e, i) : s[m], sn(c) && ~c.indexOf("random(") && (c = si(c)), Ur(c + "") || c === "auto" || (c += qt.units[m] || Ur(Oo(e, m)) || ""), (c + "").charAt(1) === "=" && (c = Oo(e, m))) : c = Oo(e, m), d = parseFloat(c), _ = f === "string" && l.charAt(1) === "=" && l.substr(0, 2), _ && (l = l.substr(2)), u = parseFloat(l), m in Ka && (m === "autoAlpha" && (d === 1 && Oo(e, "visibility") === "hidden" && u && (d = 0), C.push("visibility", 0, o.visibility), wo(this, o, "visibility", d ? "inherit" : "hidden", u ? "inherit" : "hidden", !u)), m !== "scale" && m !== "transform" && (m = Ka[m], ~m.indexOf(",") && (m = m.split(",")[0]))), v = m in Ra, v) {
					if (this.styles.save(m), w = l, f === "string" && l.substring(0, 6) === "var(--") {
						if (l = ho(e, l.substring(4, l.indexOf(")"))), l.substring(0, 5) === "calc(") {
							var T = e.style.perspective;
							e.style.perspective = l, l = ho(e, "perspective"), T ? e.style.perspective = T : Co(e, "perspective");
						}
						u = parseFloat(l);
					}
					if (y || (b = e._gsap, b.renderTransform && !t.parseTransform || Bo(e, t.parseTransform), x = t.smoothOrigin !== !1 && b.smooth, y = this._pt = new ha(this._pt, o, oo, 0, 1, b.renderTransform, b, 0, -1), y.dep = 1), m === "scale") this._pt = new ha(this._pt, b, "scaleY", b.scaleY, (_ ? nr(b.scaleY, _ + u) : u) - b.scaleY || 0, qa), this._pt.u = 0, a.push("scaleY", m), m += "X";
					else if (m === "transformOrigin") {
						C.push(so, 0, o[so]), l = jo(l), b.svg ? zo(e, l, 0, x, 0, this) : (g = parseFloat(l.split(" ")[2]) || 0, g !== b.zOrigin && wo(this, b, "zOrigin", b.zOrigin, g), wo(this, o, m, Vo(c), Vo(l)));
						continue;
					} else if (m === "svgOrigin") {
						zo(e, l, 1, x, 0, this);
						continue;
					} else if (m in Fo) {
						Yo(this, b, m, d, _ ? nr(d, _ + l) : l);
						continue;
					} else if (m === "smoothOrigin") {
						wo(this, b, "smooth", b.smooth, l);
						continue;
					} else if (m === "force3D") {
						b[m] = l;
						continue;
					} else if (m === "transform") {
						Zo(this, l, e);
						continue;
					}
				} else m in o || (m = _o(m) || m);
				if (v || (u || u === 0) && (d || d === 0) && !Ga.test(l) && m in o) h = (c + "").substr((d + "").length), u ||= 0, g = Ur(l) || (m in qt.units ? qt.units[m] : h), h !== g && (d = Do(e, m, c, g)), this._pt = new ha(this._pt, v ? b : o, m, d, (_ ? nr(d, _ + u) : u) - d, !v && (g === "px" || m === "zIndex") && t.autoRound !== !1 ? Za : qa), this._pt.u = g || 0, v && w !== l ? (this._pt.b = c, this._pt.e = w, this._pt.r = Xa) : h !== g && g !== "%" && (this._pt.b = c, this._pt.r = Ya);
				else if (m in o) ko.call(this, e, m, c, _ ? _ + l : l);
				else if (m in e) this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
				else if (m !== "parseTransform") {
					Pn(m, l);
					continue;
				}
				v || (m in o ? C.push(m, 0, o[m]) : typeof e[m] == "function" ? C.push(m, 2, e[m]()) : C.push(m, 1, c || e[m])), a.push(m);
			}
		}
		S && ma(this);
	},
	render: function(e, t) {
		if (t.tween._time || !Ia()) for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
		else t.styles.revert();
	},
	get: Oo,
	aliases: Ka,
	getSetter: function(e, t, n) {
		var r = Ka[t];
		return r && r.indexOf(",") < 0 && (t = r), t in Ra && t !== so && (e._gsap.x || Oo(e, "x")) ? n && Fa === n ? t === "scale" ? ro : no : (Fa = n || {}) && (t === "scale" ? io : ao) : e.style && !un(e.style[t]) ? eo : ~t.indexOf("-") ? to : oa(e, t);
	},
	core: {
		_removeProperty: Co,
		_getMatrix: Ro
	}
};
ka.utils.checkPrefix = _o, ka.core.getStyleSaver = fo, (function(e, t, n, r) {
	var i = $n(e + "," + t + "," + n, function(e) {
		Ra[e] = 1;
	});
	$n(t, function(e) {
		qt.units[e] = "deg", Fo[e] = 1;
	}), Ka[i[13]] = e + "," + t, $n(r, function(e) {
		var t = e.split(":");
		Ka[t[1]] = i[t[0]];
	});
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"), $n("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(e) {
	qt.units[e] = "px";
}), ka.registerPlugin(Qo);
//#endregion
//#region node_modules/gsap/index.js
var $o = ka.registerPlugin(Qo) || ka;
$o.core.Tween;
//#endregion
//#region src/world3d.js
var es = (e) => () => (e = e * 1664525 + 1013904223 >>> 0, e / 4294967296);
function ts(e, i) {
	let o = es(1983), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = !1, m = !1, g = !0, _ = "street", y = !1, b = !1, x = [], w = !1, E = 0, D = !1, O = 0, j = 0, N = 0, F = .26, I = 0, ee, z = performance.now(), te = 0, B = !1, V = !1, ie = null, ae = null, U = null, oe = null, se = null, ue = null, de = null, me = null, ge = document.createElement("button");
	ge.type = "button", ge.hidden = !0, ge.style.cssText = "position:absolute;right:24px;bottom:36px;z-index:8;padding:12px 18px;border:1px solid #b7a67f;border-radius:3px;background:#353f37e8;color:#efe2bd;font:16px KaiTi,serif;cursor:pointer", ge.onclick = (e) => {
		e.stopPropagation(), y && !f && !w && _ === "street" && oe && U.harbor.toggle(oe);
	}, e.appendChild(ge);
	let ye = document.createElement("div");
	ye.setAttribute("role", "status"), ye.textContent = "正在加载街区…", ye.style.cssText = "position:absolute;inset:0;z-index:9;display:flex;gap:16px;align-items:center;justify-content:center;background:#d9dfdd;color:#354b50;font:18px serif", e.appendChild(ye);
	let xe = null;
	function Se(e) {
		if (!g || V || xe) return;
		xe = e, ye.textContent = "三维场景未能加载，请重新加载。";
		let t = document.createElement("button");
		t.textContent = "重新加载", t.onclick = () => location.reload(), ye.appendChild(t), i.onError?.(e);
	}
	let Ce = new W(-32, 32, 30), Te = new W(0, 0, -25), Ee = /* @__PURE__ */ new Set(), De = {
		x: 0,
		y: 0
	};
	new W();
	let Oe = new W(), ke = new W(), G = new ce({
		antialias: !0,
		powerPreference: "high-performance"
	});
	G.domElement.style.visibility = "hidden", G.info.autoReset = !1, G.setPixelRatio(Math.min(devicePixelRatio, 2)), G.setClearColor("#8da2b2"), G.shadowMap.enabled = !0, G.shadowMap.type = 1, G.toneMapping = 4, G.toneMappingExposure = 1.05, e.appendChild(G.domElement);
	let Ae = new Dt(), je = new k(G), Me = je.fromScene(Ae, .04);
	Ae.dispose(), je.dispose(), G.domElement.setAttribute("aria-label", "可沿街行走并进入礼堂的三维蛇口");
	let Ne = new he();
	if (Ne.background = new R("#8da2b2"), Ne.fog = new h("#8da2b2", .0035), new URLSearchParams(location.search).get("stage") === "whitebox") {
		let e = new C({
			color: "#d6dadd",
			roughness: .9
		});
		c.add(e), Ne.overrideMaterial = e;
	}
	let K = new u(51, 1, .1, 1400);
	K.position.set(0, 3.4, 16), Ne.add(K);
	let Pe = new p("#cbdbea", "#6b7379", 1.15);
	Ne.add(Pe);
	let Fe = new r("#fff0d5", 3.5);
	Fe.position.set(-35, 32, 5), Fe.target.position.set(0, 0, -25), Fe.castShadow = !0, Fe.shadow.mapSize.set(2048, 2048), Object.assign(Fe.shadow.camera, {
		left: -65,
		right: 65,
		top: 75,
		bottom: -75,
		near: .1,
		far: 180
	}), Fe.shadow.bias = -15e-5, Fe.shadow.normalBias = .045, Ne.add(Fe, Fe.target);
	let Ie = new r("#b4d6dd", .65);
	Ie.position.set(25, 15, -45), Ne.add(Ie);
	function Le(e, t = 512, n = 512) {
		let r = document.createElement("canvas");
		r.width = t, r.height = n, e(r.getContext("2d"), t, n);
		let i = new le(r);
		return i.colorSpace = A, i.anisotropy = 4, s.add(i), i;
	}
	let Re = Le((e, t, n) => {
		e.fillStyle = "#ded8c9", e.fillRect(0, 0, t, n);
		let r = es(41);
		for (let i = 0; i < 24e3; i++) e.fillStyle = `rgba(${r() > .5 ? "255,255,235" : "65,56,42"},${r() * .15})`, e.fillRect(r() * t, r() * n, r() * 3 + 1, r() * 3 + 1);
		for (let i = 0; i < 35; i++) e.fillStyle = "rgba(80,68,45,.025)", e.fillRect(r() * t, 0, r() * 25 + 2, n);
	}), ze = Le((e, t, n) => {
		e.fillStyle = "#b69a76", e.fillRect(0, 0, t, n);
		for (let r = 0; r < 650; r++) {
			let r = o() * n;
			e.strokeStyle = `rgba(51,28,14,${o() * .23})`, e.beginPath(), e.moveTo(0, r);
			for (let n = 0; n <= t; n += 20) e.lineTo(n, r + Math.sin(n * .03 + r) * 3);
			e.stroke();
		}
	}), Be = Le((e, t, n) => {
		e.fillStyle = "#b5b3a6", e.fillRect(0, 0, t, n);
		for (let t = 0; t < 8; t++) for (let n = 0; n < 4; n++) {
			let r = n * 128 + t % 2 * 64;
			e.fillStyle = `hsl(47,8%,${64 + o() * 5}%)`, e.fillRect(r, t * 64, 125, 61), e.strokeStyle = "#999b8f", e.strokeRect(r + 1, t * 64 + 1, 122, 58);
		}
		for (let r = 0; r < 5e3; r++) e.fillStyle = "rgba(70,67,53,.09)", e.fillRect(o() * t, o() * n, 2, 1);
	});
	Be.wrapS = Be.wrapT = pe, Be.repeat.set(1, 12);
	function Ve(e, t = {}) {
		let n = new C({
			color: e,
			roughness: .87,
			...t
		});
		return c.add(n), n;
	}
	let q = {
		cream: Ve("#ece1bc", {
			map: Re,
			bumpMap: Re,
			bumpScale: .025
		}),
		ochre: Ve("#d9ba78", { map: Re }),
		white: Ve("#e1e0cd", { map: Re }),
		green: Ve("#536e5e", { map: Re }),
		blue: Ve("#799b9c", { map: Re }),
		pink: Ve("#c9a392", { map: Re }),
		wood: Ve("#c5ab86", {
			map: ze,
			bumpMap: ze,
			bumpScale: .02
		}),
		darkwood: Ve("#8a7052", { map: ze }),
		roof: Ve("#5e635e"),
		roofdark: Ve("#665f51"),
		iron: Ve("#425650", {
			metalness: .3,
			roughness: .65
		}),
		glass: Ve("#304a47", {
			metalness: .35,
			roughness: .35
		}),
		stone: Ve("#b3b4a4"),
		road: Ve("#d3d3c4", {
			map: Be,
			bumpMap: Be,
			bumpScale: .025
		}),
		red: Ve("#a05238"),
		paper: Ve("#e9ddba"),
		leaves: Ve("#405b35"),
		leaves2: Ve("#647746"),
		flowers: Ve("#b3717c"),
		brass: Ve("#a08c57", {
			metalness: .45,
			roughness: .5
		}),
		black: Ve("#26332f")
	}, Ue = new t(), J = new t(), Ke = new t(), qe = new t(), Je = {
		street: Ue,
		hall: J,
		office: Ke,
		press: qe
	};
	Ne.add(Ue, J, Ke, qe), J.visible = Ke.visible = qe.visible = !1;
	let Ye = {}, Xe = [], Ze = [], Qe = [
		{
			id: "hall",
			name: "职工礼堂"
		},
		{
			id: "press",
			name: "蛇口通讯"
		},
		{
			id: "office",
			name: "行政办公楼"
		}
	].map((e) => ({
		...e,
		p: new W(),
		door: new W()
	}));
	function $e(e, t, r, i = 0, a = 0, o = 0) {
		l.add(e);
		let s = new n(e, t);
		return s.position.set(i, a, o), s.castShadow = !0, s.receiveShadow = !0, r.add(s), s;
	}
	let et = new ve(1, 1, 1);
	l.add(et);
	function Y(e, t, r, i, a, o, s, c) {
		let l = new n(et, c);
		return l.scale.set(t, r, i), l.position.set(a, o, s), l.castShadow = !0, l.receiveShadow = !0, e.add(l), l;
	}
	function X(e, t, n, r, i, a, o, s = 10) {
		return $e(new we(t, t * .94, n, s), o, e, r, i, a);
	}
	function at(e, t, n, r, i) {
		let a = new W(...t), o = new W(...n), s = o.clone().sub(a), c = X(e, r, s.length(), 0, 0, 0, i, 6);
		return c.position.copy(a.add(o).multiplyScalar(.5)), c.quaternion.setFromUnitVectors(new W(0, 1, 0), s.normalize()), c;
	}
	function ot(e, t, n, r, i, a, o, s = "#e6dfc0", c = "#3f5143", l = 70) {
		let u = Ve("#ffffff", {
			map: Le((e, n, r) => {
				e.fillStyle = s, e.fillRect(0, 0, n, r), e.strokeStyle = c, e.lineWidth = 5, e.strokeRect(12, 12, n - 24, r - 24), e.fillStyle = c, e.textAlign = "center", e.textBaseline = "middle", e.font = `${l}px "Songti SC",serif`, e.fillText(t, n / 2, r / 2, n - 45);
			}, 1024, 256),
			roughness: .9
		});
		return $e(new T(n, r), u, e, i, a, o);
	}
	function Z(e, t, n, r, i = Xe) {
		i.push(new H(new W(e - n / 2, -.1, t - r / 2), new W(e + n / 2, 9, t + r / 2)));
	}
	function st(e, t, n, r, i, o, s = q.roof) {
		let c = new L();
		c.setAttribute("position", new a([
			-t / 2,
			0,
			-n / 2,
			t / 2,
			0,
			-n / 2,
			0,
			t * .28,
			-n / 2,
			-t / 2,
			0,
			n / 2,
			t / 2,
			0,
			n / 2,
			0,
			t * .28,
			n / 2
		], 3)), c.setIndex([
			0,
			1,
			2,
			3,
			5,
			4,
			0,
			2,
			5,
			0,
			5,
			3,
			2,
			1,
			4,
			2,
			4,
			5
		]), c.computeVertexNormals(), $e(c, s, e, r, i, o);
		for (let a = 0; a <= n; a += .32) at(e, [
			r - t / 2,
			i,
			o - n / 2 + a
		], [
			r,
			i + t * .28,
			o - n / 2 + a
		], .025, q.roofdark), at(e, [
			r,
			i + t * .28,
			o - n / 2 + a
		], [
			r + t / 2,
			i,
			o - n / 2 + a
		], .025, q.roofdark);
	}
	let ct = rt();
	c.add(ct);
	let lt = Ge({
		materials: c,
		geometries: l,
		textures: s
	}), ut = lt.backdrop(Ne, ct, Se), ft = Be.clone();
	s.add(ft), ft.repeat.set(3, 5), Y(J, 16, .25, 25, 0, -.15, 0, Ve("#c1bca9", {
		map: ft,
		roughness: .92
	})), Y(J, 16, .2, 25, 0, 7.2, 0, q.darkwood), Y(J, .3, 7.2, 25, 8, 3.6, 0, q.cream), Y(J, .32, 1.5, 25, 7.96, .75, 0, q.green), Y(J, 16, 7.2, .3, 0, 3.6, -12.5, q.cream), Y(J, 6.8, 7.2, .3, -4.6, 3.6, 12.5, q.cream), Y(J, 6.8, 7.2, .3, 4.6, 3.6, 12.5, q.cream), Y(J, 2.4, 3.7, .3, 0, 5.35, 12.5, q.cream), Y(J, .3, 1.5, 25, -8, .75, 0, q.green), Y(J, .3, 1.7, 25, -8, 6.35, 0, q.cream);
	for (let e = -11.5; e < 12; e += 4) {
		Y(J, .35, 4, 1.2, -8, 3.5, e, q.cream);
		for (let t of [
			-1.4,
			0,
			1.4
		]) Y(J, .15, 3.7, .09, -8, 3.45, e + 2 + t, q.wood);
		for (let t of [
			1.6,
			3.45,
			5.3
		]) Y(J, .18, .1, 2.8, -8, t, e + 2, q.wood);
	}
	for (let e = -10; e < 12; e += 4) Y(J, 16, .32, .25, 0, 6.9, e, q.darkwood), at(J, [
		-7.7,
		5.9,
		e
	], [
		0,
		7.1,
		e
	], .12, q.wood), at(J, [
		0,
		7.1,
		e
	], [
		7.7,
		5.9,
		e
	], .12, q.wood), X(J, .025, 1.1, 0, 6.25, e, q.iron, 6), $e(new be(.4, .25, 16), q.green, J, 0, 5.55, e);
	Y(J, 13, .6, 4, 0, .3, -10.2, q.wood);
	for (let e = 0; e < 3; e++) Y(J, 4, .15, 1.4 - e * .35, 0, .075 + e * .15, -7.65 - e * .25, q.wood);
	let mt = Ve("#794335", { roughness: 1 }), ht = new T(13, 5.7, 100, 4);
	for (let e = 0; e < ht.attributes.position.count; e++) {
		let t = ht.attributes.position.getX(e);
		ht.attributes.position.setZ(e, .14 * Math.sin(t * 9) + .03 * Math.sin(t * 23));
	}
	ht.computeVertexNormals(), $e(ht, mt, J, 0, 3.8, -12.1), ot(J, "管 委 会 直 选", 8, .75, 0, 5.55, -11.85, "#a9543c", "#e7dbaf", 80), Y(J, 2, 1.15, 1, 0, 1.15, -10, q.wood), Y(J, 2.15, .13, 1.15, 0, 1.79, -10, q.darkwood);
	function gt(e, n) {
		let r = new t();
		J.add(r), Y(r, .8, .12, .8, e, .55, n, q.wood);
		for (let t of [-.32, .32]) for (let i of [-.32, .32]) Y(r, .07, .6, .07, e + t, .28, n + i, q.darkwood);
		for (let t of [-.32, .32]) Y(r, .065, .9, .065, e + t, 1, n + .33, q.wood);
		for (let t of [
			.86,
			1.13,
			1.36
		]) Y(r, .7, .09, .05, e, t, n + .35, q.wood);
	}
	for (let e = 0; e < 6; e++) for (let t = 0; t < 8; t++) {
		let n = t < 4 ? -5.8 + t * 1.15 : 2.35 + (t - 4) * 1.15, r = 8 - e * 1.85;
		gt(n, r), Z(n, r, .85, 1, Ze);
	}
	Y(J, 3, .15, 1.5, 2, .9, -4, q.wood);
	for (let e of [.65, 3.35]) for (let t of [-4.6, -3.4]) Y(J, .12, .9, .12, e, .45, t, q.darkwood);
	Z(2, -4, 3, 1.5, Ze);
	let _t = new t();
	_t.position.set(2.6, .98, -4), J.add(_t);
	let vt = Ve("#703b2d", {
		map: ze,
		bumpMap: ze,
		bumpScale: .015
	});
	for (let e of [-.34, .34]) Y(_t, 1, .9, .06, 0, .45, e, vt);
	for (let e of [-.47, .47]) Y(_t, .06, .9, .65, e, .45, 0, vt);
	Y(_t, 1, .06, .7, 0, .03, 0, vt);
	for (let e of [-.21, .21]) Y(_t, 1.08, .08, .35, 0, .94, e, vt);
	for (let e of [-.48, .48]) Y(_t, .12, .08, .07, e, .94, 0, vt);
	ot(_t, "投 票 箱", .8, .3, 0, .5, .375, "#d8c39b", "#713f2e", 125);
	for (let e of [-.45, .45]) Y(_t, .025, .85, .018, e, .47, .38, q.brass);
	let St = new T(.7, .92, 8, 24), Ct = new Float32Array(St.attributes.position.array);
	l.add(St);
	let wt, Ot = Ve("#ede1c5", {
		side: 2,
		roughness: 1
	}), kt = $e(St, Ot, J, 1.35, .99, -3.8);
	kt.rotation.set(-Math.PI / 2, 0, -.15);
	function At(e = "") {
		wt && (s.delete(wt), wt.dispose()), wt = Le((t, n, r) => {
			t.fillStyle = "#ede1c5", t.fillRect(0, 0, n, r), t.strokeStyle = "#8b7a61", t.strokeRect(20, 20, n - 40, r - 40), t.fillStyle = "#6d3b2b", t.textAlign = "center", t.font = "bold 45px \"Songti SC\",serif", t.fillText("选 票", n / 2, 90), t.font = "18px serif", t.fillText("蛇口工业区 · 体验样章", n / 2, 135), [
				"张国栋",
				"陈慧芳",
				"刘德明"
			].forEach((r, i) => {
				t.fillStyle = "#413c2c", t.font = "28px serif", t.fillText(r, n * .4, 245 + i * 100), t.strokeRect(n * .7, 215 + i * 100, 29, 29), r === e && (t.strokeStyle = "#963f2e", t.lineWidth = 4, t.beginPath(), t.moveTo(n * .7 + 4, 230 + i * 100), t.lineTo(n * .7 + 15, 240 + i * 100), t.lineTo(n * .7 + 35, 208 + i * 100), t.stroke(), t.lineWidth = 1, t.strokeStyle = "#8b7a61");
			});
		}, 512, 640), Ot.map = wt, Ot.needsUpdate = !0;
	}
	At();
	let jt = {
		office: [],
		press: []
	};
	function Mt(e, n) {
		Y(e, 12, .24, 15, 0, -.15, 0, q.wood), Y(e, 12, .2, 15, 0, 5.2, 0, q.cream), Y(e, .25, 5.2, 15, 6, 2.6, 0, q.cream), Y(e, .3, 1.25, 15, 5.95, .625, 0, q.green), Y(e, 12, 5.2, .25, 0, 2.6, -7.5, q.cream);
		for (let t of [-3.5, 3.5]) Y(e, 5, 5.2, .25, t, 2.6, 7.5, q.cream);
		Y(e, 2, 2.3, .25, 0, 4.05, 7.5, q.cream), Y(e, .25, 1.3, 15, -6, .65, 0, q.green), Y(e, .25, 1.2, 15, -6, 4.6, 0, q.cream);
		for (let t = -6.6; t < 7; t += 3.3) {
			Y(e, .28, 2.7, .7, -6, 2.65, t, q.cream);
			for (let n of [
				1.35,
				2.65,
				3.95
			]) Y(e, .16, .07, 2.6, -6, n, t + 1.65, q.wood);
			for (let n of [
				.35,
				1.65,
				2.95
			]) Y(e, .16, 2.6, .07, -6, 2.65, t + n, q.wood);
		}
		let r = new t();
		e.add(r), Y(r, 3, .12, 1.4, 1.7, .85, -2.5, q.wood);
		for (let e of [.4, 3]) for (let t of [-3.05, -1.95]) Y(r, .12, .83, .12, e, .42, t, q.darkwood);
		Y(r, .85, .65, 1.2, 2.65, .43, -2.5, q.wood), Ye[n + "-desk"] = r, Z(1.7, -2.5, 3, 1.4, jt[n]);
		for (let t = 0; t < 5; t++) {
			let n = Y(e, .55, .015, .75, .9 + t * .12, .94 + t * .016, -2.25, q.paper);
			n.rotation.y = t * .13;
		}
		X(e, .1, .2, 2.8, 1.03, -2.65, q.white, 16), Y(e, .55, .08, .4, 1.9, .98, -2.75, q.black);
		for (let t = -5; t < 5; t += 2.2) {
			Y(e, 1.2, 2.7, 1, 5, 1.35, t, q.green);
			for (let n of [
				.55,
				1.25,
				1.95
			]) Y(e, 1.1, .04, .03, 5, n, t + .51, q.iron), Y(e, .3, .05, .07, 5, n + .25, t + .55, q.brass);
			Z(5, t, 1.2, 1, jt[n]);
		}
		Y(e, 5, 2, .12, 0, 2.9, -7.32, q.darkwood), ot(e, n === "press" ? "蛇口通讯 · 编辑室" : "工业区 · 工作会议", 4.6, .55, 0, 3.4, -7.23, "#e1d6b3", "#415b4a", 80);
		for (let t = 0; t < 4; t++) ot(e, n === "press" ? [
			"来信",
			"采访",
			"校样",
			"刊发"
		][t] : [
			"建设",
			"生产",
			"生活",
			"改革"
		][t], .8, .65, -1.6 + t * 1.06, 2.65, -7.22, "#ddd4b8", "#5d5a43", 120);
		if (n === "press") {
			Y(e, 2, 1.1, 1.7, -3, .55, -4, q.iron);
			for (let t of [-4.5, -3.6]) {
				let n = X(e, .23, 2, -3, 1.3, t, q.black, 18);
				n.rotation.z = Math.PI / 2;
			}
			Y(e, 2.1, .08, 1.4, -3, .75, -2.7, q.wood);
			for (let t = 0; t < 6; t++) Y(e, .9, .045, 1.1, -3, .82 + t * .05, -2.7, q.paper);
			Z(-3, -3.6, 2.2, 3, jt[n]);
		} else {
			Y(e, 3, .12, 1.4, -2.8, .8, 2, q.wood);
			for (let t of [-4, -1.6]) for (let n of [1.5, 2.5]) Y(e, .1, .8, .1, t, .4, n, q.darkwood);
			Z(-2.8, 2, 3, 1.4, jt[n]), ot(e, "蛇口工业区 · 建设示意", 3.5, 1.8, -2.8, 2.8, -7.2, "#bbc5b1", "#536354", 64);
		}
		for (let t of [-3, 3]) X(e, .02, .6, 0, 4.7, t, q.iron, 6), $e(new be(.35, .2, 12), q.green, e, 0, 4.35, t);
		Y(e, 8, .3, 28, -11, -.4, 0, q.stone), Y(e, 6, 4, 5, -14, 2, -6, q.ochre), st(e, 6.4, 5.4, -14, 4, -6);
	}
	Mt(Ke, "office");
	let Nt = Tt({
		group: qe,
		materials: c,
		geometries: l,
		textures: s,
		collision: Z,
		colliders: jt.press
	});
	Et(Nt, {
		group: qe,
		textures: s,
		materials: c
	}), lt.roomOutlook(qe), lt.roomOutlook(Ke), lt.hallDetails(J);
	function Ft(e, n = 1) {
		let r = new t();
		return e.add(r), r.scale.setScalar(n), {
			group: r,
			legs: [],
			arms: []
		};
	}
	let It = Ft(Ne), Rt = xt(It.group, [...It.group.children], Se);
	It.group.position.set(0, 0, 9);
	let Q = It.group.position, zt = [];
	for (let e = 0; e < 2; e++) {
		let t = Ft(Ue, .9 + o() * .1);
		t.group.position.set(e % 2 ? -4.9 : 4.9, .18, 12 - e * 15), t.group.rotation.y = e % 2 ? Math.PI : 0, zt.push(t);
	}
	let Bt = bt(zt[0].group, [...zt[0].group.children], { maxAnisotropy: G.capabilities.getMaxAnisotropy() }), Ut = bt(zt[1].group, [...zt[1].group.children], {
		maxAnisotropy: G.capabilities.getMaxAnisotropy(),
		file: "npc-older-runtime.glb",
		...new URLSearchParams(location.search).get("layout") === "legacy" ? {
			x: -10.2,
			minZ: 8,
			maxZ: 25
		} : {
			x: -3.6,
			minZ: 3,
			maxZ: 24
		},
		speed: .62,
		phaseOffset: 9
	});
	function Gt(e, t = []) {
		e.updateMatrixWorld(!0);
		let r = /* @__PURE__ */ new Map(), i = [];
		e.traverse((e) => {
			if (!e.isMesh || t.some((t) => t === e || t.getObjectById(e.id))) return;
			let n = e.geometry.clone();
			if (n.attributes.uv || n.setAttribute("uv", new P(new Float32Array(n.attributes.position.count * 2), 2)), n.index) {
				let e = n;
				n = n.toNonIndexed(), e.dispose();
			}
			n.applyMatrix4(e.matrixWorld);
			let a = e.material.uuid;
			r.has(a) || r.set(a, {
				m: e.material,
				geos: []
			}), r.get(a).geos.push(n), i.push(e);
		}), i.forEach((e) => e.parent.remove(e));
		for (let t of r.values()) {
			let r = fe(t.geos, !1);
			if (t.geos.forEach((e) => e.dispose()), r) {
				l.add(r);
				let i = new n(r, t.m);
				i.castShadow = !0, i.receiveShadow = !0, e.add(i);
			}
		}
	}
	Gt(J, [kt]), Gt(Ke, [Ye["office-desk"]]), Gt(qe);
	let Kt = yt(async (e, t) => {
		if (!g) return;
		e.name = "USER_EDITED_STREET_" + t.version, e.updateMatrixWorld(!0);
		let n = [];
		e.traverse((e) => {
			if (e.isMesh) {
				e.castShadow = e.receiveShadow = !0, e.name.startsWith("Sea_Static") && (e.material = ct, e.castShadow = !1, n.push(e));
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) for (let e of Object.values(t)) e?.isTexture && (e.anisotropy = Math.min(16, G.capabilities.getMaxAnisotropy()), e.needsUpdate = !0);
			}
		});
		for (let e of Ue.children) zt.some((t) => t.group === e) || (e.visible = !1);
		for (let n of t.buildings) {
			e.getObjectByName(n.name)?.removeFromParent();
			let t = it(n);
			t.traverse((e) => {
				if (e.isMesh) {
					l.add(e.geometry);
					for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
						c.add(t);
						for (let e of Object.values(t)) e?.isTexture && s.add(e);
					}
				}
			}), e.add(t);
		}
		if (U = We(e, t, {
			anisotropy: Math.min(8, G.capabilities.getMaxAnisotropy()),
			...new URLSearchParams(location.search).get("stage") === "whitebox" ? { textureFactory: () => null } : {}
		}), await nt(e, U, { alive: () => g }), !g) return;
		de && U.restored?.apply(de), ct.uniforms.coast.value = U.compact ? -34 : -17;
		let r = (e, t) => {
			let n = new H().setFromObject(e);
			return {
				min: n.min.toArray(),
				max: n.max.toArray(),
				kind: t
			};
		};
		se = {
			compact: U.compact,
			referenceModels: e.userData.referenceModels,
			coast: U.compact ? -34 : -17,
			areas: t.walkAreas,
			footprints: [
				...t.buildings.map((e) => ({
					...e,
					kind: "civic"
				})),
				...U.residences.instances.map((e) => r(e, "housing")),
				...U.village.houses.map((e) => r(e, "village")),
				...U.fleet.vessels.map((e) => r(e, "boat")),
				...U.harbor.group.children.filter((e) => e.name.startsWith("CorrugatedContainer")).map((e) => r(e, "cargo")),
				...U.restored ? [
					r(U.restored.school, "school"),
					{
						min: [
							86.5,
							0,
							-20.5
						],
						max: [
							101.7,
							0,
							-15.5
						],
						kind: "pier"
					},
					{
						min: [
							104,
							0,
							-39
						],
						max: [
							112,
							10,
							3
						],
						kind: "boat"
					}
				] : []
			]
		}, ie = t.walkAreas, ae = t.places ? t : null, e.traverse((e) => {
			if (e.isMesh) {
				l.add(e.geometry);
				for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
					c.add(t);
					for (let e of Object.values(t)) e?.isTexture && s.add(e);
				}
			}
		}), n.forEach((e) => {
			e.visible = !1;
		}), lt.facades(e, t), e.updateMatrixWorld(!0), Gt(e, [
			...n,
			...U.harbor.moving,
			...U.fleet.vessels,
			...U.restored ? [U.restored.root] : []
		]), Ue.add(e), U.compact && new URLSearchParams(location.search).get("stage") !== "whitebox" && (ue = tt(e, {
			materials: c,
			geometries: l,
			textures: s
		})), Xe.splice(0, Xe.length, ...U.colliders);
		let i = {
			hall: "Building_Hall",
			press: "Building_Press_24m",
			office: "Building_Office"
		};
		for (let e of Qe) {
			let n = t.buildings.find((t) => t.name === i[e.id]);
			if (!n) continue;
			let r = n.min[0] + n.max[0] > 0 ? -1 : 1;
			n.door ? e.door.fromArray(n.door) : e.door.set((r < 0 ? n.min[0] : n.max[0]) + r * 1.1, 0, (n.min[2] + n.max[2]) / 2), e.p.copy(e.door).add(new W(0, Math.min(6, n.max[1] * .65), 0));
		}
		for (let e of t.places || []) Qe.push({
			id: e.id,
			name: e.name,
			door: new W(...e.point),
			p: new W(...e.point).add(new W(0, 2.5, 0))
		});
		for (let e = 1; e < zt.length; e++) {
			let n = t.actors[e];
			n ? (zt[e].group.position.fromArray(n.position), zt[e].baseZ = n.position[2]) : zt[e].group.visible = !1;
		}
		_ === "street" && t.spawn && Q.fromArray(t.spawn);
		let a = new URLSearchParams(location.search);
		_ === "street" && a.has("review") && (a.get("harbor") === "1" && U.harbor.gates.length && (Q.copy(U.harbor.gates[0].point).add(new W(1.7, 0, 0)), N = Math.PI / 2), a.get("boats") === "1" && (Q.set(U.compact ? -31 : -34, .1, 12.3), N = Math.PI / 2, F = .4), a.get("homes") === "1" && (Q.set(...U.compact ? [
			22,
			.1,
			-22
		] : [
			1.4,
			.1,
			-40.5
		]), N = U.compact ? 0 : -Math.PI / 2, F = .42), a.get("village") === "1" && (Q.set(...U.compact ? [
			53.2,
			.1,
			-2
		] : [
			-64,
			.1,
			-108
		]), N = 0, F = .4));
		let o = new H();
		for (let e of t.buildings) o.union(new H(new W(...e.min), new W(...e.max)));
		U.compact || o.union(new H().setFromObject(U.village.group)), o.getCenter(Te), Te.y = 2, Ce.copy(Te).add(new W(-65, 62, 83)), B = !0;
	}, Se), qt = new Lt(G, new M(800, 500, {
		samples: 4,
		type: re
	})), Jt = new Vt(Ne, K, 800, 500, 12);
	Jt.kernelRadius = 1.8, Jt.minDistance = .003, Jt.maxDistance = .13;
	let Yt = new URLSearchParams(location.search).get("quality") === "cinematic", Xt = new Ht(Ne, K);
	qt.addPass(Xt), qt.addPass(Jt), Jt.enabled = Yt;
	let Zt = new Pt({
		uniforms: {
			tDiffuse: { value: null },
			strength: { value: 1 }
		},
		vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
		fragmentShader: "uniform sampler2D tDiffuse; uniform float strength; varying vec2 vUv;\n    void main(){vec4 pixel=texture2D(tDiffuse,vUv);vec3 original=pixel.rgb;\n      float luma=dot(original,vec3(.2126,.7152,.0722));\n      vec3 colour=mix(vec3(luma),original,1.04);\n      float shadow=1.-smoothstep(.08,.65,luma);\n      colour*=mix(vec3(1.04,1.01,.95),vec3(.93,.99,1.06),shadow);\n      gl_FragColor=vec4(mix(original,colour,strength),pixel.a);}"
	});
	qt.addPass(Zt);
	let Qt = new Wt();
	qt.addPass(Qt);
	function $t() {
		let t = e.clientWidth, n = e.clientHeight;
		G.setSize(t, n), K.aspect = t / n, K.updateProjectionMatrix(), qt.setSize(t, n);
	}
	let en = new ResizeObserver($t);
	en.observe(e), $t();
	let tn = new W(), nn = new W(), rn = "", an = null, on = new t();
	on.visible = !1, Ne.add(on);
	{
		let e = new ne(.9, 1.15, 48), t = new S({
			color: "#f2c46d",
			transparent: !0,
			opacity: .85,
			side: 2,
			depthWrite: !1
		}), r = new we(.55, .75, 7, 24, 1, !0), i = new S({
			color: "#ffe2a0",
			transparent: !0,
			opacity: .16,
			side: 2,
			depthWrite: !1
		});
		l.add(e), l.add(r), c.add(t), c.add(i);
		let a = new n(e, t);
		a.rotation.x = -Math.PI / 2, a.position.y = .06;
		let o = new n(r, i);
		o.position.y = 3.5, on.add(a, o), on.userData.ring = a;
	}
	let sn = (e) => {
		if (!e.target?.closest("input,textarea,[role=\"dialog\"]") && ([
			"KeyW",
			"KeyA",
			"KeyS",
			"KeyD",
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight",
			"Space"
		].includes(e.code) && e.preventDefault(), Ee.add(e.code), e.code === "KeyE" && y && !w && !f)) {
			if (_ === "street" && oe && rn !== "story" && !e.repeat) {
				U.harbor.toggle(oe);
				return;
			}
			_ === "street" && [
				"hall",
				"press",
				"office"
			].includes(rn) && i.onRequestEnter(rn), ["office", "press"].includes(_) && rn === "document" && i.onRequestDocument(_), _ === "hall" && rn === "ballot" && i.onRequestBallot(), _ !== "street" && rn === "exit" && i.onRequestExit(), rn === "story" && an && i.onRequestStory?.(an.id);
		}
	}, cn = (e) => Ee.delete(e.code), ln = () => {
		Ee.clear(), De.x = De.y = 0, D = !1;
	};
	window.addEventListener("keydown", sn), window.addEventListener("keyup", cn), window.addEventListener("blur", ln);
	let un = (e) => {
		e.button !== 0 || !y || w || f || (D = !0, O = e.clientX, j = e.clientY, I = 0, G.domElement.setPointerCapture(e.pointerId));
	}, dn = (e) => {
		if (!D) return;
		let t = e.clientX - O, n = e.clientY - j;
		I += Math.abs(t) + Math.abs(n), N -= t * .004, F = v.clamp(F + n * .002, .04, .7), O = e.clientX, j = e.clientY;
	}, fn = () => D = !1;
	G.domElement.addEventListener("pointerdown", un), G.domElement.addEventListener("pointermove", dn), G.domElement.addEventListener("pointerup", fn), G.domElement.addEventListener("pointercancel", fn);
	function pn() {
		return _ === "street" ? Xe : _ === "hall" ? Ze : jt[_];
	}
	function mn(e, t) {
		if (["office", "press"].includes(_) && (e < -5.5 || e > 5.5 || t > 7 || t < -6.8)) return !1;
		if (_ === "street") {
			if (ie) {
				if (!ie.some((n) => e > n.min[0] + .15 && e < n.max[0] - .15 && t > n.min[2] + .15 && t < n.max[2] - .15)) return !1;
			} else if (e < -15 || e > 6.5 || t > 24 || t < -92) return !1;
		}
		return _ === "hall" && (e < -7.5 || e > 7.5 || t > 12 || t < -7.2) ? !1 : !pn().some((n) => e > n.min.x - .25 && e < n.max.x + .25 && t > n.min.z - .25 && t < n.max.z + .25);
	}
	function hn(e) {
		if (!g) return;
		if (ee = requestAnimationFrame(hn), xe || V && (document.hidden || f || !y) && te > 0) {
			z = e;
			return;
		}
		let t = Math.min((e - z) / 1e3, .045);
		z = e;
		let n = 0, r = 0, a = 0;
		if (B && y && !w && !f && !m) {
			let e = (Ee.has("KeyW") || Ee.has("ArrowUp") ? 1 : 0) - (Ee.has("KeyS") || Ee.has("ArrowDown") ? 1 : 0) - De.y, i = (Ee.has("KeyD") || Ee.has("ArrowRight") ? 1 : 0) - (Ee.has("KeyA") || Ee.has("ArrowLeft") ? 1 : 0) + De.x;
			if (Math.abs(e) + Math.abs(i) > .02) x = [], n = i * Math.cos(N) - e * Math.sin(N), r = -e * Math.cos(N) - i * Math.sin(N);
			else if (x.length) {
				let e = x[0], t = Math.hypot(e.x - Q.x, e.z - Q.z);
				t < .25 ? x.shift() : (n = (e.x - Q.x) / t, r = (e.z - Q.z) / t);
			}
			let o = Math.hypot(n, r);
			if (o > .01) {
				n /= Math.max(1, o), r /= Math.max(1, o), a = Ee.has("ShiftLeft") || x.length ? 6.5 : 3.8;
				let e = Q.x + n * a * t, i = Q.z + r * a * t;
				mn(e, Q.z) && (Q.x = e), mn(Q.x, i) && (Q.z = i), It.group.rotation.y = Math.atan2(-n, -r), E += t * 10;
			}
		}
		if (_ === "street" && ie) {
			let e = ie.filter((e) => Q.x > e.min[0] && Q.x < e.max[0] && Q.z > e.min[2] && Q.z < e.max[2]).map((e) => Math.max(0, e.max[1]));
			e.length && (Q.y = v.lerp(Q.y, Math.max(...e), 1 - Math.exp(-t * 14)));
		}
		if (It.legs.forEach((e, t) => e.rotation.x = Math.sin(E + t * Math.PI) * .43 * (a > 0)), It.arms.forEach((e, t) => e.rotation.x = Math.sin(E + t * Math.PI) * -.3 * (a > 0)), Rt.update(a > 0, E, t), U && (U.update(t, e * .001), oe = y && !f && !m && !w && _ === "street" ? U.harbor.nearest(Q) : null, ge.hidden = !oe, oe && (ge.textContent = "E · " + (oe.target > .5 ? "关闭集装箱门" : "打开集装箱门"))), Bt.update(t, y && !f && !w && _ === "street"), Ut.update(t, y && !f && !w && _ === "street"), zt.forEach((t, n) => {
			if (n === 0 && Bt.ready || n === 1 && Ut.ready) return;
			let r = e * 5e-4 + n;
			t.group.position.z = (t.baseZ ?? 12 - n * 15) + Math.sin(r * .22) * 3, t.legs.forEach((e, t) => e.rotation.x = Math.sin(r * 4 + t * Math.PI) * .25);
		}), ct.uniforms.time.value = e * .001, !w && !m) {
			tn.copy(Q).add(new W(-Math.sin(N) * 1.6, 2.05, -Math.cos(N) * 1.6));
			let e = _ === "street" ? 5.7 : 4.3;
			nn.set(Q.x + Math.sin(N) * e, Q.y + 1.8 + F * 4, Q.z + Math.cos(N) * e), y || (nn.set(1.8, 3.6, 17), tn.set(0, 1.4, -12));
			let n = new _e(tn, nn.clone().sub(tn).normalize()), r = nn.distanceTo(tn);
			for (let e of _ === "street" ? Xe : []) {
				let t = n.intersectBox(e, ke);
				t && (r = Math.min(r, Math.max(1, tn.distanceTo(t) - .25)));
			}
			nn.copy(n.at(r, ke)), _ !== "street" && (nn.z = Math.min(nn.z, _ === "hall" ? 12 : 7), nn.x = v.clamp(nn.x, _ === "hall" ? -7.5 : -5.5, _ === "hall" ? 7.5 : 5.5)), K.position.lerp(nn, 1 - Math.exp(-t * 5)), Oe.lerp(tn, 1 - Math.exp(-t * 7)), K.lookAt(Oe);
		}
		let o = "";
		if (_ === "street") {
			for (let e of Qe) [
				"hall",
				"press",
				"office"
			].includes(e.id) && Q.distanceTo(e.door) < 2.7 && (o = e.id);
			an && (o = Math.hypot(Q.x - an.x, Q.z - an.z) < 2.6 ? "story" : an.story ? "" : o);
		} else _ === "hall" ? (Math.hypot(Q.x - 1, Q.z + 2.5) < 2.6 && (o = "ballot"), Q.z > 10 && (o = "exit")) : (Math.hypot(Q.x - 1, Q.z + .9) < 2.6 && (o = "document"), Q.z > 5.5 && (o = "exit"));
		if (rn = o, e - te > 120) {
			te = e;
			let t = _ === "street" ? Qe : _ === "hall" ? [{
				id: "ballot",
				name: "投票桌",
				p: new W(2, 2.25, -4)
			}, {
				id: "exit",
				name: "返回街区",
				p: new W(0, 2.5, 12)
			}] : [{
				id: "document",
				name: _ === "press" ? "阅读来信" : "翻阅工作文件",
				p: _ === "press" ? new W(1.21, 1.4, -2.25) : new W(1.7, 1.8, -2.5)
			}, {
				id: "exit",
				name: "返回街区",
				p: new W(0, 2, 7)
			}], n = null;
			an && (ke.set(an.x, on.position.y + 2.6, an.z).project(K), n = {
				id: an.id,
				x: (ke.x * .5 + .5) * 100,
				y: (-.5 * ke.y + .5) * 100,
				visible: ke.z < 1 && ke.x > -1 && ke.x < 1 && ke.y > -1 && ke.y < 1,
				distance: Math.hypot(Q.x - an.x, Q.z - an.z)
			}), i.onFrame({
				story: n,
				campaignPins: dt.map((e) => (ke.set(...e.anchor).project(K), {
					id: e.id,
					x: (ke.x * .5 + .5) * 100,
					y: (-.5 * ke.y + .5) * 100,
					visible: ke.z < 1 && Math.abs(ke.x) < 1 && Math.abs(ke.y) < 1
				})),
				near: o,
				position: {
					x: Q.x,
					z: Q.z
				},
				points: t.map((e) => (ke.copy(e.p).project(K), {
					id: e.id,
					name: e.name,
					x: (ke.x * .5 + .5) * 100,
					y: (-.5 * ke.y + .5) * 100,
					visible: ke.z < 1 && ke.x > -1 && ke.x < 1 && ke.y > -1 && ke.y < 1
				}))
			});
		}
		if (on.visible) {
			let t = 1 + Math.sin(e * .004) * .08;
			on.userData.ring.scale.set(t, t, t);
		}
		G.info.reset(), qt.render(), !V && B && It.group.userData.modelLoaded && ut.userData.panoramaLoaded && (V = !0, G.domElement.style.visibility = "visible", ye.remove(), i.onReady(), i.onSceneReady?.());
	}
	Oe.set(0, 1, -12), wn(), hn(performance.now());
	let gn = "hall";
	function _n(e) {
		K.fov = 51, K.updateProjectionMatrix(), _ = e, w = !1, x = [], Ee.clear(), Object.entries(Je).forEach(([t, n]) => n.visible = t === e), m = !1, It.group.visible = !0, Pe.intensity = e === "street" ? 1.15 : 1.8, Fe.position.set(e === "street" ? -35 : -12, e === "street" ? 32 : 10, e === "street" ? 5 : 3), Fe.target.position.set(0, 0, e === "street" ? -25 : 0);
		let t = e === "street" ? 75 : e === "press" ? 12 : 16;
		if (Object.assign(Fe.shadow.camera, {
			left: -t,
			right: t,
			top: t,
			bottom: -t
		}), Fe.shadow.camera.updateProjectionMatrix(), Ne.fog.density = e === "street" ? .0035 : .004, e === "street") {
			let e = Qe.find((e) => e.id === gn)?.door;
			Q.copy(e || new W(4.8, 0, -23));
		} else gn = e, Q.set(0, 0, e === "hall" ? 8 : 3);
		N = e === "street" ? Math.PI / 2 : 0, F = .24, K.position.set(Q.x, 3, Q.z + 5), Oe.copy(Q).add(new W(0, 1.4, 0)), kt.visible = !0, vn.angle = 0, yn(), wn();
	}
	let vn = { angle: 0 };
	function yn() {
		St.attributes.position.array.set(Ct), St.attributes.position.needsUpdate = !0, St.computeVertexNormals(), kt.position.set(1.35, .99, -3.8), kt.rotation.set(-Math.PI / 2, 0, -.15);
	}
	function bn(e, t) {
		let n = $o.to(e, t);
		return d.add(n), n;
	}
	function xn() {
		vn.angle = 0, m = !1, w = !0, x = [], It.group.visible = !1, kt.visible = !0, yn(), bn(K.position, {
			x: .15,
			y: 2.9,
			z: .2,
			duration: 1.1,
			ease: "power2.inOut",
			onUpdate: () => K.lookAt(1.9, 1.25, -4)
		}), K.lookAt(1.9, 1.25, -4);
	}
	function Sn(e) {
		let t = $o.timeline({ onComplete: () => {
			kt.visible = !1, e();
		} });
		d.add(t), t.to(kt.position, {
			x: 1.3,
			y: 2.35,
			z: -3.3,
			duration: .7
		}, 0).to(kt.rotation, {
			x: 0,
			y: 0,
			z: 0,
			duration: .7
		}, 0).to(vn, {
			angle: Math.PI - .02,
			duration: .7,
			onUpdate: () => {
				let e = St.attributes.position;
				for (let t = 0; t < e.count; t++) {
					let n = Ct[t * 3 + 1];
					n > 0 && (e.setY(t, n * Math.cos(vn.angle)), e.setZ(t, n * Math.sin(vn.angle)));
				}
				e.needsUpdate = !0, St.computeVertexNormals();
			}
		}, .65).to(kt.position, {
			x: 2.6,
			y: 2.65,
			z: -4,
			duration: .9
		}, 1.4).to(kt.position, {
			y: 1.5,
			duration: .9,
			ease: "power2.in"
		}, 2.4);
	}
	function Cn() {
		m = !0, x = [], It.group.visible = !1, K.position.set(-.15, 2.6, 5.4), K.lookAt(.1, 2.04, -4.6);
	}
	function wn() {
		let e = _ !== "street";
		Pe.color.set("#d8eaff"), Pe.groundColor.set(e ? "#9b876d" : "#7b8262"), Pe.intensity = b ? .85 : e ? .55 : .85, Fe.color.set(b ? "#fac58f" : "#fff0d5"), Fe.intensity = b ? 1.05 : e ? 5.1 : 4.4, Ne.environment = e && !Nt.whitebox ? Me.texture : null, Ne.environmentIntensity = .22;
		let t = e ? 4096 : 2048;
		Fe.shadow.mapSize.x !== t && (Fe.shadow.mapSize.set(t, t), Fe.shadow.map?.dispose(), Fe.shadow.map = null), e && (Fe.shadow.mapSize.x !== 4096 && (Fe.shadow.mapSize.set(4096, 4096), Fe.shadow.map?.dispose(), Fe.shadow.map = null), Fe.position.set(-12, 8, -.8), Fe.target.position.set(1, 0, -3)), Ie.position.set(e ? 2 : 25, e ? 3.6 : 15, e ? 5 : -45), Ie.intensity = e ? .23 : .65, G.toneMappingExposure = b ? .95 : e ? 1.06 : 1.12, Ne.background.set(b ? "#84949c" : "#aac9dc"), Ne.fog.color.copy(Ne.background), Ne.fog.density = b ? .0016 : 65e-5, ut.visible = !Nt.whitebox, Zt.uniforms.strength.value = Nt.whitebox && e ? 0 : 1, Jt.enabled = Yt || e, Xt.enabled = !0, Jt.kernelRadius = e ? .32 : 1.2, Jt.minDistance = .001, Jt.maxDistance = e ? .025 : .07, ct.uniforms.dark.value = b ? .5 : 0;
	}
	function Tn(e) {
		de = e, U?.restored?.apply(e);
	}
	function En(e) {
		me || (me = {
			kind: e,
			mode: _,
			position: Q.clone(),
			camera: K.position.clone(),
			rotation: K.quaternion.clone(),
			fov: K.fov,
			tour: m,
			voting: w,
			yaw: N,
			pitch: F,
			avatarVisible: It.group.visible
		}, d.forEach((e) => e.kill()), x = [], [
			"allocation",
			"blast",
			"shelter"
		].includes(e) && _n("street"), m = !0, w = !1, It.group.visible = !1, e === "allocation" && (K.fov = 51.54232, K.position.set(-54.36192, 63.27738, 72.49874), K.lookAt(20, 0, -4)), e === "blast" && (K.fov = 54, K.position.set(43, 9, -34), K.lookAt(29, 6, -50)), e === "shelter" && (K.fov = 52, K.position.set(32, 4, -12), K.lookAt(25, 1.6, -20)), K.updateProjectionMatrix());
	}
	function Dn() {
		if (!me) return;
		let e = me;
		me = null, _n(e.mode), Q.copy(e.position), K.position.copy(e.camera), K.quaternion.copy(e.rotation), K.fov = e.fov, K.updateProjectionMatrix(), m = e.tour, w = e.voting, N = e.yaw, F = e.pitch, It.group.visible = e.avatarVisible, Ee.clear();
	}
	function On() {
		return (U?.restored?.zones || []).map((e) => {
			let t = new W(...e.point).project(K);
			return {
				id: e.id,
				name: e.name,
				x: (t.x * .5 + .5) * 100,
				y: (.5 - t.y * .5) * 100,
				visible: t.z < 1 && Math.abs(t.x) < 1 && Math.abs(t.y) < 1
			};
		});
	}
	function kn(e) {
		let t = e.filter((e) => He[e]);
		if (!t.length) {
			U?.restored?.setRoute([]);
			return;
		}
		let n = [{
			x: He[t[0]][0],
			z: He[t[0]][2]
		}];
		for (let e of t.slice(1)) {
			let t = He[e], r = {
				x: t[0],
				z: t[2]
			}, i = ae ? pt(ae, n.at(-1), r) : [r];
			n.push(...i);
		}
		U?.restored?.setRoute(n);
	}
	function An(e, t) {
		d.forEach((e) => e.kill()), e === "voices" && t === "visit" && (e = "visit"), e === "daily" && t === "contract" && (e = "contract");
		let n = e === "voices" ? "hall" : e === "newsroom" ? "press" : e === "contract" ? "office" : "street", r = _ === "street" && n === "street" ? Q.clone() : null;
		an = null, on.visible = !1, _n(n), m = !0, x = [], It.group.visible = !1, r && Q.copy(r);
		let i = {
			contract: [[
				-3,
				3,
				6
			], [
				0,
				1.5,
				-3
			]],
			visit: [[
				-40,
				35,
				40
			], [
				0,
				0,
				-10
			]],
			arrival: [[
				-24,
				3.4,
				25
			], [
				-20,
				1.7,
				16
			]],
			quarry: [[
				35,
				7,
				-46
			], [
				0,
				12,
				-65
			]],
			wages: [[
				-31,
				2.2,
				5
			], [
				-24,
				1.8,
				25
			]],
			daily: [[
				3,
				3.3,
				36
			], [
				12,
				2,
				24
			]],
			voices: [[
				-5,
				3,
				10
			], [
				1,
				1.5,
				-4
			]],
			newsroom: [[
				-.15,
				2.6,
				5.4
			], [
				.1,
				2.04,
				-4.6
			]]
		}, a = i[e] || i.arrival;
		K.fov = e === "newsroom" ? 49 : e === "voices" ? 48 : 51, K.updateProjectionMatrix(), K.position.set(...a[0]), K.lookAt(...a[1]);
	}
	function jn(e) {
		if (d.forEach((e) => e.kill()), _ !== "street" && (gn = e?.room || gn, _n("street")), m = !1, w = !1, x = [], It.group.visible = !0, K.fov = 51, K.updateProjectionMatrix(), e?.spawn && Q.set(e.spawn[0], 0, e.spawn[1]), e?.face === void 0 ? e && (N = Math.atan2(Q.x - e.x, Q.z - e.z)) : N = e.face, F = .26, K.position.set(Q.x + Math.sin(N) * 5.7, Q.y + 2.8, Q.z + Math.cos(N) * 5.7), Oe.copy(Q).add(new W(0, 1.4, 0)), an = e ? {
			...e,
			story: !0
		} : null, on.visible = !!e, e) {
			let t = (ie || []).filter((t) => e.x > t.min[0] && e.x < t.max[0] && e.z > t.min[2] && e.z < t.max[2]).map((e) => Math.max(0, e.max[1]));
			on.position.set(e.x, t.length ? Math.max(...t) : 0, e.z);
		}
	}
	function Mn() {
		if (!an || _ !== "street") return !1;
		m = !1, It.group.visible = !0;
		let e = {
			x: an.x,
			z: an.z
		};
		return x = (ae ? pt(ae, Q, e) : [e]).map((e) => new W(e.x, 0, e.z)), x.length > 0;
	}
	function Nn() {
		an = null, on.visible = !1;
	}
	function Pn() {
		m = !0, w = !1, x = [], an = null, on.visible = !1, Ee.clear();
	}
	return {
		applyCampaignState: Tn,
		beginRestorationActivity: En,
		endRestorationActivity: Dn,
		projectRestorationZones: On,
		showRestorationRoute: kn,
		playRestoration(e) {
			U?.restored?.play(e);
		},
		inspect() {
			return {
				restoration: U?.restored?.inspect(),
				restorationActivity: me?.kind || null,
				ready: V,
				referenceHarborReady: ue?.root.userData.ready !== !1,
				mode: _,
				player: Q.toArray(),
				camera: K.position.toArray(),
				fov: K.fov,
				avatarLoaded: !!It.group.userData.modelLoaded,
				drawCalls: G.info.render.calls,
				triangles: G.info.render.triangles
			};
		},
		reviewView({ position: e, target: t, fov: n = 46, showPlayer: r = !1 }) {
			m = !0, x = [], K.fov = n, K.updateProjectionMatrix(), K.position.set(...e), K.lookAt(...t), It.group.visible = r;
		},
		getMapData() {
			return se ? {
				...se,
				player: Q.toArray(),
				heading: It.group.rotation.y,
				points: Qe.map((e) => ({
					id: e.id,
					name: e.name,
					point: e.door.toArray()
				}))
			} : null;
		},
		explore: jn,
		walkToStory: Mn,
		clearStory: Nn,
		hold: Pn,
		campaignScene: An,
		sceneView(e) {
			if (_n("street"), d.forEach((e) => e.kill()), x = [], m = !0, It.group.visible = !1, an = null, on.visible = !1, e === "square") K.fov = 58, K.updateProjectionMatrix(), K.position.set(-7, 4.3, 19), K.lookAt(1, 6, -17);
			else if (e === "quay") K.fov = 60, K.updateProjectionMatrix(), K.position.set(-38, 5, 34), K.lookAt(-24, 5, -19);
			else if (e === "quarry") K.position.set(44, 23, -30), K.lookAt(2, 12, -72);
			else {
				let e = Math.max(1, 1.7768 / K.aspect), t = new W(-5.75684, 0, -3.81649);
				K.fov = 51.54232, K.updateProjectionMatrix(), K.position.copy(t).add(new W(-48.60508, 63.27738, 76.31523).multiplyScalar(e)), K.lookAt(t);
			}
		},
		pressOverview: Cn,
		start() {
			y = !0;
		},
		pause(e) {
			f = e, e && (ge.hidden = !0, oe = null, Ee.clear(), x = []);
		},
		overview() {
			if (_ === "press" && !m) {
				Cn();
				return;
			}
			m = !m, x = [], It.group.visible = !m, m && bn(K.position, {
				x: _ === "street" ? Ce.x : 4,
				y: _ === "street" ? Ce.y : 4.5,
				z: _ === "street" ? Ce.z : 5,
				duration: 1.8,
				ease: "power2.inOut",
				onUpdate: () => K.lookAt(_ === "street" ? Te : new W(0, 0, 0))
			});
		},
		walkTo(e) {
			if (m = !1, It.group.visible = !0, ["office", "press"].includes(_)) x = e === "exit" ? [new W(0, 0, Q.z), new W(0, 0, 6.5)] : [
				new W(0, 0, Q.z),
				new W(0, 0, -.8),
				new W(1, 0, -.8)
			];
			else if (_ === "hall") x = e === "exit" ? [new W(0, 0, Q.z), new W(0, 0, 11)] : [
				new W(0, 0, Q.z),
				new W(0, 0, -2.2),
				new W(1, 0, -2.2)
			];
			else {
				let t = Qe.find((t) => t.id === e);
				t && (x = ae ? pt(ae, Q, t.door).map((e) => new W(e.x, 0, e.z)) : [
					new W(0, 0, Q.z),
					new W(0, 0, t.door.z),
					t.door.clone()
				]);
			}
		},
		enter(e = "hall") {
			_n(e);
		},
		exit() {
			_n("street");
		},
		closeup: xn,
		select: At,
		cast: Sn,
		cancelVote() {
			d.forEach((e) => e.kill()), w = !1, kt.visible = !1, It.group.visible = !0, _ === "hall" && An("voices", "ballot");
		},
		setTouch(e, t) {
			De.x = e, De.y = t;
		},
		setNight(e) {
			b = e, wn();
		},
		resetView() {
			K.fov = 51, K.updateProjectionMatrix(), m = !1, It.group.visible = !0, N = 0, F = .26;
		},
		getMode() {
			return _;
		},
		dispose() {
			g = !1, U?.restored?.dispose(), ue?.dispose(), ge.remove(), Rt.dispose(), Bt.dispose(), Ut.dispose(), Kt(), ye.remove(), cancelAnimationFrame(ee), en.disconnect(), window.removeEventListener("keydown", sn), window.removeEventListener("keyup", cn), window.removeEventListener("blur", ln), G.domElement.removeEventListener("pointerdown", un), G.domElement.removeEventListener("pointermove", dn), G.domElement.removeEventListener("pointerup", fn), G.domElement.removeEventListener("pointercancel", fn), d.forEach((e) => e.kill()), l.forEach((e) => e.dispose()), c.forEach((e) => e.dispose()), s.forEach((e) => e.dispose()), Me.dispose(), Zt.dispose(), Jt.dispose(), Qt.dispose(), qt.dispose(), G.dispose(), G.forceContextLoss(), G.domElement.remove();
		}
	};
}
//#endregion
export { ts as buildWorld };

//# sourceMappingURL=world-engine.js.map