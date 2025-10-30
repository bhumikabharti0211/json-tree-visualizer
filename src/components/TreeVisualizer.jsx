import React, { useEffect, useRef, useCallback } from "react";
import ReactFlow, {
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";
import { toPng } from "html-to-image";

export default function TreeVisualizer({ jsonData, darkMode }) {
  const flowRef = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // 👇 Your original logic — unchanged
  const generateTree = (data, parentId = null, depth = 0, yOffset = 0) => {
    if (!data || typeof data !== "object") return { nodes: [], edges: [] };

    const nodes = [];
    const edges = [];

    Object.entries(data).forEach(([key, value], index) => {
      const id = parentId ? `${parentId}-${index}` : `${index}`;
      const isObject = typeof value === "object" && value !== null;
      const label = isObject ? key : `${key}: ${String(value)}`;

      nodes.push({
        id,
        data: { label },
        position: { x: depth * 250, y: yOffset + index * 100 },
        style: {
          background: isObject ? "#3b82f6" : "#f59e0b",
          color: "#fff",
          borderRadius: 8,
          padding: 8,
          fontSize: 12,
        },
      });

      if (parentId) {
        edges.push({
          id: `${parentId}-${id}`,
          source: parentId,
          target: id,
          animated: false,
          style: { stroke: "#999" },
        });
      }

      if (isObject) {
        const child = generateTree(value, id, depth + 1, yOffset + index * 100);
        nodes.push(...child.nodes);
        edges.push(...child.edges);
      }
    });

    return { nodes, edges };
  };

  useEffect(() => {
    if (jsonData) {
      const { nodes, edges } = generateTree(jsonData);
      setNodes(nodes);
      setEdges(edges);
    }
  }, [jsonData]);

  // 🖼️ Download as image (added only this)
  const handleDownload = useCallback(() => {
    if (!flowRef.current) return;

    toPng(flowRef.current, {
      backgroundColor: darkMode ? "#111827" : "#ffffff",
      cacheBust: true,
      pixelRatio: 2,
    })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "json_tree.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => console.error("Download failed:", err));
  }, [darkMode]);

  return (
    <div className="relative w-full h-[600px]" ref={flowRef}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        nodesDraggable
      >
        <MiniMap />
        <Background />
        <Controls />
      </ReactFlow>

      {/* ✅ Just this one new button */}
      <button
        onClick={handleDownload}
        className="absolute top-2 right-2 z-10 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm shadow"
      >
        Download Image
      </button>
    </div>
  );
}
