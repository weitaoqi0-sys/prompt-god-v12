"use strict";
let kind="image",mode="simple";const $=id=>document.getElementById(id),v=id=>$(id)?.value||"";
const has=(s,re)=>re.test(s);const clean=s=>String(s||"").trim();
function setKind(k){kind=k;document.querySelectorAll(".tabs .tab").forEach(b=>b.classList.toggle("active",b.dataset.kind===k));}
document.querySelectorAll(".tabs .tab").forEach(b=>b.addEventListener("click",()=>setKind(b.dataset.kind)));
$("simpleMode").onclick=()=>{mode="simple";$("simplePanel").classList.remove("hidden");$("proPanel").classList.add("hidden");$("simpleMode").classList.add("active");$("proMode").classList.remove("active")};
$("proMode").onclick=()=>{mode="pro";$("proPanel").classList.remove("hidden");$("simplePanel").classList.add("hidden");$("proMode").classList.add("active");$("simpleMode").classList.remove("active")};
function analyze(s){
 const a={raw:s,person:has(s,/女生|女孩|女人|女性|男生|男人|男性|人物|模特|人像|自拍|脸部|面部/),adult:has(s,/成年|成人|20岁|21岁|25岁|30岁|年轻女性|年轻男人/),gender:has(s,/男生|男人|男性/)?"男性":"女性",origin:has(s,/中国|华人/)?"中国":has(s,/日本/)?"日本":has(s,/韩国/)?"韩国":has(s,/东亚/)?"东亚":"",access:[],action:"",scene:"",style:"",camera:"",light:"",subject:"",assumptions:[],shot:"",mood:"",hair:"",clothing:"",props:[]};
 if(has(s,/墨镜|太阳镜/))a.access.push("太阳镜");if(has(s,/眼镜/))a.access.push("眼镜");if(has(s,/帽子/))a.access.push("帽子");if(has(s,/耳环|耳饰/))a.access.push("耳饰");if(has(s,/项链/))a.access.push("项链");
 if(has(s,/yes|比耶|剪刀手|v字|手势/))a.action="抬起一只手或双手，在脸部附近形成清晰的 V 字手势；食指与中指自然分开，其余手指自然弯曲，手掌朝向符合拍摄角度";
 else if(has(s,/跳舞|舞蹈/))a.action="身体重心随节奏自然转移，肩、躯干、手臂与腿部动作协调，动作有准备、展开和收势";
 else if(has(s,/跑步|奔跑/))a.action="身体向前推进，摆臂与步伐相互配合，落脚和重心变化符合真实运动规律";
 else if(has(s,/走路|行走/))a.action="以自然步幅行走，脚步交替、骨盆和肩部产生轻微反向摆动，衣物随步伐产生小幅惯性";
 else if(has(s,/喝咖啡|喝水|饮用/))a.action="手部自然握持杯具，杯口与嘴唇接触关系准确，抬杯、饮用和放下动作连续";
 else if(has(s,/转头|回头|看向|视线|眨眼/))a.action="眼球视线先发生细微移动，随后眼睑与头部做幅度克制的连续调整，动作顺序清楚，避免整张脸僵硬平移";
 else if(has(s,/微笑|笑|可爱|甜美/))a.action="面向镜头呈现轻松自然的微笑，眼周与嘴角共同参与表情，避免夸张咧嘴或僵硬定格";
 else a.action=a.person?"保持自然放松的姿态，肩颈不过度紧绷，身体重心稳定，避免僵硬摆拍":"主体姿态与物体结构、场景用途和重力方向一致";
 if(has(s,/咖啡厅|咖啡馆/))a.scene="温暖舒适的现代咖啡厅，桌椅、窗户和室内陈设构成有纵深但不过度抢眼的环境";else if(has(s,/海边|沙滩|海岸/))a.scene="开阔海岸线、自然海浪与真实地平线，近处沙地或礁石提供前景层次";else if(has(s,/雨夜|夜晚|夜景|霓虹/))a.scene="夜间城市环境，真实灯源与湿润表面的反射建立空间层次";else if(has(s,/街道|城市/))a.scene="具有明确透视纵深的城市街道，建筑边线与地面延伸方向自然";else if(has(s,/森林|树林|草地/))a.scene="自然户外环境，前景、中景与远处植被形成层次，避免背景细节杂乱";else if(has(s,/房间|卧室|客厅|家里/))a.scene="具有生活痕迹但整洁克制的室内空间，家具尺度与人物比例真实";else if(has(s,/黑洞|宇宙|太空/))a.scene="深邃宇宙空间，星尘、暗部和引力透镜形成尺度感，主体轮廓与背景清楚分离";else a.scene="简洁且符合创意主题的真实环境，背景元素数量受控，空间透视自然";
 if(has(s,/动漫|二次元|漫画|日漫/))a.style="高完成度日系动漫视觉，线条控制稳定，色块与阴影层次清楚，角色设计统一";else if(has(s,/电影|大片|电影感/))a.style="电影级视觉语言，具有明确的主体层级、受控景深和连贯的色彩设计";else if(has(s,/写实|真实|真人|照片|摄影|随手拍/))a.style="真实摄影质感，保留自然光学特征、可信材质和细微的不完美";else if(has(s,/3d|三维|卡通/))a.style="高品质三维视觉，几何结构、材质粗糙度、反射和阴影遵循统一光照逻辑";else a.style="高完成度商业视觉表达，主体明确，材质可信，色彩与环境统一";
 if(has(s,/自拍|手机拍|随手拍/))a.camera="接近真实手机镜头的视角，保持自然透视，不使用夸张广角拉伸";else if(has(s,/极近|大特写|脸部特写|面部特写|眼睛特写/))a.camera="极近距离面部特写，机位接近眼睛高度，焦点落在近侧眼睛与面颊";else if(has(s,/特写|近景/))a.camera="近景或特写，主体细节占据画面主要面积";else if(has(s,/全身/))a.camera="全身构图，完整保留头顶、手脚与姿态边界";else if(has(s,/远景/))a.camera="远景构图，主体与环境尺度关系清晰";else a.camera="中近景主体优先构图，保留足够环境信息与自然透视";
 a.light=has(s,/夕阳|日落|黄昏/)?"低角度暖色夕阳作为主光，形成柔和侧光或逆光，阴影方向稳定":has(s,/夜晚|夜景|霓虹/)?"环境实景光源与局部补光共同塑造主体，保留暗部层次":has(s,/窗光|窗边|室内自然光/)?"来自窗户方向的大面积柔和自然光，亮面宽而平缓，阴影边缘柔软":"大面积柔和主光从主体前上方进入，辅以低强度环境反射，避免硬阴影和无来源高光";
 a.subject=has(s,/车|汽车|跑车|摩托/)?"车辆主体":has(s,/猫|狗|宠物/)?"动物主体":has(s,/蛋糕|美食|拉面|食物|咖啡/)?"美食主体":has(s,/建筑|房子|大楼/)?"建筑主体":a.person?"人物主体":"创意主体";
 a.hair=has(s,/黑发|黑色长发|黑色直发/)?"黑色头发，发丝方向与重力一致，发束层次清楚":"头发或主体表面细节遵循真实结构，不出现无来源的碎片";
 a.clothing=has(s,/西装/)?"剪裁合体的西装，肩线、领口和衣料褶皱符合身体姿态":has(s,/裙子|连衣裙/)?"自然垂坠的裙装，布料重量与褶皱方向可信":has(s,/制服/)?"结构清晰、版型合理的制服":"与场景匹配的简洁服装，面料厚度、缝线和褶皱符合真实穿着状态";
 a.mood=has(s,/可爱|甜美/)?"清新甜美、亲和而克制":"自然、可信，与主题一致";
 if(a.person&&!a.adult)a.assumptions.push("未指定年龄，人物默认设定为成年，避免无依据的具体年龄");if(!has(s,/服装|穿着|衣服|裙|西装|制服/)&&a.person)a.assumptions.push("服装采用低干扰、符合场景的日常款式");if(!has(s,/比例|构图|特写|近景|全身|远景/))a.assumptions.push("未指定景别，采用中近景并保证主体完整");return a;
}
function getIdea(){return clean(mode==="simple"?v("idea"):v("details"));}
function getSettings(idea){let a=analyze(idea);if(mode==="pro"){if(v("subject")&&!v("subject").includes("自动"))a.subject=v("subject");if(v("person")&&!v("person").includes("自动识别")&&!v("person").includes("不指定")){a.person=true;a.adult=true;a.gender=v("person").includes("男性")?"男性":"女性";a.origin=v("person").includes("中国")?"中国":v("person").includes("日本")?"日本":v("person").includes("韩国")?"韩国":"欧美";}if(v("style")&&!v("style").includes("自动"))a.style=v("style");if(v("scene")&&!v("scene").includes("自动")&&!v("scene").includes("自定义"))a.scene=v("scene");if(v("camera")&&!v("camera").includes("自动"))a.camera=v("camera");}return a;}
function imagePrompt(idea,a,ratio,ultra){let portrait=a.person;let framing=has(idea,/极近|大特写|脸部特写|面部特写|眼睛特写/)?"脸部占据画面主体，优先保留双眼、鼻部与唇部的结构关系；裁切边缘有意而稳定，不意外切断关键五官":has(idea,/全身/)?"人物完整置于画面内，头顶、双手和双脚留出合理安全边距":has(idea,/半身/)?"从头部至腰部附近取景，手势与上半身姿态完整可读":"主体占画面约 55–75%，根据视觉重心安排留白，避免主体贴边或无目的居中";
const closePortrait=portrait&&has(idea,/极近|大特写|脸部特写|面部特写|眼睛特写/);
let coordinateGuide=closePortrait?'近侧虹膜可优先落在画面横向约 15–25%、纵向约 22–30% 的区域；远侧虹膜依透视落在横向约 58–70%、纵向约 24–34% 的区域。鼻尖位于画面中线右侧，唇缝约在画面高度 60–72%，下巴通常落在 82–92% 高度。以上为构图锚点而非僵硬像素锁定，必须服从用户给定的参考构图与脸部朝向。':'主体视觉中心按画面重心安排；人物肖像通常将眼睛放在上部约 28–40% 区域，产品或物体则优先保证轮廓完整和关键结构可读。';
let sections=[
`【创作目标与画幅】\n将用户创意“${idea}”转化为一张完成度高、视觉逻辑统一的${ratio}静态图像。只强化用户的核心意图，不擅自添加会改变主题的角色、道具或文字。`,
`【主体身份与造型】\n主体类别：${a.subject}。${portrait?`人物设定：成年${a.origin}${a.gender}；面部骨相、五官比例与表情自然协调，不采用过度美颜或塑料质感。`:'主体的外轮廓、结构比例、尺度和识别特征明确，避免形体含混。'}主体视觉重心明确，外观细节在同一张图中保持一致。`,
`【服装、配饰与材质】\n服装：${portrait?a.clothing:'材质与表面处理符合主体用途和环境'}。配饰：${a.access.join('、')||'仅使用创意中明确出现的配饰，不额外堆叠装饰'}。材质需呈现真实厚度、边缘、纹理密度、反射强度与磨损程度；不同材质不能共享同一种高光。`,
`【姿态、动作与表情】\n${a.action}。动作姿态要有明确的身体支撑关系，肩颈、躯干、关节和手指结构自然。若出现手势，逐根手指保持数量、方向、关节弯曲和相互遮挡关系正确。表情肌肉变化克制，眼神方向与头部朝向协调。`,
`【空间、背景与层次】\n场景：${a.scene}。将空间分为前景、中景和背景：前景只放置有助于纵深的元素，中景承载主体，背景提供地点线索但不争夺注意力。地平线、墙面、桌面、建筑边线等固定结构保持合理透视；物体与地面接触处有可信阴影。`,
`【构图、坐标与裁切】\n构图策略：${framing}。画面先确立主体视觉中心，再安排次级视觉元素；视线引导从主体最重要的识别特征延伸到环境。人物肖像优先让双眼处于画面上部约 28–40% 区域，除非用户指定极端裁切或低机位；头顶、下巴、手部与配饰留出符合景别的边界。避免无意切掉关节、手指或主体识别部位。`,
`【摄影机位与光学】\n镜头语言：${a.camera}。默认采用自然透视的标准或中焦视角，避免夸张广角造成脸部和肢体变形；相机高度与主体视线关系明确。对焦落在最重要的识别细节上，景深由主体与背景距离决定，前后景虚化程度连续，不出现局部无规律锐化。`,
`【光线与阴影】\n${a.light}。主光方向固定且可解释，辅光只用于抬起暗部，不抹平体积。额头、面颊、鼻梁、材质边缘或产品高光应形成连续的亮度过渡；投影方向与光源位置一致，接触阴影保留，暗部仍有纹理。`,
`【色彩、曝光与氛围】\n整体氛围：${a.mood}。建立主色、辅助色和少量强调色的层级，肤色或主体固有色不被环境色污染到失真。白平衡稳定，亮部不大面积死白，暗部不压成无细节纯黑；饱和度受控，避免廉价 HDR 和过度锐化。`,
`【微观细节与真实质感】\n${portrait?'皮肤保留不同区域的真实纹理尺度：面颊细腻毛孔、鼻部自然光泽、眼周柔软过渡、少量细微绒毛与正常肤色起伏；睫毛、眉毛、虹膜边缘和唇纹清晰但不过度描边。':'主体表面保留与材质相符的微观纹理、边缘细节、细小瑕疵和合理反射；细节尺度随拍摄距离变化。'}头发、织物、金属、玻璃、木材和皮革等材质分别呈现不同的纹理与光学响应。`,
`【主体局部结构与识别细节】\n${portrait?'眉毛沿眉骨自然生长，睫毛有细小长度和方向差；虹膜与瞳孔边界可辨但不过分锐利，眼白保留自然色差。鼻梁由额头向鼻尖平滑过渡，鼻翼与鼻孔结构对称且符合当前角度。嘴唇保留唇峰、唇缘、唇纹和自然湿润度，牙齿只在确实张嘴时出现。耳廓、发际线和下颌转折不被模糊成一团。':'主体的关键识别部位需要明确边缘、连接方式、厚度和比例；可动部件与主体连接处结构完整，细节不会无故消失或重复。'}`,
`【画面几何与空间坐标】\n画幅按${ratio}建立稳定坐标系。${coordinateGuide}主体重心、视觉中心和留白区彼此协调；主体轮廓与画面边界保持明确距离，除非创意明确要求贴边裁切。近大远小关系、遮挡顺序、接触点和投影落点一致。所有物体遵循同一透视消失方向，避免背景建筑、桌面和主体尺度互相矛盾。`,
`【焦点、景深与光学表现】\n焦点优先落在主体最重要的识别细节上；近处与远处的清晰度按真实景深渐变，不出现一只眼睛、半张脸或物体边缘无原因地突然失焦。背景虚化保留自然光斑形状和空间层次，避免数字涂抹感。高光不过曝，暗部不出现色块断层，边缘不产生过量锐化白边。`,
`【环境细节与物理接触】\n主体与环境必须真实接触：脚底或物体底部有承托关系，手握物件时手指环绕方向正确，衣物与身体之间存在合理厚度和褶皱，头发不会穿过皮肤或饰品。环境中的风、湿度、灰尘、水汽或反射只在创意需要时出现，并且方向与光源和空间条件一致。`,
`【图像一致性与最终约束】\n所有元素共享同一空间、同一光源逻辑和同一透视系统。轮廓边缘干净但不产生抠图感，细节丰富但不堆砌。保持主体数量、身体结构、物体数量和相互关系准确；画面中不出现未要求的文字、标志、水印或边框。`
];if(!ultra)sections=sections.filter((_,i)=>[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].includes(i));return `图片专业提示词｜${ultra?'导演级·超精细':'专业级·高细节'}\n\n${sections.join('\n\n')}`;}
function videoPrompt(idea,a,ratio,duration,fps,ultra){
 let frames=duration*fps,beats=[];
 if(duration===9){
  beats=[
   ['0.00–1.20s',`建立初始构图与主体状态；${a.person?'眼神先稳定在镜头附近，面部肌肉放松':'主体保持清晰可辨的初始姿态'}，环境与光线不变。`],
   ['1.20–2.80s',`开始第一阶段微动作：${a.action}。动作从最小的局部变化启动，避免全身同时启动。`],
   ['2.80–4.30s','动作继续发展，身体重心、关节角度和表情产生连贯响应；镜头保持稳定，主体在画面中的位置只发生有原因的微小变化。'],
   ['4.30–5.75s','动作进入主要变化阶段，姿态或朝向逐渐达到本段最大变化；细节随透视和光照连续改变，不发生形体跳变。'],
   ['5.75–7.20s','主体短暂停留或完成动作峰值，保留自然惯性与微小呼吸；关键细节仍处于清晰焦平面。'],
   ['7.20–8.21s','动作开始回收，主体逐渐回到更接近初始的姿态或视线；运动速度自然减缓，不突然反向。'],
   ['8.21–9.00s','最后的回望或动作余势自然完成；在最后几帧保留一次符合情境的微动作，随后按用户要求结束，不额外添加淡出或切镜。']
  ];
  if(has(idea,/视线|看向|目光|转头|回头|闭眼|眨眼|眼睛|眼珠/)){
   beats=[
    ['0.00–1.20s','保持初始极近距离脸部构图；鼻尖朝向画面右侧，两眼均可见。视线先停留在镜头附近，只有自然呼吸带来鼻翼、下巴和颈侧的极轻微起伏。'],
    ['1.20–2.80s','眼球先独立向画面右侧移动，头部暂时保持原角度；虹膜在眼眶内平滑移动，眼睑只做细微跟随，眉毛和嘴角不抢先动作。'],
    ['2.80–4.30s','上眼睑缓慢下降完成一次短暂闭眼，闭合过程连续可见；下眼睑轻微迎合，睫毛随上睑自然下落。随后重新睁开，先露出虹膜下缘，再恢复自然眼裂。'],
    ['4.30–5.75s','头部绕颈侧缓慢转向更侧的角度，眼球继续维持目标方向；鼻尖向画面右缘靠近，近侧脸颊与颧骨的可见面积自然增加，五官随同一头部刚性转动，不发生局部拉伸。'],
    ['5.75–7.20s','保持侧转后的短暂停留，目光从较低位置缓慢抬向画面右上方；头发末端因惯性稍晚移动，鼻梁和颊面的高光随真实朝向改变。'],
    ['7.20–8.21s','头部开始回转，脸部轮廓和双眼连线逐渐恢复更接近初始的角度；视线短暂回到镜头附近，眼球移动略早于头部完全归位。'],
    ['8.21–9.00s','在回望余势中完成一次轻微眨眼或眼睑收放，嘴角保持克制，头发末端仍有极小惯性；在动作尚有生命感时结束画面，不添加淡出。']
   ];
  }
 }else{
  const n=7;
  for(let i=0;i<n;i++){
   const st=duration*i/n,ed=duration*(i+1)/n;
   const act=i===0?'主体和环境进入稳定状态，建立明确起始姿态。':i===1?`从局部细节启动动作：${a.action}。`:i===n-1?'动作自然收束，保留合理惯性，结束姿态清楚。':'动作连续发展，重心、关节、表情和附属物产生符合物理规律的响应。';
   beats.push([`${st.toFixed(2)}–${ed.toFixed(2)}s`,act]);
  }
 }
 const sections=[
  `【成片规格】\n生成一条时长严格为 ${duration.toFixed(2)} 秒的连续视频，画幅 ${ratio}，帧率 ${fps} fps，总帧数 ${frames} 帧。时间轴从 0.00 秒开始，到 ${duration.toFixed(2)} 秒结束；不得擅自延长、缩短或插入片头片尾。`,
  `【核心创意与主体】\n用户创意：${idea}。主体：${a.subject}。${a.person?`成年${a.origin}${a.gender}，五官比例与身份特征在全片保持一致。`:'主体形态、尺度和识别特征在全片保持一致。'}动作目标：${a.action}。`,
  `【场景与初始构图】\n场景：${a.scene}。画面比例为 ${ratio}，初始机位：${a.camera}。建立主体与背景的固定空间关系，明确主体在画幅中的位置、大小、朝向和安全裁切边界。背景中的固定线条、地平线、墙面边界和光源位置不得随主体运动漂移。`,
  `【逐段动作时间轴】\n${beats.map((x,i)=>`${i+1}. ${x[0]}：${x[1]}`).join('\n')}`,
  `【动作分层与运动顺序】\n动作必须按照真实身体动力链发生：先由发起部位产生局部变化，再带动相邻关节和躯干，最后由头发、衣物、饰品等附属物产生略微滞后的惯性响应。眼球、眼睑、眉毛、头部、嘴角和肩颈不可无理由同步动作。每次动作都包含启动、加速、减速和稳定阶段；微动作幅度小而可辨，不出现突然跳姿。${has(idea,/视线|看向|目光|转头|回头|闭眼|眨眼|眼睛|眼珠/)?'眼部动作按眼球转动、上眼睑开合、下眼睑轻微迎合、眉部细微响应的顺序执行；头部转动由颈部带动整张脸，不能让鼻子、眼睛和嘴巴各自漂移。眨眼有闭合、短暂停留、重新睁开的完整过程，睁眼时虹膜逐渐露出而非突然弹出。嘴角变化晚于视线变化，幅度小于眼睑动作。':''}`,
  '【摄影机与构图连续性】\n除非用户明确要求运动镜头，否则保持固定机位、固定焦距和稳定曝光。主体转动时允许其在画框内自然偏移，但不能让背景跟着主体移动。透视变化来自真实的主体转动，不通过脸部局部拉伸模拟。对焦优先保持在主体关键识别区域；景深和虚化随距离变化连续。',
  `【光线、材质与环境连续性】\n${a.light}。全片保持光源方向、色温、曝光和背景布局稳定。皮肤、头发、衣物及道具的高光、阴影和纹理随姿态变化自然更新；头发末端和宽松衣料允许轻微滞后，不得穿透身体或凭空改变长度。`,
  '【人物与物体一致性】\n首帧确立主体身份、脸型、五官比例、发型、服装、配饰和所有可见特征；后续帧只允许由动作、透视、遮挡和光照引起的合理变化。保持左右关系、手指数量、关节连接、物体接触点、空间深度和背景固定结构稳定。',
  '【声音与剪辑约束】\n一镜到底，不插入其他镜头，不做无依据的变焦、摇移或切换。只加入与场景和动作匹配的环境声、衣物摩擦声或动作音效；未明确要求时不添加对白、旁白、字幕或音乐。',
  '【逐帧质量约束】\n相邻帧的姿态变化连续，运动模糊只出现在速度较高的局部，不覆盖关键识别细节。禁止闪烁、面部漂移、五官重排、肢体增减、纹理游移、背景呼吸、物体瞬移、动作循环错误和非预期剪辑。最后一帧必须对应时间轴指定的结束状态。'
 ];
 const chosen=ultra?sections:sections.filter((_,i)=>[0,1,2,3,5,6,7,9].includes(i));
 return `视频专业提示词｜${ultra?'导演级·超精细':'专业级·高细节'}\n\n${chosen.join('\n\n')}`;
}
function build(){let idea=getIdea();if(!idea){alert('请先描述创意');return null}let a=getSettings(idea),video=kind==='video',target=mode==='simple'?v('targetSimple'):v('targetPro'),ratio=mode==='simple'?'9:16 竖屏':v('ratio'),duration=mode==='pro'?parseInt(v('duration'),10)||9:9,fps=mode==='pro'?parseInt(v('fps'),10)||24:24,ultra=mode==='simple'||v('detailLevel')!=='high';let cn=video?videoPrompt(idea,a,ratio,duration,fps,ultra):imagePrompt(idea,a,ratio,ultra);let en=`${video?'VIDEO':'IMAGE'} PROMPT — ${ultra?'ULTRA-DETAILED DIRECTOR LEVEL':'PROFESSIONAL HIGH-DETAIL'}\n\nTranslate and preserve every section of the Chinese master prompt below. Do not omit timing, spatial relationships, camera logic, material behavior, continuity constraints or negative requirements.\n\n${cn}`;let neg=video?'身份漂移、脸部变化、五官重排、服装或配饰变化、背景漂移、闪烁、抖动、帧间跳变、动作断裂、关节错位、手指增减、肢体穿模、物体瞬移、纹理游移、无故变焦、非预期切镜、错误运动模糊、字幕乱码、水印。\nIdentity drift, face morphing, facial feature rearrangement, changing clothes or accessories, drifting background, flicker, jitter, temporal jumps, broken motion, dislocated joints, extra or missing fingers, clipping, teleporting objects, texture swimming, unintended zoom or cuts, incorrect motion blur, garbled text, watermark.':'低质量、模糊、主体重复、构图失衡、错误透视、解剖结构错误、五官扭曲、眼睛不对称、额外手指、缺失手指、手部畸形、肢体扭曲、材质混淆、塑料皮肤、过度磨皮、过度锐化、光源矛盾、阴影方向错误、无意义文字、乱码、水印、Logo。\nLow quality, blur, duplicate subject, unbalanced composition, incorrect perspective, malformed anatomy, distorted facial features, asymmetrical eyes, extra or missing fingers, malformed hands, distorted limbs, confused materials, plastic skin, excessive smoothing, oversharpening, inconsistent lighting, incorrect shadows, unwanted text, gibberish, watermark, logo.';return {idea,target,cn,en,neg,a,video,duration,fps,frames:duration*fps,ultra};}
function audit(r){let score=0,checks=[];const add=(ok,label)=>{if(ok)score+=10;checks.push((ok?'✓ ':'△ ')+label)};add(r.idea.length>=12,'创意信息量');add(/主体|人物|产品|动物|建筑|创意主体/.test(r.cn),'主体设计');add(/构图|画幅|画面/.test(r.cn),'构图与画幅');add(/镜头|机位|摄影/.test(r.cn),'摄影机位');add(/光线|光源/.test(r.cn),'光线逻辑');add(/材质|纹理/.test(r.cn),'材质细节');add(/一致性|连续性/.test(r.cn),'一致性约束');add(/负面|禁止|避免/.test(r.cn+r.neg),'风险约束');if(r.video){add(/时间轴|0\.00/.test(r.cn),'时间轴');add(/帧|fps/.test(r.cn),'帧率与帧数')}else add(/微观细节|皮肤|表面/.test(r.cn),'微观质感');return {score,checks};}
function render(r){$('outCN').textContent=r.cn;$('outEN').textContent=r.en;$('outNeg').textContent=r.neg;let q=audit(r);$('status').textContent=`已生成${r.video?'视频':'图片'}导演级提示词 · ${r.target} · ${r.cn.length.toLocaleString()} 字符\n质量检查：${q.score}/100（结构完整度，不代表目标模型实际出图效果）\n${q.checks.join('  |  ')}\n识别：${[r.a.subject,r.a.action,r.a.scene,r.a.style,r.a.camera,r.a.light].filter(Boolean).join(' / ')}\n默认补全：${r.a.assumptions.join('；')||'无明显缺失项'}`;}
$('generateSimple').onclick=()=>{let r=build();if(r)render(r)};$('generatePro').onclick=()=>{let r=build();if(r)render(r)};
function multiVersion(name,r){return `【${name}｜${r.video?'视频':'图片'}完整提示词】\n创作目标：${r.idea}\n执行提示词：\n${r.cn}\n\n负面约束：\n${r.neg}\n\n说明：这是本地规则整理的适配文本，不代表该平台官方参数或实际 API 调用。`;}
$('generateMulti').onclick=()=>{let r=build();if(!r)return;let selected=[...document.querySelectorAll('.multi:checked')].map(x=>x.value);if(!selected.length){alert('请至少选择一种格式');return;}$('outCN').textContent=selected.map(x=>multiVersion(x,r)).join('\n\n──────────\n\n');$('outEN').textContent=selected.map(x=>`【${x}】\n${r.en}`).join('\n\n──────────\n\n');$('outNeg').textContent=r.neg;$('status').textContent=`已生成 ${selected.length} 种结构版本。它们是本地格式适配，不是模型实际推理或官方接口。`;};
async function copy(id){try{await navigator.clipboard.writeText($(id).textContent);alert('已复制')}catch(e){alert('复制失败，请长按文本手动复制')}}$('copyCN').onclick=()=>copy('outCN');$('copyEN').onclick=()=>copy('outEN');$('copyNeg').onclick=()=>copy('outNeg');
$('save').onclick=()=>{let item={date:new Date().toLocaleString(),cn:$('outCN').textContent,en:$('outEN').textContent,neg:$('outNeg').textContent};if(item.cn.includes('生成后将在'))return alert('请先生成提示词');let arr=JSON.parse(localStorage.getItem('pg_history_v12')||'[]');arr.unshift(item);localStorage.setItem('pg_history_v12',JSON.stringify(arr.slice(0,30)));showHistory();alert('已保存到本机历史')};
function showHistory(){let arr=JSON.parse(localStorage.getItem('pg_history_v12')||'[]');$('history').innerHTML=arr.length?arr.map((x,i)=>`<div style="padding:9px 0;border-bottom:1px solid #293952"><b>${x.date}</b><div>${x.cn.slice(0,110).replace(/</g,'&lt;')}…</div><button class="secondary" onclick="loadHistory(${i})">载入</button></div>`).join(''):'暂无历史记录'}window.loadHistory=i=>{let x=JSON.parse(localStorage.getItem('pg_history_v12')||'[]')[i];$('outCN').textContent=x.cn;$('outEN').textContent=x.en;$('outNeg').textContent=x.neg||'';$('status').textContent='已载入历史提示词'};showHistory();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
