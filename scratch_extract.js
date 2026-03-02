const fs = require("fs");

const extract = () => {
  const html = fs.readFileSync(
    "c:\\\\Users\\\\joaov\\\\Documents\\\\Projetos Programação\\\\Microsserviço com IA\\\\plat-form-framer-ai.html",
    "utf-8",
  );

  const getUnique = (regex) => {
    const matches = [...html.matchAll(regex)];
    return [
      ...new Set(matches.map((m) => (m[1] ? m[1].trim() : "")).filter(Boolean)),
    ].sort();
  };

  const extractProps = (propName) => {
    const regex = new RegExp(`(?:--)?${propName}:\\s*([^;!}]+)`, "g");
    return getUnique(regex);
  };

  console.log("=== Colors ===");
  console.log(getUnique(/--token-[^:]+:\s*([^;!}\\n]+)/g));
  console.log("=== Font Families ===");
  console.log(extractProps("font-family"));
  console.log("=== Font Sizes ===");
  console.log(extractProps("framer-font-size"));
  console.log(extractProps("font-size"));
  console.log("=== Line Heights ===");
  console.log(extractProps("framer-line-height"));
  console.log("=== Letter Spacing ===");
  console.log(extractProps("framer-letter-spacing"));
  console.log("=== Font Weights ===");
  console.log(extractProps("framer-font-weight"));
  console.log("=== Border Radius ===");
  console.log(extractProps("border-radius"));
  console.log("=== Box Shadows ===");
  console.log(extractProps("box-shadow"));
  console.log("=== Padding ===");
  console.log(extractProps("padding"));
  console.log("=== Gap ===");
  console.log(extractProps("gap"));
  console.log("=== Transitions ===");
  console.log(extractProps("transition"));
  console.log("=== Animation ===");
  console.log(extractProps("animation"));
  console.log("=== Motion (Will Change) ===");
  console.log(extractProps("will-change"));
  console.log("=== Breakpoints (Media queries) ===");
  console.log(getUnique(/@media\s*\(([^)]+)\)/g));
};

extract();
