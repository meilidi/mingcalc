// 小明计算器 VIP 解锁
// 接口: jsq.mingcalc.cn/XMGetVipItem.ashx (明文 HTTP)
// 原始响应: {"code":1,"des":"","result":{"VipEnd":"","VipEndDes":"","Token":""}}
let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj && obj.result) {
    obj.result.VipEnd = "2099-12-31 23:59:59";
    obj.result.VipEndDes = "永久会员";
    if (!obj.result.Token) obj.result.Token = "vip";
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
