export async function detailGroup(request, count) {
  try {
    const { scene } = await request;
    if (scene.children.length !== count || scene.children.some((o) => !o.isMesh || !o.material.emissiveMap))
      throw new Error("Incomplete detail group");
    for (const mesh of scene.children) {
      mesh.raycast = () => {
      };
      mesh.material.emissiveMap.anisotropy = 4;
    }
    return scene;
  } catch (e) {
    console.warn("保留原装饰", e);
    return null;
  }
}
export function mountDetails(scene, named, light, hearth) {
  if (hearth) {
    const old = named.props_static.children.filter((o) => ["props:松枝深绿", "props:红浆果", "props:松果棕"].includes(o.material.userData.label));
    if (old.length === 3 && named.pine_wreath_cards) {
      for (const o of [...old, named.pine_wreath_cards]) o.visible = false;
      scene.add(hearth);
      light.adopt(hearth, { label: (o) => o.name === "r3_wreath_boughs" ? "fireplace:松枝" : o.material.name });
    } else console.warn("旧花环部件未配齐，保留原壁炉");
  }
}
