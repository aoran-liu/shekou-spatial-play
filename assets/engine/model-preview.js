import { A as e, C as t, J as n, M as r, V as i, c as a, g as o, i as s, k as c, l, n as u, o as d, st as f, t as p, yt as m } from "./characterMaterial-Gl8-UYc1.js";
//#region src/modelPreview.js
function h(h, g, { characterMode: _ = null } = {}) {
	let v = new d({ antialias: !0 });
	v.setPixelRatio(Math.min(devicePixelRatio, 1.5)), v.setSize(h.clientWidth, h.clientHeight), v.toneMapping = 4, h.appendChild(v.domElement);
	let y = new f();
	y.background = new o("#e6e8e3");
	let b = new n(36, h.clientWidth / h.clientHeight, .01, 100);
	b.position.set(1.8, 1.3, 2.2), b.lookAt(0, .4, 0), y.add(new r("#ffffff", "#777c72", _ ? .85 : 2.8));
	let x = new t("#fff1da", _ ? 0 : 3);
	x.position.set(3, 6, 4), y.add(x);
	let S = new e();
	y.add(S), y.add(new c(3, 12, "#a4aa9f", "#ced2ca"));
	let C = new a(1);
	y.add(C);
	let w = () => v.render(y, b);
	new u().load(s("/models/") + g, (t) => {
		let n = t.scene, r = 0, a = 0;
		n.traverse((e) => {
			if (!e.isMesh) return;
			let t = e.geometry, n = t.attributes.position, o = t.attributes.normal, s = t.index, c = new m(), l = new m(), u = new m(), d = new m(), f = new m();
			for (let e = 0; e < (s ? s.count : n.count); e += 3) {
				let t = [
					0,
					1,
					2
				].map((t) => s ? s.getX(e + t) : e + t);
				if (c.fromBufferAttribute(n, t[0]), l.fromBufferAttribute(n, t[1]), u.fromBufferAttribute(n, t[2]), d.crossVectors(l.sub(c), u.sub(c)), !(d.lengthSq() < 1e-15)) {
					f.set(0, 0, 0);
					for (let e of t) f.add(new m().fromBufferAttribute(o, e));
					r++, d.dot(f) < 0 && a++;
				}
			}
			if (_ === "unlit") {
				let t = e.material;
				e.material = new i({
					map: t.map,
					side: t.side
				});
			}
			if (_ === "balanced") for (let t of Array.isArray(e.material) ? e.material : [e.material]) p(t);
		}), h.dataset.triangles = r, h.dataset.normalMismatches = a, n.updateMatrixWorld(!0);
		let o = new l().setFromObject(n), s = o.getCenter(new m()), c = o.getSize(new m());
		n.position.set(-s.x, -o.min.y, -s.z);
		let u = new e();
		u.add(n), u.scale.setScalar(1.2 / Math.max(c.x, c.y, c.z)), S.add(u), h.dataset.loaded = "true", w();
	}), h.parentElement.querySelectorAll("[data-turn]").forEach((e) => e.addEventListener("click", () => {
		S.rotation.y += Number(e.dataset.turn) * Math.PI / 2, w();
	})), w();
}
//#endregion
export { h as mountModelPreview };

//# sourceMappingURL=model-preview.js.map