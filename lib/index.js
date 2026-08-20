import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "料理机选择";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "blender_pick",
    description: "料理机选择：按参数精确计算，返回选购建议。",
    parameters: {"use":{"type":"string","description":"用途：果汁/奶昔破壁/磨粉绞肉/辅食，默认果汁"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const use = a.use || "果汁";
  const t = { "果汁": "榨汁机（出汁率高）", "奶昔/破壁": "破壁机（全营养）", "磨粉/绞肉": "料理机/绞肉机", "辅食": "小型搅拌机（便携）" }[use] || "按用途";
  return { output: { use, advice: t, note: "料理机：榨汁=去渣（损失纤维）、破壁=全营养（贵）、先想常做什么再买（别吃灰）。" } };
})(args),
  }));
}

export { apply, inject, name };
