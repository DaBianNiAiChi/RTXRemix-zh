const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['NVIDIA architecture detected, setting default raytrace modes to Trace Ray (Indirect Integrate) and Ray Query (GBuffer, Direct Integrate)','检测到 NVIDIA 架构，默认光追模式设为 Trace Ray（间接积分）和 Ray Query（G-Buffer、直接积分）'],
 ["Is Primary or Secondary Hit Outside NRC's Axis Aligned Bounding Box",'主或次级命中是否在 NRC 轴对齐包围盒之外'],
 ["Invalid value (NaN) detected on USD attribute 'colorTemperature' on '",'在以下对象上检测到 USD 属性 colorTemperature 的无效值(NaN):'],
 ["Invalid value (NaN) detected on USD attribute 'exposure' on '",'在以下对象上检测到 USD 属性 exposure 的无效值(NaN):'],
 ["Invalid value (NaN) detected on USD attribute 'intensity' on '",'在以下对象上检测到 USD 属性 intensity 的无效值(NaN):'],
 ['NVIDIA architecture without HW RTX support detected, setting default graphics settings to Low, but your experience may not be optimal','检测到无硬件 RTX 支持的 NVIDIA 架构，默认图形设置设为低，但体验可能不是最佳'],
 ['NVIDIA Turing architecture detected, setting default graphics settings to Low','检测到 NVIDIA Turing 架构，默认图形设置设为低'],
 ['NVIDIA Ampere architecture detected, setting default graphics settings to Medium','检测到 NVIDIA Ampere 架构，默认图形设置设为中'],
 ['NVIDIA Ada architecture detected, setting default graphics settings to High','检测到 NVIDIA Ada 架构，默认图形设置设为高'],
 ['NVIDIA Blackwell architecture detected, setting default graphics settings to Ultra','检测到 NVIDIA Blackwell 架构，默认图形设置设为极致'],
 ['InitializeProcThreadAttributeList (size) succeeded, expected failure','InitializeProcThreadAttributeList (size) 成功了，预期失败'],
];
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
