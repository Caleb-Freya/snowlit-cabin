import * as T from "three";
import { warmLit } from "./style2.js?v=pub1224d";
import { mapOf } from "./mapfile.js?v=pub1224d";
import { clearJewels, jewels, jewelLevel } from "./jewels.js?v=pub1224d";
import { clearToiletry, toiletry } from "./toiletry.js?v=pub1224d";
import { clearCasket, casket } from "./casket.js?v=pub1224d";
import { STYLE } from "./styleconf.js?v=pub1224d";
const V = T.Vector3, DX = STYLE.vanityX - 1.66;
const move = (L) => L.map(([x, y]) => [x + DX, y]);
const SPECS = {
  L: { line: move([[0.9882, 0.6915], [0.9882, 0.6887], [0.9882, 0.6859], [0.9882, 0.6831], [0.9883, 0.6804], [0.9885, 0.6776], [0.9885, 0.6748], [0.9886, 0.672], [0.9887, 0.6692], [0.9888, 0.6664], [0.9889, 0.6636], [0.989, 0.6609], [0.989, 0.6581], [0.9892, 0.6553], [0.9892, 0.6525], [0.9893, 0.6497], [0.9893, 0.6469], [0.9893, 0.6441], [0.9892, 0.6414], [0.9892, 0.6386], [0.989, 0.6358], [0.9889, 0.633], [0.9889, 0.6302], [0.9889, 0.6275], [0.9888, 0.6247], [0.9888, 0.6219], [0.9888, 0.6191], [0.9888, 0.6164], [0.9888, 0.6136], [0.9887, 0.6108], [0.9887, 0.608], [0.9886, 0.6052], [0.9884, 0.6025], [0.9883, 0.5997], [0.9883, 0.5969], [0.9882, 0.5941], [0.9882, 0.5914], [0.9882, 0.5886], [0.9882, 0.5858], [0.9882, 0.5831], [0.9882, 0.5803], [0.9882, 0.5776], [0.9882, 0.5748], [0.9882, 0.5721], [0.9881, 0.5693], [0.988, 0.5666], [0.9879, 0.5638], [0.9879, 0.5611], [0.9879, 0.5584], [0.9879, 0.5556], [0.9879, 0.5529], [0.9879, 0.5502], [0.9879, 0.5476], [0.9879, 0.545], [0.9879, 0.5424], [0.9879, 0.5398], [0.9891, 0.535], [0.994, 0.5356], [0.997, 0.5365], [0.9999, 0.5374], [1.003, 0.5383], [1.0059, 0.5393], [1.0086, 0.5404], [1.0112, 0.5415], [1.0139, 0.5426], [1.0165, 0.5437], [1.0192, 0.5448], [1.0217, 0.5457], [1.0245, 0.5464], [1.0276, 0.5471], [1.0306, 0.5479], [1.0334, 0.5486], [1.0358, 0.5488], [1.0385, 0.549], [1.0412, 0.5493], [1.0438, 0.5495], [1.0465, 0.5497], [1.0492, 0.55], [1.0519, 0.5503], [1.0543, 0.5507], [1.057, 0.5508], [1.0597, 0.5508], [1.0625, 0.5509], [1.0653, 0.551], [1.0681, 0.551], [1.0709, 0.5511], [1.0737, 0.5511], [1.0764, 0.5512], [1.0792, 0.5513], [1.082, 0.5511], [1.0849, 0.5509], [1.0877, 0.5506], [1.0906, 0.5502], [1.0935, 0.5499], [1.0963, 0.5496], [1.0992, 0.5494], [1.1021, 0.5492], [1.105, 0.5489], [1.1079, 0.5486], [1.1107, 0.5481], [1.1135, 0.5477], [1.1162, 0.5472], [1.119, 0.5467], [1.1218, 0.5462], [1.1246, 0.5457], [1.1274, 0.5453], [1.1302, 0.5449], [1.133, 0.5445], [1.1359, 0.5442], [1.1387, 0.5439], [1.1415, 0.5435], [1.1443, 0.5433], [1.1471, 0.5431], [1.15, 0.5428], [1.1527, 0.5424], [1.1555, 0.5419], [1.1582, 0.5414], [1.1609, 0.5412], [1.1638, 0.5409], [1.1666, 0.5405], [1.1695, 0.5401], [1.1723, 0.5397], [1.1752, 0.5394], [1.178, 0.5392], [1.1809, 0.5389], [1.1837, 0.5384], [1.1865, 0.5379], [1.1893, 0.5375], [1.1922, 0.5372], [1.195, 0.537], [1.1979, 0.5368], [1.2007, 0.5366], [1.2036, 0.5364], [1.2064, 0.5363], [1.2093, 0.5362], [1.2121, 0.5361], [1.215, 0.536], [1.2178, 0.5361], [1.2206, 0.5362], [1.2233, 0.5362], [1.2261, 0.5364], [1.2289, 0.5365], [1.2317, 0.5367], [1.2345, 0.5368], [1.2372, 0.537], [1.24, 0.5371], [1.2427, 0.5375], [1.2454, 0.538], [1.2481, 0.5383], [1.2508, 0.5387], [1.2534, 0.5392], [1.2561, 0.5396], [1.2588, 0.54], [1.2615, 0.5403], [1.2644, 0.5413], [1.2673, 0.5422], [1.2702, 0.5431], [1.2731, 0.5441], [1.276, 0.5451], [1.2786, 0.5465], [1.2811, 0.548], [1.2835, 0.5494], [1.286, 0.5509], [1.2885, 0.5525], [1.2904, 0.5546], [1.2921, 0.5566], [1.2939, 0.5587], [1.2957, 0.5607], [1.296, 0.5634], [1.2963, 0.5661], [1.2966, 0.5689], [1.2969, 0.5716], [1.2971, 0.5743], [1.2971, 0.5771], [1.297, 0.58], [1.2969, 0.5829], [1.2969, 0.5857], [1.2968, 0.5886], [1.2967, 0.5914], [1.2966, 0.5943], [1.2966, 0.5971], [1.2965, 0.6], [1.2964, 0.6029], [1.2964, 0.6056], [1.2964, 0.6083], [1.2963, 0.6111], [1.2963, 0.6139], [1.2963, 0.6166], [1.2963, 0.6193], [1.2962, 0.6221], [1.2962, 0.6248], [1.2962, 0.6276], [1.2961, 0.6303], [1.2961, 0.6331], [1.2961, 0.6358], [1.2961, 0.6386], [1.2961, 0.6413], [1.2961, 0.6441], [1.2962, 0.6468], [1.2962, 0.6496], [1.2963, 0.6523], [1.2965, 0.6551], [1.2966, 0.6578], [1.2966, 0.6605], [1.2967, 0.6633], [1.2967, 0.666], [1.2967, 0.6688], [1.2968, 0.6715], [1.2968, 0.6743], [1.2968, 0.6771], [1.2969, 0.68], [1.2969, 0.6828], [1.297, 0.6857], [1.297, 0.6886], [1.2971, 0.6914], [1.2971, 0.6936], [1.2816, 0.6936], [1.2662, 0.6936], [1.2508, 0.6936], [1.2353, 0.6936], [1.2199, 0.6936], [1.2044, 0.6936], [1.189, 0.6936], [1.1735, 0.6936], [1.1581, 0.6936], [1.1427, 0.6936], [1.1272, 0.6936], [1.1118, 0.6936], [1.0963, 0.6936], [1.0809, 0.6936], [1.0654, 0.6936], [1.05, 0.6936], [1.0345, 0.6936], [1.0191, 0.6936], [1.0037, 0.6936], [0.9882, 0.6936]]), bot: 0.5625, back: -3.79, stop: "drawer" },
  R: { line: move([[2.0225, 0.6915], [2.0225, 0.6887], [2.0225, 0.6859], [2.0225, 0.6831], [2.0227, 0.6804], [2.0229, 0.6776], [2.0231, 0.6748], [2.0232, 0.672], [2.0232, 0.6692], [2.0232, 0.6664], [2.0232, 0.6636], [2.0232, 0.6609], [2.0233, 0.6581], [2.0234, 0.6553], [2.0234, 0.6525], [2.0234, 0.6497], [2.0234, 0.6469], [2.0234, 0.6441], [2.0235, 0.6414], [2.0236, 0.6386], [2.0235, 0.6358], [2.0234, 0.633], [2.0231, 0.6302], [2.0228, 0.6275], [2.0226, 0.6247], [2.0224, 0.6219], [2.0224, 0.6191], [2.0223, 0.6163], [2.0223, 0.6136], [2.0223, 0.6108], [2.0223, 0.608], [2.0223, 0.6052], [2.0223, 0.6025], [2.0223, 0.5997], [2.0224, 0.5969], [2.0225, 0.5941], [2.0225, 0.5914], [2.0225, 0.5886], [2.0225, 0.5856], [2.0225, 0.5826], [2.0225, 0.5796], [2.0225, 0.5767], [2.0225, 0.5737], [2.0226, 0.5707], [2.0227, 0.5677], [2.0228, 0.5648], [2.0229, 0.5618], [2.0246, 0.5594], [2.0264, 0.5569], [2.0281, 0.5545], [2.0306, 0.553], [2.0331, 0.5513], [2.0356, 0.5497], [2.0382, 0.548], [2.0407, 0.5464], [2.0436, 0.5455], [2.0464, 0.5446], [2.0493, 0.5436], [2.0521, 0.5427], [2.055, 0.5418], [2.058, 0.5413], [2.061, 0.5408], [2.0639, 0.5403], [2.0669, 0.5397], [2.0698, 0.5391], [2.0728, 0.5385], [2.0756, 0.5383], [2.0784, 0.5383], [2.0812, 0.5383], [2.084, 0.5383], [2.0868, 0.5383], [2.0896, 0.5385], [2.0924, 0.5386], [2.0952, 0.5387], [2.0979, 0.5387], [2.1005, 0.5389], [2.1032, 0.5388], [2.1059, 0.5387], [2.1086, 0.5384], [2.1112, 0.5381], [2.1139, 0.5379], [2.1166, 0.5379], [2.1193, 0.5379], [2.122, 0.5381], [2.1248, 0.5384], [2.1276, 0.5387], [2.1304, 0.539], [2.1331, 0.5392], [2.1359, 0.5395], [2.1387, 0.5398], [2.1415, 0.5402], [2.1442, 0.5406], [2.147, 0.5411], [2.1497, 0.5415], [2.1525, 0.5419], [2.1553, 0.5423], [2.1581, 0.5425], [2.1609, 0.5427], [2.1637, 0.5428], [2.1665, 0.5429], [2.1694, 0.543], [2.1722, 0.5431], [2.1751, 0.5433], [2.178, 0.5436], [2.1808, 0.5439], [2.1837, 0.5443], [2.1866, 0.5446], [2.1894, 0.545], [2.1923, 0.5454], [2.1951, 0.5458], [2.198, 0.5462], [2.2008, 0.5467], [2.2036, 0.5472], [2.2064, 0.5477], [2.2093, 0.5482], [2.2121, 0.5485], [2.215, 0.5487], [2.2178, 0.5488], [2.2207, 0.549], [2.2235, 0.5493], [2.2264, 0.5496], [2.2292, 0.5498], [2.2319, 0.55], [2.2346, 0.5502], [2.2374, 0.5504], [2.2401, 0.5505], [2.2429, 0.5507], [2.2456, 0.5508], [2.2484, 0.5508], [2.2511, 0.5509], [2.2539, 0.5508], [2.2566, 0.5508], [2.2594, 0.5507], [2.2621, 0.5507], [2.2649, 0.5505], [2.2677, 0.5503], [2.2705, 0.5501], [2.2732, 0.5499], [2.276, 0.5497], [2.2788, 0.5494], [2.2816, 0.549], [2.2843, 0.5486], [2.287, 0.5482], [2.29, 0.5475], [2.2929, 0.5468], [2.2959, 0.5461], [2.2988, 0.5455], [2.3018, 0.5448], [2.3046, 0.5441], [2.3074, 0.543], [2.3102, 0.5419], [2.3131, 0.5408], [2.3159, 0.5397], [2.3188, 0.5387], [2.3215, 0.5378], [2.3243, 0.5369], [2.3271, 0.5361], [2.3299, 0.5354], [2.3331, 0.5347], [2.333, 0.5379], [2.3329, 0.5408], [2.3329, 0.5438], [2.3329, 0.5467], [2.3329, 0.5496], [2.3329, 0.5525], [2.3329, 0.5554], [2.3329, 0.5584], [2.3329, 0.5613], [2.3329, 0.5642], [2.3329, 0.5671], [2.3329, 0.57], [2.3329, 0.5729], [2.3329, 0.5757], [2.3329, 0.5786], [2.3329, 0.5814], [2.3328, 0.5843], [2.3327, 0.5871], [2.3326, 0.59], [2.3325, 0.5929], [2.3325, 0.5957], [2.3325, 0.5986], [2.3325, 0.6014], [2.3325, 0.6043], [2.3325, 0.6071], [2.3325, 0.61], [2.3325, 0.6129], [2.3325, 0.6157], [2.3325, 0.6186], [2.3325, 0.6214], [2.3325, 0.6243], [2.3325, 0.6271], [2.3325, 0.63], [2.3326, 0.6329], [2.3327, 0.6357], [2.3328, 0.6386], [2.3329, 0.6414], [2.3329, 0.6441], [2.3329, 0.6469], [2.3329, 0.6497], [2.3329, 0.6525], [2.3329, 0.6553], [2.3329, 0.6581], [2.3329, 0.6609], [2.3329, 0.6636], [2.3329, 0.6664], [2.3329, 0.6692], [2.3329, 0.672], [2.3329, 0.6748], [2.3329, 0.6776], [2.3329, 0.6804], [2.3329, 0.6831], [2.3329, 0.6859], [2.3329, 0.6887], [2.3329, 0.6915], [2.3329, 0.6936], [2.3173, 0.6936], [2.3018, 0.6936], [2.2863, 0.6936], [2.2708, 0.6936], [2.2553, 0.6936], [2.2398, 0.6936], [2.2242, 0.6936], [2.2087, 0.6936], [2.1932, 0.6936], [2.1777, 0.6936], [2.1622, 0.6936], [2.1466, 0.6936], [2.1311, 0.6936], [2.1156, 0.6936], [2.1001, 0.6936], [2.0846, 0.6936], [2.0691, 0.6936], [2.0535, 0.6936], [2.038, 0.6936], [2.0225, 0.6936]]), bot: 0.5625, back: -3.79, stop: "drawerR" },
  M: { line: move([[1.37, 0.6913], [1.37, 0.686], [1.37, 0.6807], [1.37, 0.6753], [1.37, 0.67], [1.37, 0.6647], [1.37, 0.6593], [1.37, 0.654], [1.37, 0.6487], [1.37, 0.6433], [1.37, 0.6381], [1.37, 0.6329], [1.37, 0.6277], [1.37, 0.6225], [1.37, 0.6173], [1.3701, 0.6121], [1.3702, 0.6069], [1.3704, 0.6016], [1.3706, 0.5964], [1.3706, 0.5912], [1.3704, 0.5858], [1.3757, 0.5856], [1.3808, 0.5853], [1.3858, 0.585], [1.3912, 0.5848], [1.3966, 0.5861], [1.4017, 0.5876], [1.4067, 0.5891], [1.4122, 0.5908], [1.4176, 0.5938], [1.4227, 0.5966], [1.4277, 0.5996], [1.4325, 0.6024], [1.4371, 0.6043], [1.4422, 0.6063], [1.4471, 0.6083], [1.4517, 0.6101], [1.4565, 0.6107], [1.4618, 0.6115], [1.4671, 0.6123], [1.4724, 0.6134], [1.4775, 0.6146], [1.4829, 0.615], [1.4884, 0.6153], [1.494, 0.6154], [1.4996, 0.6156], [1.5051, 0.6158], [1.5106, 0.6159], [1.516, 0.6152], [1.5216, 0.6145], [1.5272, 0.6137], [1.5327, 0.6129], [1.5383, 0.6121], [1.5437, 0.6114], [1.5484, 0.61], [1.5532, 0.6086], [1.558, 0.6074], [1.5629, 0.6063], [1.5677, 0.6052], [1.5725, 0.604], [1.5773, 0.6027], [1.5829, 0.6012], [1.5884, 0.5998], [1.594, 0.5983], [1.5996, 0.5969], [1.6051, 0.5954], [1.6106, 0.5939], [1.6162, 0.5931], [1.6217, 0.5922], [1.6272, 0.5913], [1.6328, 0.5905], [1.6383, 0.5898], [1.6439, 0.5891], [1.6492, 0.5886], [1.6546, 0.5882], [1.6599, 0.5879], [1.6652, 0.5876], [1.6707, 0.5873], [1.6764, 0.5879], [1.682, 0.5885], [1.6875, 0.589], [1.6931, 0.5896], [1.6986, 0.5904], [1.7043, 0.5911], [1.7099, 0.5927], [1.7154, 0.5943], [1.721, 0.5957], [1.7266, 0.5971], [1.7321, 0.5986], [1.7377, 0.6], [1.7425, 0.6014], [1.7473, 0.6027], [1.7521, 0.6039], [1.757, 0.6051], [1.7618, 0.6063], [1.7666, 0.6076], [1.7712, 0.6089], [1.7767, 0.6099], [1.7822, 0.6111], [1.7877, 0.6122], [1.7933, 0.6131], [1.7989, 0.6139], [1.8042, 0.6148], [1.809, 0.6147], [1.814, 0.6147], [1.819, 0.6147], [1.824, 0.6147], [1.829, 0.6147], [1.834, 0.6147], [1.839, 0.6146], [1.8437, 0.6145], [1.8483, 0.6131], [1.8533, 0.6118], [1.8583, 0.6107], [1.863, 0.6098], [1.8678, 0.6079], [1.8731, 0.6058], [1.8783, 0.6037], [1.8834, 0.6014], [1.8885, 0.5993], [1.8935, 0.5971], [1.8984, 0.5949], [1.9034, 0.5925], [1.9084, 0.5904], [1.9132, 0.5884], [1.9182, 0.5866], [1.9235, 0.5847], [1.9289, 0.5845], [1.934, 0.5844], [1.9391, 0.5844], [1.9442, 0.5845], [1.9502, 0.5851], [1.9501, 0.5912], [1.9497, 0.5964], [1.9494, 0.6016], [1.9493, 0.6069], [1.9493, 0.6121], [1.9493, 0.6173], [1.9493, 0.6225], [1.9493, 0.6277], [1.9493, 0.6329], [1.9493, 0.6381], [1.9493, 0.6433], [1.9493, 0.6487], [1.9493, 0.654], [1.9493, 0.6593], [1.9493, 0.6647], [1.9493, 0.67], [1.9493, 0.6753], [1.9493, 0.6807], [1.9493, 0.686], [1.9493, 0.6913], [1.9493, 0.6936], [1.9204, 0.6936], [1.8914, 0.6936], [1.8624, 0.6936], [1.8335, 0.6936], [1.8045, 0.6936], [1.7755, 0.6936], [1.7466, 0.6936], [1.7176, 0.6936], [1.6886, 0.6936], [1.6597, 0.6936], [1.6307, 0.6936], [1.6017, 0.6936], [1.5728, 0.6936], [1.5438, 0.6936], [1.5148, 0.6936], [1.4859, 0.6936], [1.4569, 0.6936], [1.4279, 0.6936], [1.399, 0.6936], [1.37, 0.6936]]), bot: 0.6215, back: -3.806, stop: "drawerM" }
};
const FRONT = -3.8, BACK = -4.18, OUT = 0.285;
function signed(L, x, y) {
  let d = 1e9, inside = false;
  for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
    const [ax, ay] = L[j], [bx, by] = L[i], ux = bx - ax, uy = by - ay, t = T.MathUtils.clamp(((x - ax) * ux + (y - ay) * uy) / (ux * ux + uy * uy || 1), 0, 1);
    d = Math.min(d, Math.hypot(x - ax - ux * t, y - ay - uy * t));
    if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
  }
  return inside ? -d : d;
}
function cut(mesh, L) {
  const g = mesh.geometry, p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, ix = g.index, M = mesh.matrixWorld, NM = new T.Matrix3().getNormalMatrix(M), W = new Float32Array(p.count * 3), v = new V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(M);
    W.set([v.x, v.y, v.z], i * 3);
  }
  const xs = L.map((q) => q[0]), ys = L.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), D = /* @__PURE__ */ new Map(), dist = (i) => {
    if (!D.has(i)) D.set(i, signed(L, W[i * 3], W[i * 3 + 1]));
    return D.get(i);
  };
  const keep = [], add = { p: [], n: [], u: [] }, face = { p: [], n: [], u: [] }, edge = [];
  const get = (i) => ({ w: [W[i * 3], W[i * 3 + 1], W[i * 3 + 2]], l: [p.getX(i), p.getY(i), p.getZ(i)], n: [n.getX(i), n.getY(i), n.getZ(i)], u: [uv.getX(i), uv.getY(i)], d: dist(i) }), mix = (a, b) => {
    const t = a.d / (a.d - b.d), m = (k) => a[k].map((q, i) => q + (b[k][i] - q) * t);
    return { w: m("w"), l: m("l"), n: m("n"), u: m("u"), d: 0 };
  };
  const fan = (poly, to) => {
    for (let k = 1; k + 1 < poly.length; k++) for (const q of [poly[0], poly[k], poly[k + 1]]) {
      if (to === face) {
        to.p.push(...q.w);
        v.fromArray(q.n).applyMatrix3(NM).normalize();
        to.n.push(v.x, v.y, v.z);
      } else {
        to.p.push(...q.l);
        to.n.push(...q.n);
      }
      to.u.push(...q.u);
    }
  };
  for (let t = 0; t < ix.count; t += 3) {
    const I = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)], X = I.map((i) => W[i * 3]), Y = I.map((i) => W[i * 3 + 1]);
    if (I.some((i) => W[i * 3 + 2] < FRONT) || Math.max(...X) < x0 || Math.min(...X) > x1 || Math.max(...Y) < y0 || Math.min(...Y) > y1) {
      keep.push(...I);
      continue;
    }
    const d = I.map(dist);
    if (d.every((q) => q >= 0)) {
      keep.push(...I);
      continue;
    }
    const Q = I.map(get);
    if (d.every((q) => q <= 0)) {
      fan(Q, face);
      continue;
    }
    const a = [], b = [], c = [];
    for (let k = 0; k < 3; k++) {
      const q = Q[k], r = Q[(k + 1) % 3];
      (q.d <= 0 ? a : b).push(q);
      if (q.d * r.d < 0) {
        const m = mix(q, r);
        a.push(m);
        b.push(m);
        c.push(m);
      }
    }
    fan(a, face);
    fan(b, add);
    if (c.length === 2) edge.push([c[0].w, c[1].w]);
  }
  const base = p.count, all = (at, s, x) => {
    const o = new Float32Array(at.count * s + x.length);
    for (let i = 0; i < at.count; i++) for (let k = 0; k < s; k++) o[i * s + k] = at.getComponent(i, k);
    o.set(x, at.count * s);
    return new T.BufferAttribute(o, s);
  };
  const out = new T.BufferGeometry();
  out.setAttribute("position", all(p, 3, add.p));
  out.setAttribute("normal", all(n, 3, add.n));
  out.setAttribute("uv", all(uv, 2, add.u));
  for (let i = 0; i < add.p.length / 3; i++) keep.push(base + i);
  out.setIndex(keep);
  out.computeBoundingBox();
  out.computeBoundingSphere();
  const f = new T.BufferGeometry();
  f.setAttribute("position", new T.Float32BufferAttribute(face.p, 3));
  f.setAttribute("normal", new T.Float32BufferAttribute(face.n, 3));
  f.setAttribute("uv", new T.Float32BufferAttribute(face.u, 2));
  return { rest: out, face: f, edge };
}
function pile() {
  const P = [], N = [], U = [], C = [];
  const quad = (a, b, c, d, k = [1, 1, 1, 1], s = 1) => {
    const n = new V().subVectors(new V(...b), new V(...a)).cross(new V().subVectors(new V(...d), new V(...a))).normalize(), along = Math.abs(n.y) > 0.7 ? (q) => [q[0], q[2]] : Math.abs(n.x) > 0.7 ? (q) => [q[1] * 1.6, q[2]] : (q) => [q[1] * 1.6, q[0]];
    const T4 = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      P.push(...T4[i]);
      N.push(n.x, n.y, n.z);
      const [u, v] = along(T4[i]);
      U.push(u * 1.7 * s, v * 1.7 * s);
      C.push(k[i], k[i], k[i]);
    }
  };
  return { quad, geo() {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
    return g;
  } };
}
function board(o, [x0, x1], [y0, y1], [z0, z1], shade) {
  const c = (x, y, z) => [x, y, z], f = (q, n) => o.quad(...q, q.map((p) => shade(...p, n)));
  f([c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1)], "前");
  f([c(x1, y0, z0), c(x0, y0, z0), c(x0, y1, z0), c(x1, y1, z0)], "后");
  f([c(x0, y0, z0), c(x0, y0, z1), c(x0, y1, z1), c(x0, y1, z0)], "左");
  f([c(x1, y0, z1), c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1)], "右");
  f([c(x0, y1, z1), c(x1, y1, z1), c(x1, y1, z0), c(x0, y1, z0)], "上");
  f([c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1)], "下");
}
export function shadowed(m, lo) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.customProgramCacheKey = () => key + "-桌肚" + lo;
  m.onBeforeCompile = function(s, r) {
    was.call(this, s, r);
    s.vertexShader = "varying float wz;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nwz=(modelMatrix*vec4(transformed,1.)).z;");
    s.fragmentShader = "varying float wz;\n" + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb*=mix(${lo.toFixed(3)},1.,smoothstep(-3.90,-3.69,wz));`);
  };
  return m;
}
function drawer(scene, group, m, { line: LINE, bot, back: backZ, stop }, soft) {
  const { rest, face, edge } = cut(m, LINE);
  m.geometry = rest;
  const d = new T.Group();
  d.name = "vanity_drawer";
  const front = new T.Mesh(face, m.material);
  front.name = "drawer_face";
  front.raycast = () => {
  };
  d.add(front);
  group.add(d);
  const ends = edge.flat(), zAt = (x2, y) => {
    let b = 1e9, z = 0;
    for (const q of ends) {
      const e = (q[0] - x2) ** 2 + (q[1] - y) ** 2;
      if (e < b) {
        b = e;
        z = q[2];
      }
    }
    return z - 25e-4;
  };
  const wood = (r, g, b, lo, side = T.FrontSide) => {
    const q = shadowed(warmLit(new T.MeshStandardMaterial({ map: mapOf("style_walnut", { srgb: true }), vertexColors: true, roughness: 0.8, side }), [1.12, 0.95, 0.76], 1, 0.04), lo);
    q.color.setRGB(r, g, b);
    return q;
  };
  const shell = pile(), rim = pile();
  for (const [a, b] of edge) {
    shell.quad(a, b, [b[0], b[1], BACK], [a[0], a[1], BACK], [0.62, 0.62, 0.1, 0.1]);
    rim.quad(a, b, [b[0], b[1], backZ], [a[0], a[1], backZ], [0.8, 0.8, 0.7, 0.7]);
  }
  const far = LINE, ys = LINE.map((q) => q[1]), mid = [(Math.min(...LINE.map((q) => q[0])) + Math.max(...LINE.map((q) => q[0]))) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  for (let i = 0; i < far.length; i++) {
    const p = far[i], q = far[(i + 1) % far.length], s = (e, k) => [mid[0] + (e[0] - mid[0]) * k, mid[1] + (e[1] - mid[1]) * k], a = s(p, 1.004), b = s(q, 1.004), c = s(p, 0.996), d2 = s(q, 0.996);
    const zp = zAt(...p), zq = zAt(...q);
    shell.quad([...a, zp], [...b, zq], [...b, BACK], [...a, BACK], [0.6, 0.6, 0.1, 0.1]);
    rim.quad([...c, zp], [...d2, zq], [...d2, backZ], [...c, backZ], [0.8, 0.8, 0.7, 0.7]);
  }
  const cap = (o, z, k) => {
    const s = new T.ShapeGeometry(new T.Shape(LINE.map((q) => new T.Vector2(...q)))), a = s.attributes.position, I = s.index;
    for (let t = 0; t < I.count; t += 3) {
      const q = [0, 1, 2].map((j) => [a.getX(I.getX(t + j)), a.getY(I.getX(t + j)), z]);
      o.quad(q[0], q[1], q[2], q[2], [k, k, k, k]);
    }
  };
  cap(shell, BACK, 0.1);
  cap(rim, backZ, 0.8);
  const dark = new T.Mesh(shell.geo(), wood(0.62, 0.34, 0.22, 0.16, T.DoubleSide)), lip = new T.Mesh(rim.geo(), wood(1.3, 0.44, 0.24, 0.8, T.DoubleSide));
  dark.name = "drawer_well";
  scene.add(dark);
  const x0 = Math.min(...LINE.map((q) => q[0])) + 7e-3, x1 = Math.max(...LINE.map((q) => q[0])) - 7e-3, W = 9e-3, top = 0.668, z1 = backZ + 5e-4, z0 = z1 - 0.345, box = pile();
  const sm = T.MathUtils.smoothstep, inner = (x2, y, z) => {
    const e = Math.min(sm(x2, x0 + W - 1e-3, x0 + W + 0.05), 1 - sm(x2, x1 - W - 0.05, x1 - W + 1e-3)), f = Math.min(sm(z, z0 + W - 1e-3, z0 + W + 0.05), 1 - sm(z, z1 - 0.05, z1 + 1e-3));
    return (0.56 + 0.44 * e) * (0.56 + 0.44 * f);
  };
  const wall = (x2, y, z, n) => n === "上" ? 1 : 0.6 + 0.4 * sm(y, bot, top);
  board(box, [x0, x0 + W], [bot, top], [z0, z1], wall);
  board(box, [x1 - W, x1], [bot, top], [z0, z1], wall);
  board(box, [x0 + W, x1 - W], [bot, top], [z0, z0 + W], wall);
  board(box, [x0 + W, x1 - W], [bot, top - 4e-3], [z1 - 4e-3, z1], wall);
  {
    const nx = 14, nz = 16, a = x0 + W, b = x1 - W, c = z0 + W, e = z1 - 4e-3, y = bot + 6e-3;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const q = [[i, j + 1], [i + 1, j + 1], [i + 1, j], [i, j]].map(([u, v]) => [a + (b - a) * u / nx, y, c + (e - c) * v / nz]);
      box.quad(...q, q.map((p) => inner(...p)));
    }
    box.quad([x0, bot, z0], [x1, bot, z0], [x1, bot, z1], [x0, bot, z1], [0.4, 0.4, 0.4, 0.4]);
  }
  const chest = new T.Mesh(box.geo(), wood(2.5, 1.85, 1.22, 0.34));
  chest.name = "drawer_box";
  const inn = new T.Group();
  inn.name = "drawer_inside";
  inn.add(lip, chest);
  inn.traverse((o) => {
    o.raycast = () => {
    };
  });
  dark.raycast = () => {
  };
  scene.add(inn);
  soft?.(inn, { x0: x0 + W, x1: x1 - W, z0: z0 + W, z1: z1 - 4e-3, y: bot + 62e-4, top });
  inn.traverse((o) => {
    o.raycast = () => {
    };
  });
  let at = 0, want = 0;
  const x = [Math.min(...LINE.map((q) => q[0])), Math.max(...LINE.map((q) => q[0]))], y0 = Math.min(...ys);
  const place = (k) => {
    at = k;
    d.position.z = inn.position.z = OUT * k;
    dark.visible = inn.visible = k > 5e-4;
  };
  place(0);
  return {
    stop,
    inn,
    place,
    box: (b) => {
      b.min.set(x[0], y0, -3.8);
      b.max.set(x[1], 0.694, -3.74 + OUT * at);
    },
    to(k) {
      want = k;
    },
    update(dt) {
      if (at === want) return;
      const v = want ? 1.75 : 2.1;
      let k = at + Math.sign(want - at) * Math.min(Math.abs(want - at), dt * v * (0.22 + 1.1 * Math.sqrt(Math.abs(want - at) * (1 - Math.abs(want - at)) + 0.02)));
      if (Math.abs(want - k) < 2e-3) k = want;
      place(k);
    }
  };
}
function weld(m) {
  const g = m.geometry.clone(), p = g.attributes.position, ix = g.index, M = m.matrixWorld, I = M.clone().invert(), v = new V(), id = new Int32Array(p.count).fill(-1), pt = [], mem = [], seen = /* @__PURE__ */ new Map(), R = 22e-4;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(M);
    if (v.y < 0.69 || v.y > 0.775 || v.z < -4.17) continue;
    const k = [v.x, v.y, v.z].map((x) => Math.round(x * 2e4)).join();
    let q2 = seen.get(k);
    if (q2 === void 0) {
      q2 = pt.length;
      seen.set(k, q2);
      pt.push(v.clone());
      mem.push([]);
    }
    id[i] = q2;
    mem[q2].push(i);
  }
  const E = /* @__PURE__ */ new Map(), nb = pt.map(() => /* @__PURE__ */ new Set());
  for (let t = 0; t < ix.count; t += 3) {
    const a = [0, 1, 2].map((k) => id[ix.getX(t + k)]);
    for (let k = 0; k < 3; k++) {
      const x = a[k], y = a[(k + 1) % 3];
      if (x < 0 || y < 0 || x === y) continue;
      nb[x].add(y);
      nb[y].add(x);
      const q2 = x < y ? x * 1e6 + y : y * 1e6 + x;
      E.set(q2, (E.get(q2) || 0) + 1);
    }
  }
  const edges = [...E].filter((e) => e[1] === 1).map(([q2]) => [Math.floor(q2 / 1e6), q2 % 1e6]), B = [...new Set(edges.flat())], C = 4e-3, cell = (q2) => [q2.x, q2.y, q2.z].map((x) => Math.floor(x / C)), H = /* @__PURE__ */ new Map(), put = (k, x) => {
    let l = H.get(k);
    if (!l) H.set(k, l = []);
    l.push(x);
  };
  for (const b of B) put(cell(pt[b]).join(), b);
  const around = (q2) => {
    const [x, y, z] = cell(q2), o = [];
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) o.push(...H.get([x + a, y + b, z + c].join()) || []);
    return o;
  };
  const near = /* @__PURE__ */ new Map();
  for (const b of B) {
    let d = R, n2 = -1;
    for (const c of around(pt[b])) {
      if (c === b || nb[b].has(c)) continue;
      const e = pt[b].distanceTo(pt[c]);
      if (e < d) {
        d = e;
        n2 = c;
      }
    }
    if (n2 >= 0) near.set(b, n2);
  }
  const done = /* @__PURE__ */ new Set(), move2 = (b, q2) => {
    pt[b].copy(q2);
    done.add(b);
  };
  for (const [b, n2] of near) if (near.get(n2) === b && b < n2) {
    const q2 = pt[b].clone().lerp(pt[n2], 0.5);
    move2(b, q2);
    move2(n2, q2);
  }
  const inc = pt.map(() => []);
  for (const e of edges) {
    inc[e[0]].push(e);
    inc[e[1]].push(e);
  }
  const L = new T.Line3();
  for (const b of B) {
    if (done.has(b)) continue;
    let d = R, best = null;
    const c = new V();
    for (const n2 of around(pt[b])) for (const [x, y] of inc[n2]) {
      if (x === b || y === b || nb[b].has(x) && nb[b].has(y)) continue;
      L.set(pt[x], pt[y]).closestPointToPoint(pt[b], true, c);
      const e = c.distanceTo(pt[b]);
      if (e < d) {
        d = e;
        best = c.clone();
      }
    }
    if (best) move2(b, best);
  }
  for (const b of done) for (const i of mem[b]) {
    v.copy(pt[b]).applyMatrix4(I);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  const n = g.attributes.normal, at = /* @__PURE__ */ new Map(), q = new V();
  for (let b = 0; b < pt.length; b++) {
    const k = pt[b].toArray().map((x) => Math.round(x * 2e4)).join();
    const l = at.get(k);
    if (l) l.push(...mem[b]);
    else at.set(k, [...mem[b]]);
  }
  for (const l of at.values()) {
    if (l.length < 2) continue;
    const N0 = l.map((i) => new V().fromBufferAttribute(n, i));
    l.forEach((i, k) => {
      q.set(0, 0, 0);
      for (const o of N0) if (o.dot(N0[k]) > 0.35) q.add(o);
      q.normalize();
      n.setXYZ(i, q.x, q.y, q.z);
    });
  }
  m.geometry = g;
}
export function vanityDrawer(scene, group, dress) {
  let m = null;
  group.getObjectByName("vanity")?.traverse((o) => {
    if (o.isMesh && o.name === "meshes0") m = o;
  });
  if (!m) return null;
  group.updateMatrixWorld(true);
  weld(m);
  clearJewels(m, DX);
  jewels(scene, DX);
  clearCasket(m, DX);
  casket(scene, DX);
  clearToiletry(m, DX);
  toiletry(scene, DX);
  const soft = dress?.(scene, group, m, DX), D = {};
  soft?.use(shadowed);
  for (const id in SPECS) D[id] = drawer(scene, group, m, SPECS[id], soft?.[id]);
  const back = new T.Mesh(m.geometry, new T.MeshBasicMaterial({ color: 4856844, side: T.BackSide }));
  back.name = "vanity_lining";
  back.matrixAutoUpdate = false;
  back.matrix.copy(m.matrixWorld);
  back.raycast = () => {
  };
  scene.add(back);
  let open = null;
  const b3 = new T.Box3(), p = new V();
  return globalThis.__drawer = {
    D,
    OUT,
    soft,
    get open() {
      return open;
    },
    stop: (id) => D[id].stop,
    place(k, id = "L") {
      D[id].place(k);
    },
    set(id, Sound) {
      if (id === open) return;
      if (open) D[open].to(0);
      if (id) D[id].to(1);
      slide(Sound, !!id);
      open = id;
    },
    
    pick(px, py, camera, found, near) {
      if (found?.kind === "crabby" || camera.position.z < -3.68) return null;
      let best = null, score = 1;
      for (const id in D) {
        D[id].box(b3);
        b3.getCenter(p);
        const far = p.distanceTo(camera.position);
        if (far > 4.5 || found && found.kind !== "floor" && near < far - 0.45) continue;
        let a = 1e9, b = -1e9, c = 1e9, e = -1e9, ok = true;
        for (let i = 0; i < 8; i++) {
          p.set(i & 1 ? b3.max.x : b3.min.x, i & 2 ? b3.max.y : b3.min.y, i & 4 ? b3.max.z : b3.min.z).project(camera);
          if (Math.abs(p.z) > 1) ok = false;
          const u = (p.x + 1) * innerWidth / 2, v = (1 - p.y) * innerHeight / 2;
          a = Math.min(a, u);
          b = Math.max(b, u);
          c = Math.min(c, v);
          e = Math.max(e, v);
        }
        const q = Math.max(Math.abs(px - (a + b) / 2) / Math.max((b - a) / 2 + 3, 22), Math.abs(py - (c + e) / 2) / Math.max((e - c) / 2 + 4, 22));
        if (ok && q < score) {
          score = q;
          best = { kind: "drawer", id };
        }
      }
      return best;
    },
    jewel: jewelLevel,
    update(dt) {
      for (const id in D) D[id].update(dt);
    }
  };
}
function slide(Sound, on) {
  const c = Sound?.ctx;
  if (!c || !Sound.master) return;
  const sr = 22050, len = on ? 0.75 : 0.7, n = len * sr | 0, buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0);
  let a = 0, b = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n, e = Math.sin(Math.PI * Math.min(1, t * 1.08)) ** 0.8 * (0.7 + 0.3 * Math.sin(i / sr * 2 * Math.PI * 31));
    a += (Math.random() * 2 - 1 - a) * 0.16;
    b += (a - b) * 0.02;
    const k = (i - n * (on ? 0.9 : 0.86)) / sr;
    d[i] = (a - b) * e * 0.55 + (k > 0 ? Math.sin(2 * Math.PI * (on ? 150 : 118) * k) * Math.exp(-k * 48) * (on ? 0.28 : 0.6) : 0);
  }
  const s = c.createBufferSource(), g = c.createGain();
  s.buffer = buf;
  g.gain.value = 0.32;
  s.connect(g).connect(Sound.master);
  s.start();
}
