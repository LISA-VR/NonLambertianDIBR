// Sliding comparisons with a selectable method on each side.
(function () {
  const ei = { gt: "Ground truth", depth: "Depth map", linear: "Linear map", bezier: "Bezier map", poly: "Polynomial map" };
  const vcip = { gt: "Ground truth", poly: "Polynomial (ours)", nerf: "NeRF", llff: "LLFF", shearlet: "Shearlet", dibr: "DIBR", linear: "Linear approx." };
  const mpeg = { gt: "Reference", gtdepth: "Ground truth depth", estimated: "Estimated depth", poly: "Polynomial map" };

  const sets = {
    tarot: { methods: ei },
    torus: { methods: ei },
    vcip: { methods: vcip },
    cadillac: { methods: mpeg, details: { cadillac1: "Car hood", cadillac2: "Windshield" } },
    mirror: { methods: mpeg, details: { mirror1: "Planar mirror", mirror2: "Curved mirror" } },
    magmirror: { methods: mpeg },
    magtrans: { methods: mpeg },
    tarot_epi: { methods: ei },
    torus_epi: { methods: ei },
    vcip_epi: { methods: vcip },
  };

  const select = (options, value, label) => {
    const s = document.createElement("select");
    s.setAttribute("aria-label", label);
    for (const [key, text] of Object.entries(options)) s.add(new Option(text, key));
    s.value = value;
    return s;
  };

  document.querySelectorAll(".nl-compare").forEach((box) => {
    const name = box.dataset.set;
    const set = sets[name];
    const view = box.querySelector(".nl-view");
    const [right, left] = view.querySelectorAll("img");
    const range = view.querySelector("input");

    const leftSelect = select(set.methods, "gt", "Left method");
    const rightSelect = select(set.methods, "poly", "Right method");
    const detailSelect = set.details ? select(set.details, Object.keys(set.details)[0], "Detail") : null;

    const update = () => {
      const prefix = detailSelect ? detailSelect.value : name;
      left.src = `static/images/compare/${prefix}_${leftSelect.value}.png`;
      right.src = `static/images/compare/${prefix}_${rightSelect.value}.png`;
      left.alt = set.methods[leftSelect.value];
      right.alt = set.methods[rightSelect.value];
    };

    const controls = document.createElement("div");
    controls.className = "nl-controls";
    controls.append(leftSelect, document.createTextNode("↔"), rightSelect);
    box.append(controls);
    if (detailSelect) {
      const row = document.createElement("div");
      row.className = "nl-controls";
      row.append(detailSelect);
      box.append(row);
    }
    [leftSelect, rightSelect, detailSelect].forEach((s) => s && s.addEventListener("change", update));

    const move = (value) => {
      view.style.setProperty("--pos", value + "%");
      range.value = value;
    };
    range.addEventListener("input", () => move(range.value));
    view.addEventListener("pointermove", (event) => {
      const rect = view.getBoundingClientRect();
      move(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
    });
    update();
  });
})();
