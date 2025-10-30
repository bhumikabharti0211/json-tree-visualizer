let idCounter = 0;


export function jsonToFlow(data) {
  idCounter = 0;
  const nodes = [];
  const edges = [];
  const xSpacing = 180;
  const ySpacing = 100;

  function traverse(value, depth = 0, index = 0, parentId = null, path = "$") {
    const id = `n${idCounter++}`;
    const type = Array.isArray(value)
      ? "array"
      : typeof value === "object" && value !== null
      ? "object"
      : "primitive";

    const color =
      type === "object"
        ? "#8B5CF6" // purple
        : type === "array"
        ? "#10B981" // green
        : "#F59E0B"; // orange

    const label = path.split(".").pop().replace(/\[\d+\]/, (m) => m);

    // Node position based on depth and index
    const x = index * xSpacing;
    const y = depth * ySpacing;

    nodes.push({
      id,
      position: { x, y },
      data: { label, path, type, value },
      style: {
        background: color,
        color: "white",
        borderRadius: "8px",
        padding: "6px 10px",
        fontSize: 12,
        textAlign: "center",
        minWidth: 60,
      },
    });

    if (parentId) {
      edges.push({
        id: `e${parentId}-${id}`,
        source: parentId,
        target: id,
        animated: false,
      });
    }

    if (type === "object") {
      let i = 0;
      for (const [key, val] of Object.entries(value)) {
        traverse(val, depth + 1, index + i, id, `${path}.${key}`);
        i++;
      }
    } else if (type === "array") {
      value.forEach((val, i) => {
        traverse(val, depth + 1, index + i, id, `${path}[${i}]`);
      });
    }
  }

  traverse(data);
  return { nodes, edges };
}
