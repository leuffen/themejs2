import type {Plugin, Rule} from "postcss";

// Sass expandiert die Style-Liste für jeden Part und Slot. Nur direkt aufeinanderfolgende
// Regeln mit identischer, rein klassenbasierter :is()-Liste zurück in CSS Nesting überführen.
const styleBase = /^(?:ntl-2col|ntl-card-row|ntl-hero|ntl-image-gallery|nte-accordion|nte-downloads?):is\(\.style-[\w-]+(?:,\s*\.style-[\w-]+)+\)/;

export const nestStyleBases: Plugin = {
  postcssPlugin: "themejs2-nest-style-bases",
  Once(root) {
    root.walkAtRules("layer", layer => {
      if (layer.params !== "themes.components" || !layer.nodes) return;

      let group: Rule | undefined;
      for (const node of [...layer.nodes]) {
        const prefix = node.type === "rule" && node.selector.match(styleBase)?.[0];
        if (node.type !== "rule" || !prefix || !node.selectors.every(s => s.startsWith(prefix))) {
          group = undefined;
          continue;
        }

        // Niemals über andere Selektoren, At-Rules oder die Flowline-Grenze hinweg verschieben.
        if (group?.selector !== prefix) {
          group = node.cloneBefore({selector: prefix, nodes: []});
        }
        node.selectors = node.selectors.map(s => "&" + s.slice(prefix.length));
        group.append(node);
      }
    });
  },
};
