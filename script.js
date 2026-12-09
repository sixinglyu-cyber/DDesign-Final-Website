const stories = [
  {
    id:"blue-ticket", title:"The Blue Ticket", duration:"18 min", icon:"🎟️", count:"8 sentences",
    sentences:[
      ["Clutching the mysterious blue envelope, she hesitated before stepping into the dimly lit corridor.", "Clutch-ing the mys-ter-i-ous blue en-ve-lope, she hes-i-tat-ed be-fore step-ping in-to the dim-ly lit cor-ri-dor."],
      ["A small ticket slipped out and landed beside her shoe.", "A small tick-et slipped out and land-ed be-side her shoe."],
      ["She picked it up and noticed a date written in silver ink.", "She picked it up and no-ticed a date writ-ten in sil-ver ink."],
      ["The ticket invited her to a secret concert at the old theatre.", "The tick-et in-vit-ed her to a se-cret con-cert at the old the-a-tre."],
      ["Although she felt nervous, curiosity pushed her towards the entrance.", "Al-though she felt ner-vous, cu-ri-os-i-ty pushed her to-wards the en-trance."],
      ["A friendly woman in a red coat checked the ticket and smiled.", "A friend-ly wom-an in a red coat checked the tick-et and smiled."],
      ["The doors opened, and warm music floated into the street.", "The doors o-pened, and warm mu-sic float-ed in-to the street."],
      ["She stepped inside, excited to discover what the evening would bring.", "She stepped in-side, ex-cit-ed to dis-cov-er what the eve-ning would bring."]
    ]
  },
  {
    id:"morning-routine", title:"Morning Routine", duration:"15 min", icon:"☀️", count:"8 sentences",
    sentences:[
      ["Every morning, Daniel wakes up when the sunlight reaches his window.", "Ev-ery morn-ing, Dan-iel wakes up when the sun-light reach-es his win-dow."],
      ["He makes his bed and opens the curtains to let fresh air inside.", "He makes his bed and o-pens the cur-tains to let fresh air in-side."],
      ["In the kitchen, he prepares a simple breakfast with eggs and toast.", "In the kitch-en, he pre-pares a sim-ple break-fast with eggs and toast."],
      ["While eating, he checks the weather and plans his day.", "While eat-ing, he checks the weath-er and plans his day."],
      ["He packs his bag carefully and remembers to bring his water bottle.", "He packs his bag care-ful-ly and re-mem-bers to bring his wa-ter bot-tle."],
      ["Before leaving, Daniel waters the little plant beside the door.", "Be-fore leav-ing, Dan-iel wa-ters the lit-tle plant be-side the door."],
      ["He walks to the station instead of taking a crowded bus.", "He walks to the sta-tion in-stead of tak-ing a crowd-ed bus."],
      ["Starting the day calmly helps him feel ready for anything.", "Start-ing the day calm-ly helps him feel read-y for an-y-thing."]
    ]
  },
  {
    id:"naughty-pets", title:"Naughty Pets", duration:"17 min", icon:"🐾", count:"8 sentences",
    sentences:[
      ["Milo the puppy was unusually quiet while his owner cooked dinner.", "Mi-lo the pup-py was un-u-su-al-ly qui-et while his own-er cooked din-ner."],
      ["His curious little nose had discovered a bag of flour on the counter.", "His cu-ri-ous lit-tle nose had dis-cov-ered a bag of flour on the coun-ter."],
      ["A moment later, white powder covered the kitchen floor.", "A mo-ment lat-er, white pow-der cov-ered the kitch-en floor."],
      ["The cat watched from the sofa with a very innocent expression.", "The cat watched from the so-fa with a ver-y in-no-cent ex-pres-sion."],
      ["When the owner returned, Milo wagged his tail and looked surprised.", "When the own-er re-turned, Mi-lo wagged his tail and looked sur-prised."],
      ["The cat slowly walked away as if nothing had happened.", "The cat slow-ly walked a-way as if noth-ing had hap-pened."],
      ["After cleaning the mess, the owner gave both pets a gentle warning.", "Af-ter clean-ing the mess, the own-er gave both pets a gen-tle warn-ing."],
      ["That night, Milo slept early, but the cat was already planning another adventure.", "That night, Mi-lo slept ear-ly, but the cat was al-read-y plan-ning an-oth-er ad-ven-ture."]
    ]
  },
  {
    id:"weekend-market", title:"The Weekend Market", duration:"16 min", icon:"🧺", count:"8 sentences",
    sentences:[
      ["On Saturday morning, Emma visited the market with her grandmother.", "On Sat-ur-day morn-ing, Em-ma vis-it-ed the mar-ket with her grand-moth-er."],
      ["Colourful stalls were filled with fresh fruit and handmade gifts.", "Col-our-ful stalls were filled with fresh fruit and hand-made gifts."],
      ["A friendly seller offered them a small taste of a ripe mango.", "A friend-ly sell-er of-fered them a small taste of a ripe man-go."],
      ["Grandmother chose some vegetables for the evening meal.", "Grand-moth-er chose some veg-e-ta-bles for the eve-ning meal."],
      ["Emma spotted a beautiful notebook covered in tiny flowers.", "Em-ma spot-ted a beau-ti-ful note-book cov-ered in ti-ny flow-ers."],
      ["She counted her coins and realised she had just enough money.", "She count-ed her coins and re-al-ised she had just e-nough mon-ey."],
      ["They carried their bags home while chatting about the afternoon.", "They car-ried their bags home while chat-ting a-bout the af-ter-noon."],
      ["Emma decided that the market was her favourite weekend place.", "Em-ma de-cid-ed that the mar-ket was her fa-vour-ite week-end place."]
    ]
  },
  {
    id:"helpful-neighbour", title:"A Helpful Neighbour", duration:"15 min", icon:"🏡", count:"8 sentences",
    sentences:[
      ["Mr Lee noticed that his elderly neighbour was carrying two heavy bags.", "Mr Lee no-ticed that his el-der-ly neigh-bour was car-ry-ing two heav-y bags."],
      ["He walked over and asked if she needed a hand.", "He walked o-ver and asked if she need-ed a hand."],
      ["She smiled and explained that the bags were full of groceries.", "She smiled and ex-plained that the bags were full of gro-cer-ies."],
      ["Together, they carried everything safely up the stairs.", "To-geth-er, they car-ried ev-ery-thing safe-ly up the stairs."],
      ["She thanked him and offered him a freshly baked biscuit.", "She thanked him and of-fered him a fresh-ly baked bis-cuit."],
      ["They talked for a few minutes beside her front door.", "They talked for a few min-utes be-side her front door."],
      ["Before leaving, Mr Lee promised to help whenever he could.", "Be-fore leav-ing, Mr Lee prom-ised to help when-ev-er he could."],
      ["A small act of kindness made the whole afternoon brighter.", "A small act of kind-ness made the whole af-ter-noon bright-er."]
    ]
  },
  {
    id:"library-mystery", title:"The Library Mystery", duration:"16 min", icon:"📚", count:"8 sentences",
    sentences:[
      ["Sophie found an old photograph tucked inside a library book.", "So-phie found an old pho-to-graph tucked in-side a li-brar-y book."],
      ["On the back, someone had written a date and a mysterious message.", "On the back, some-one had writ-ten a date and a mys-ter-i-ous mes-sage."],
      ["She showed it to the librarian, who looked surprised.", "She showed it to the li-brar-i-an, who looked sur-prised."],
      ["The photograph showed the library before it was renovated.", "The pho-to-graph showed the li-brar-y be-fore it was ren-o-vat-ed."],
      ["A little boy in the picture was holding the same book.", "A lit-tle boy in the pic-ture was hold-ing the same book."],
      ["The librarian recognised him as the library's first volunteer.", "The li-brar-i-an rec-og-nised him as the li-brar-y's first vol-un-teer."],
      ["They placed the photograph in a special display near the entrance.", "They placed the pho-to-graph in a spe-cial dis-play near the en-trance."],
      ["Sophie borrowed another book, hoping to discover more stories.", "So-phie bor-rowed an-oth-er book, hop-ing to dis-cov-er more sto-ries."]
    ]
  },
  {
    id:"rainy-day", title:"A Rainy Day Surprise", duration:"15 min", icon:"🌧️", count:"8 sentences",
    sentences:[
      ["Dark clouds gathered just as Noah left the school building.", "Dark clouds gath-ered just as No-ah left the school build-ing."],
      ["He searched his backpack but could not find his umbrella.", "He searched his back-pack but could not find his um-brel-la."],
      ["A classmate noticed his worried face and shared her umbrella.", "A class-mate no-ticed his wor-ried face and shared her um-brel-la."],
      ["They walked slowly, avoiding the deepest puddles on the pavement.", "They walked slow-ly, a-void-ing the deep-est pud-dles on the pave-ment."],
      ["Near the bus stop, they saw a tiny bird under a bench.", "Near the bus stop, they saw a ti-ny bird un-der a bench."],
      ["Noah gently moved a cardboard box to make a dry shelter.", "No-ah gent-ly moved a card-board box to make a dry shel-ter."],
      ["The bird hopped inside while the rain continued to fall.", "The bird hopped in-side while the rain con-tin-ued to fall."],
      ["Noah arrived home wet but happy about their small rescue.", "No-ah ar-rived home wet but hap-py a-bout their small res-cue."]
    ]
  },
  {
    id:"new-classmate", title:"The New Classmate", duration:"16 min", icon:"🎒", count:"8 sentences",
    sentences:[
      ["A new student stood quietly beside the classroom door.", "A new stu-dent stood qui-et-ly be-side the class-room door."],
      ["Mia noticed that he was holding a timetable upside down.", "Mi-a no-ticed that he was hold-ing a time-ta-ble up-side down."],
      ["She introduced herself and offered to show him around.", "She in-tro-duced her-self and of-fered to show him a-round."],
      ["First, they found the science room at the end of the corridor.", "First, they found the sci-ence room at the end of the cor-ri-dor."],
      ["Then Mia explained where students could borrow sports equipment.", "Then Mi-a ex-plained where stu-dents could bor-row sports e-quip-ment."],
      ["At lunch, she invited him to sit with her friends.", "At lunch, she in-vit-ed him to sit with her friends."],
      ["He began to relax and shared a funny story about his old school.", "He be-gan to re-lax and shared a fun-ny sto-ry a-bout his old school."],
      ["By the end of the day, the new student no longer felt alone.", "By the end of the day, the new stu-dent no long-er felt a-lone."]
    ]
  },
  {
    id:"train-adventure", title:"The Wrong Train", duration:"17 min", icon:"🚆", count:"8 sentences",
    sentences:[
      ["Oliver hurried onto the train just before the doors closed.", "Ol-i-ver hur-ried on-to the train just be-fore the doors closed."],
      ["After finding a seat, he noticed that the station names looked unfamiliar.", "Af-ter find-ing a seat, he no-ticed that the sta-tion names looked un-fa-mil-iar."],
      ["He checked his phone and realised he had boarded the wrong train.", "He checked his phone and re-al-ised he had board-ed the wrong train."],
      ["Instead of panicking, he asked another passenger for advice.", "In-stead of pan-ick-ing, he asked an-oth-er pas-sen-ger for ad-vice."],
      ["The passenger explained where he should change lines.", "The pas-sen-ger ex-plained where he should change lines."],
      ["Oliver got off at the next station and read the signs carefully.", "Ol-i-ver got off at the next sta-tion and read the signs care-ful-ly."],
      ["He finally boarded the correct train and found a window seat.", "He fi-nal-ly board-ed the cor-rect train and found a win-dow seat."],
      ["The unexpected detour taught him to check the platform first.", "The un-ex-pect-ed de-tour taught him to check the plat-form first."]
    ]
  },
  {
    id:"garden-project", title:"The Little Garden", duration:"16 min", icon:"🌱", count:"8 sentences",
    sentences:[
      ["A group of neighbours decided to turn an empty corner into a garden.", "A group of neigh-bours de-cid-ed to turn an emp-ty cor-ner in-to a gar-den."],
      ["They cleared the weeds and prepared the soil together.", "They cleared the weeds and pre-pared the soil to-geth-er."],
      ["One family brought tomato seeds, while another brought flowers.", "One fam-i-ly brought to-ma-to seeds, while an-oth-er brought flow-ers."],
      ["The children painted small signs for each plant.", "The chil-dren paint-ed small signs for each plant."],
      ["Every afternoon, someone came to water the new garden.", "Ev-ery af-ter-noon, some-one came to wa-ter the new gar-den."],
      ["After a few weeks, the first green leaves appeared.", "Af-ter a few weeks, the first green leaves ap-peared."],
      ["Soon, colourful flowers attracted butterflies to the corner.", "Soon, col-our-ful flow-ers at-tract-ed but-ter-flies to the cor-ner."],
      ["The neighbours felt proud of the place they had created together.", "The neigh-bours felt proud of the place they had cre-at-ed to-geth-er."]
    ]
  },
  {
    id:"lost-key", title:"The Missing Key", duration:"15 min", icon:"🔑", count:"8 sentences",
    sentences:[
      ["Lena reached her front door and discovered that her key was missing.", "Le-na reached her front door and dis-cov-ered that her key was miss-ing."],
      ["She checked every pocket in her jacket and schoolbag.", "She checked ev-ery pock-et in her jack-et and school-bag."],
      ["Then she remembered stopping at the bakery on her way home.", "Then she re-mem-bered stop-ping at the bak-er-y on her way home."],
      ["She hurried back and asked the shopkeeper if anyone had found it.", "She hur-ried back and asked the shop-keep-er if an-y-one had found it."],
      ["A customer had left a small key beside the counter.", "A cus-tom-er had left a small key be-side the coun-ter."],
      ["Lena recognised the blue ribbon attached to its handle.", "Le-na rec-og-nised the blue rib-bon at-tached to its han-dle."],
      ["She thanked the shopkeeper and promised to be more careful.", "She thanked the shop-keep-er and prom-ised to be more care-ful."],
      ["At home, she placed the key in a special bowl near the door.", "At home, she placed the key in a spe-cial bowl near the door."]
    ]
  },
  {
    id:"picnic-plan", title:"The Picnic Plan", duration:"16 min", icon:"🧺", count:"8 sentences",
    sentences:[
      ["On Sunday, Ava planned a picnic beside the lake with her cousins.", "On Sun-day, A-va planned a pic-nic be-side the lake with her cous-ins."],
      ["They packed sandwiches, fresh strawberries and a bottle of juice.", "They packed sand-wich-es, fresh straw-ber-ries and a bot-tle of juice."],
      ["Her brother brought a football and a colourful kite.", "Her broth-er brought a foot-ball and a col-our-ful kite."],
      ["When they arrived, the grass was still wet from the morning rain.", "When they ar-rived, the grass was still wet from the morn-ing rain."],
      ["They found a sunny spot under a large tree.", "They found a sun-ny spot un-der a large tree."],
      ["After lunch, the cousins took turns flying the kite.", "Af-ter lunch, the cous-ins took turns fly-ing the kite."],
      ["A gentle breeze carried it high above the water.", "A gen-tle breeze car-ried it high a-bove the wa-ter."],
      ["They went home tired, cheerful and already planning another picnic.", "They went home tired, cheer-ful and al-read-y plan-ning an-oth-er pic-nic."]
    ]
  },
  {
    id:"bakery-morning", title:"The New Bakery", duration:"15 min", icon:"🥐", count:"8 sentences",
    sentences:[
      ["A new bakery opened on the corner of Maple Street.", "A new bak-er-y o-pened on the cor-ner of Ma-ple Street."],
      ["The warm smell of fresh bread reached the pavement outside.", "The warm smell of fresh bread reached the pave-ment out-side."],
      ["Jamie stepped inside and looked at the rows of pastries.", "Ja-mie stepped in-side and looked at the rows of pas-tries."],
      ["The baker recommended a soft bun filled with sweet red beans.", "The bak-er rec-om-mend-ed a soft bun filled with sweet red beans."],
      ["Jamie ordered two buns and a cup of warm milk.", "Ja-mie or-dered two buns and a cup of warm milk."],
      ["While waiting, Jamie noticed a box of books for the community.", "While wait-ing, Ja-mie no-ticed a box of books for the com-mu-ni-ty."],
      ["The owner explained that customers could take a book or leave one.", "The own-er ex-plained that cus-tom-ers could take a book or leave one."],
      ["Jamie left with breakfast and a mystery novel for the weekend.", "Ja-mie left with break-fast and a mys-ter-y nov-el for the week-end."]
    ]
  },
  {
    id:"school-festival", title:"The School Festival", duration:"17 min", icon:"🎈", count:"8 sentences",
    sentences:[
      ["The school hall was busy with students preparing for the annual festival.", "The school hall was bus-y with stu-dents pre-par-ing for the an-nu-al fes-ti-val."],
      ["Some students decorated tables while others practised their performances.", "Some stu-dents dec-o-rat-ed ta-bles while oth-ers prac-tised their per-for-manc-es."],
      ["Nina and her friends ran a small game booth near the entrance.", "Ni-na and her friends ran a small game booth near the en-trance."],
      ["They made colourful signs and arranged the prizes in a neat line.", "They made col-our-ful signs and ar-ranged the priz-es in a neat line."],
      ["At first, only a few visitors stopped to play.", "At first, on-ly a few vis-i-tors stopped to play."],
      ["Then a group of younger students arrived and formed a queue.", "Then a group of young-er stu-dents ar-rived and formed a queue."],
      ["By lunchtime, every prize had been given away.", "By lunch-time, ev-ery prize had been giv-en a-way."],
      ["The friends were tired but proud that their booth was a success.", "The friends were tired but proud that their booth was a suc-cess."]
    ]
  }
];

const $ = id => document.getElementById(id);
const libraryScreen=$("libraryScreen"), practiceScreen=$("practiceScreen"), completionScreen=$("completionScreen"), parkourScreen=$("parkourScreen");
let currentStory=null, step=0;
let shadowRecorder=null, shadowChunks=[], shadowAudioUrl=null, shadowStream=null, shadowRecording=false;
const progress={};

function showScreen(screen){
  libraryScreen.hidden=screen!=="library";
  practiceScreen.hidden=screen!=="practice";
  completionScreen.hidden=screen!=="complete";
  parkourScreen.hidden=screen!=="parkour";
  $("headerSubtitle").textContent=screen==="library"?"Stories":(currentStory?.title||"Stories");
  $("libraryButton").hidden=screen==="library";
  $("parkourButton").hidden=screen==="parkour";
}
function renderLibrary(){
  $("storyGrid").innerHTML="";
  stories.forEach((story,index)=>{
    const card=document.createElement("article");
    card.className="story-card";
    card.tabIndex=0;
    card.setAttribute("role","button");
    card.innerHTML=`<div class="story-art" aria-hidden="true">${story.icon}</div><h2>${story.title}</h2><div class="story-meta">${story.duration}<br>${story.count}</div>`;
    const start=document.createElement("button");
    start.type="button";start.textContent="Start Story";
    start.addEventListener("click",e=>{e.stopPropagation();startStory(index);});
    card.appendChild(start);
    card.addEventListener("click",()=>startStory(index));
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();startStory(index);}});
    $("storyGrid").appendChild(card);
  });
}
function startStory(index){
  currentStory=stories[index];step=0;progress[currentStory.id]=0;
  try{localStorage.setItem("storyProgress",JSON.stringify(progress));}catch(e){}
  renderStep();showScreen("practice");
}
function renderStep(){
  const [sentence,syllables]=currentStory.sentences[step];
  $("practiceTitle").textContent=currentStory.title;
  $("practiceStoryLabel").textContent=`SHORT STORY 0${stories.indexOf(currentStory)+1}`;
  $("sentenceCount").textContent=`Sentence ${step+1}/${currentStory.sentences.length}`;
  $("targetSentence").textContent=sentence;
  $("syllableText").textContent=syllables;
  updateShadowSentence();
  $("nextButton").textContent=step===currentStory.sentences.length-1?"Finish story ✓":"Next sentence →";
  $("backButton").disabled=step===0;
  $("backButton").style.opacity=step===0?".4":"1";
  const track=$("stepTrack");track.innerHTML="";
  currentStory.sentences.forEach((_,i)=>{
    const dot=document.createElement("span");dot.className="step-dot"+(i<step?" done":i===step?" current":"");dot.textContent=i+1;track.appendChild(dot);
  });
  $("progressFill").style.width=`${(step/currentStory.sentences.length)*100}%`;
}
$("libraryButton").addEventListener("click",()=>showScreen("library"));
$("backButton").addEventListener("click",()=>{if(step>0){step--;renderStep();}});
$("nextButton").addEventListener("click",()=>{
  if(step<currentStory.sentences.length-1){step++;progress[currentStory.id]=step;try{localStorage.setItem("storyProgress",JSON.stringify(progress));}catch(e){}renderStep();}
  else finishStory();
});

function finishStory(){
  $("completionCount").textContent=`You completed ${currentStory.sentences.length}/${currentStory.sentences.length} sentences!`;
  $("progressFill").style.width="100%";showScreen("complete");
  try{localStorage.setItem("completed_"+currentStory.id,"true");}catch(e){}
  unlockStorySkin(currentStory.id);
}

$("anotherStoryButton").addEventListener("click",()=>showScreen("library"));
$("repeatStoryButton").addEventListener("click",()=>startStory(stories.indexOf(currentStory)));


// Click-to-gloss is built directly into every sentence in the story practice screen.
// All glosses are stored locally; no online dictionary or full-sentence translation is used.
const localGlosses = {
  clutching:"紧握；抓住", mysterious:"神秘的", envelope:"信封", hesitated:"犹豫了", stepping:"迈步；踏入", dimly:"昏暗地", lit:"照亮的", corridor:"走廊",
  ticket:"票；入场券", slipped:"滑落", landed:"落下", beside:"在……旁边", shoe:"鞋子", picked:"捡起", noticed:"注意到", date:"日期", written:"写着的", silver:"银色的", ink:"墨水",
  invited:"邀请", secret:"秘密的", concert:"音乐会", theatre:"剧院", although:"虽然", nervous:"紧张的", curiosity:"好奇心", entrance:"入口", friendly:"友好的", checked:"检查了", smiled:"微笑了", doors:"门", opened:"打开了", music:"音乐", floated:"飘；漂浮", street:"街道", excited:"兴奋的", discover:"发现", evening:"傍晚；晚上",
  morning:"早上", routine:"日常；惯例", wakes:"醒来", sunlight:"阳光", reaches:"到达；照到", window:"窗户", makes:"制作；整理", bed:"床", curtains:"窗帘", fresh:"新鲜的", air:"空气", kitchen:"厨房", prepares:"准备", simple:"简单的", breakfast:"早餐", eggs:"鸡蛋", toast:"烤面包", eating:"吃饭", weather:"天气", plans:"计划", carefully:"仔细地", remembers:"记得", bottle:"瓶子", leaving:"离开", waters:"浇水", plant:"植物", station:"车站", instead:"代替；而不是", crowded:"拥挤的", calmly:"平静地", ready:"准备好的",
  puppy:"小狗", unusually:"异常地", quiet:"安静的", owner:"主人", cooked:"做饭；烹饪", dinner:"晚餐", curious:"好奇的", nose:"鼻子", discovered:"发现了", flour:"面粉", counter:"台面；柜台", moment:"片刻", later:"后来", powder:"粉末", covered:"覆盖", floor:"地板", watched:"看着", sofa:"沙发", innocent:"无辜的", expression:"表情", returned:"回来", wagged:"摇动", tail:"尾巴", surprised:"惊讶的", slowly:"慢慢地", away:"离开；远离", happened:"发生了", cleaning:"清理", mess:"杂乱；脏乱", gentle:"温和的", warning:"警告", planning:"计划", adventure:"冒险",
  saturday:"星期六", visited:"拜访；参观", grandmother:"祖母；奶奶", colourful:"五彩缤纷的", stalls:"摊位", filled:"充满", seller:"卖东西的人；售货员", offered:"提供；主动给", taste:"品尝；味道", ripe:"成熟的", mango:"芒果", vegetables:"蔬菜", evening:"晚上", meal:"一餐；饭", spotted:"发现；看见", beautiful:"漂亮的", notebook:"笔记本", tiny:"微小的", flowers:"花", counted:"数了数", coins:"硬币", realised:"意识到；发现", enough:"足够的", money:"钱", carried:"搬；携带", chatting:"聊天", favourite:"最喜欢的", weekend:"周末", place:"地方",
  neighbour:"邻居", elderly:"年长的", carrying:"拿着；搬运", heavy:"重的", bags:"袋子", walked:"走路", asked:"询问", needed:"需要", hand:"帮助；手", groceries:"食品杂货", together:"一起", safely:"安全地", stairs:"楼梯", thanked:"感谢", freshly:"新鲜地；刚刚", baked:"烘烤的", biscuit:"饼干", talked:"交谈", minutes:"分钟", promised:"承诺", whenever:"无论何时", kindness:"善意；友善", brighter:"更明亮的；更愉快的",
  library:"图书馆", mystery:"谜团；神秘事件", photograph:"照片", tucked:"塞入；藏入", inside:"里面", book:"书", someone:"某人", written:"写着的", message:"信息；留言", librarian:"图书管理员", surprised:"惊讶的", renovated:"翻新；整修", holding:"拿着", recognised:"认出", volunteer:"志愿者", display:"展示", entrance:"入口", borrowed:"借了", hoping:"希望", stories:"故事",
  clouds:"云", gathered:"聚集", searched:"寻找", backpack:"背包", umbrella:"雨伞", classmate:"同学", worried:"担心的", shared:"分享", slowly:"慢慢地", avoiding:"避开", deepest:"最深的", puddles:"水坑", pavement:"人行道", tiny:"很小的", gently:"轻轻地", cardboard:"纸板", shelter:"遮蔽处；庇护所", continued:"继续", arrived:"到达", rescue:"救助",
  student:"学生", quietly:"安静地", classroom:"教室", timetable:"课程表", upside:"上面；向上", introduced:"介绍", science:"科学", room:"房间", corridor:"走廊", explained:"解释", borrow:"借用", sports:"体育；运动", equipment:"设备；器材", invited:"邀请", lunch:"午餐", relax:"放松", friends:"朋友",
  market:"市场", neighbourhood:"街区；附近", father:"父亲", streets:"街道", busy:"繁忙的", square:"广场", stopped:"停下", fruit:"水果", stand:"摊位", chose:"选择了", three:"三个", bright:"鲜艳的；明亮的", oranges:"橙子", placed:"放置", paper:"纸；纸质的", bag:"袋子", home:"家", bought:"买了", warm:"温暖的", bread:"面包", roll:"小面包；面包卷", enjoyed:"享受；喜欢", atmosphere:"氛围；气氛", again:"再次", next:"下一个；下次",
  the:"这；那（定冠词）", a:"一个；一（不定冠词）", an:"一个；一（不定冠词）", and:"和；并且", or:"或者", but:"但是", she:"她", he:"他", her:"她；她的", his:"他的", they:"他们；她们；它们", them:"他们；她们；它们", it:"它", we:"我们", i:"我", me:"我；我（宾格）", my:"我的", with:"和；与；带有", to:"到；向；为了", in:"在……里面", on:"在……上；在……时", at:"在", of:"……的", for:"为了；给", from:"来自；从", by:"在……旁边；通过", before:"在……之前", after:"在……之后", while:"当……时", when:"当……时", as:"作为；像；当……时", if:"如果", that:"那个；引导从句", this:"这个", was:"是；处于（过去式）", were:"是；处于（过去式）", is:"是", are:"是", be:"是；成为", been:"已经是", had:"有；已经", has:"有", have:"有", do:"做", did:"做了", can:"能够", could:"能够；可以", would:"将会；会", will:"将会", not:"不；没有", no:"不；没有", very:"非常", more:"更多", some:"一些", all:"全部", each:"每个", every:"每个；每一", one:"一个", two:"两个", first:"第一；首先", then:"然后", just:"刚刚；只是", up:"向上", out:"出去；向外", into:"进入", over:"在……上方", under:"在……下面", again:"再次", here:"这里", there:"那里", who:"谁；……的人", what:"什么", where:"哪里", how:"怎样", why:"为什么", your:"你的；你们的", you:"你；你们",
  // Additional pre-written meanings used across all 14 stories.
  "about":"关于；大约",
  "above":"在……上方",
  "act":"行为；行动",
  "advice":"建议",
  "afternoon":"下午",
  "alone":"独自",
  "already":"已经",
  "annual":"每年的",
  "another":"另一个",
  "anyone":"任何人",
  "anything":"任何事情",
  "appeared":"出现了",
  "around":"周围；大约",
  "arranged":"安排了",
  "attached":"附上的；连接的",
  "attracted":"吸引了",
  "ava":"艾娃（人名）",
  "back":"后面；回来",
  "baker":"面包师",
  "bakery":"面包店",
  "beans":"豆子",
  "began":"开始了",
  "bench":"长椅",
  "bird":"鸟",
  "blue":"蓝色的",
  "boarded":"登上（车、船）",
  "books":"书籍",
  "booth":"摊位；小亭",
  "both":"两者都",
  "bowl":"碗",
  "box":"盒子",
  "boy":"男孩",
  "breeze":"微风",
  "bring":"带来",
  "brother":"兄弟",
  "brought":"带来了",
  "building":"建筑物",
  "bun":"小圆面包",
  "buns":"小圆面包（复数）",
  "bus":"公交车",
  "butterflies":"蝴蝶",
  "came":"来了",
  "careful":"小心的",
  "cat":"猫",
  "change":"改变",
  "check":"检查",
  "checks":"检查；核对",
  "cheerful":"愉快的",
  "children":"孩子们",
  "cleared":"清理了；变晴了",
  "closed":"关闭了",
  "coat":"外套",
  "community":"社区",
  "corner":"角落",
  "correct":"正确的",
  "cousins":"堂（表）兄弟姐妹",
  "created":"创造了",
  "cup":"杯子",
  "customer":"顾客",
  "customers":"顾客（复数）",
  "daniel":"丹尼尔（人名）",
  "dark":"黑暗的",
  "day":"一天",
  "decided":"决定了",
  "decorated":"装饰了",
  "detour":"绕道",
  "door":"门",
  "down":"向下",
  "dry":"干燥的",
  "early":"早些时候",
  "emma":"艾玛（人名）",
  "empty":"空的",
  "end":"末尾；结束",
  "everything":"一切",
  "face":"脸",
  "fall":"落下；秋天",
  "family":"家庭",
  "feel":"感觉",
  "felt":"感到",
  "festival":"节日；庆典",
  "few":"几个；少数",
  "finally":"最后",
  "find":"找到",
  "finding":"寻找；发现",
  "flying":"飞翔",
  "football":"足球",
  "formed":"形成了",
  "found":"找到了",
  "front":"前面",
  "full":"满的",
  "funny":"有趣的",
  "game":"游戏",
  "garden":"花园",
  "gave":"给了",
  "gifts":"礼物",
  "given":"给定的；被给予的",
  "got":"得到；变得",
  "grass":"草地",
  "green":"绿色的",
  "group":"小组；群体",
  "hall":"大厅",
  "handle":"处理；把手",
  "handmade":"手工制作的",
  "happy":"开心的",
  "help":"帮助",
  "helps":"帮助",
  "herself":"她自己",
  "high":"高的",
  "him":"他（宾格）",
  "hopped":"单脚跳；蹦跳",
  "hurried":"匆忙的",
  "its":"它的",
  "jacket":"夹克",
  "jamie":"杰米（人名）",
  "juice":"果汁",
  "key":"钥匙",
  "kite":"风筝",
  "lake":"湖",
  "large":"大的",
  "leave":"离开",
  "leaves":"叶子；离开（第三人称）",
  "lee":"李（人名）",
  "left":"离开了；左边",
  "lena":"莉娜（人名）",
  "let":"让",
  "line":"队伍；线",
  "lines":"队伍；线条",
  "little":"小的",
  "longer":"更长的",
  "looked":"看起来；看了",
  "lunchtime":"午餐时间",
  "made":"制作了",
  "make":"制作；使得",
  "maple":"枫树",
  "mia":"米娅（人名）",
  "milk":"牛奶",
  "milo":"米洛（宠物名）",
  "missing":"丢失的",
  "moved":"移动了",
  "mr":"先生",
  "names":"名字",
  "near":"靠近",
  "neat":"整洁的",
  "neighbours":"邻居们",
  "new":"新的",
  "night":"夜晚",
  "nina":"妮娜（人名）",
  "noah":"诺亚（人名）",
  "nothing":"没有什么",
  "novel":"小说",
  "off":"离开；关闭",
  "old":"旧的；年老的",
  "oliver":"奥利弗（人名）",
  "only":"仅仅",
  "onto":"到……上面",
  "opens":"打开",
  "ordered":"点了；命令了",
  "others":"其他人",
  "outside":"外面",
  "packed":"收拾；装满",
  "packs":"收拾（第三人称）",
  "painted":"绘画；粉刷了",
  "panicking":"惊慌",
  "passenger":"乘客",
  "pastries":"糕点",
  "performances":"表演",
  "pets":"宠物",
  "phone":"电话",
  "picnic":"野餐",
  "picture":"图片；照片",
  "planned":"计划了",
  "platform":"站台",
  "play":"玩；播放",
  "pocket":"口袋",
  "practised":"练习了",
  "prepared":"准备好了",
  "preparing":"正在准备",
  "prize":"奖品",
  "prizes":"奖品（复数）",
  "proud":"自豪的",
  "pushed":"推；推动",
  "queue":"队伍",
  "rain":"雨",
  "ran":"跑了",
  "reached":"到达了",
  "read":"阅读",
  "recommended":"推荐了",
  "red":"红色的",
  "remembered":"记得",
  "ribbon":"丝带",
  "rows":"排；行",
  "same":"相同的",
  "sandwiches":"三明治",
  "saw":"看见了",
  "school":"学校",
  "schoolbag":"书包",
  "seat":"座位",
  "seeds":"种子",
  "shopkeeper":"店主",
  "should":"应该",
  "show":"展示；带领",
  "showed":"展示了",
  "signs":"标志；迹象",
  "sit":"坐",
  "slept":"睡着了",
  "small":"小的",
  "smell":"闻起来；气味",
  "soft":"柔软的",
  "soil":"土壤",
  "soon":"很快",
  "sophie":"索菲（人名）",
  "special":"特别的",
  "spot":"地点；发现",
  "starting":"开始",
  "stepped":"迈步",
  "still":"仍然",
  "stood":"站立",
  "stop":"停止；车站",
  "stopping":"停止",
  "story":"故事",
  "strawberries":"草莓",
  "students":"学生们",
  "success":"成功",
  "sunday":"星期日",
  "sunny":"晴朗的",
  "sweet":"甜的",
  "tables":"桌子",
  "take":"拿；带",
  "taking":"拿着；乘坐",
  "taught":"教了",
  "their":"他们的",
  "tired":"疲倦的",
  "tomato":"西红柿",
  "took":"拿了；带走",
  "towards":"朝着",
  "train":"火车",
  "tree":"树",
  "turn":"转弯；轮到",
  "turns":"转弯；轮到",
  "unexpected":"意外的",
  "unfamiliar":"不熟悉的",
  "visitors":"访客",
  "waiting":"等待",
  "walks":"走路",
  "water":"水；浇水",
  "way":"方式；道路",
  "weeds":"杂草",
  "weeks":"周",
  "went":"去了",
  "wet":"湿的",
  "white":"白色的",
  "whole":"整个的",
  "woman":"女人",
  "wrong":"错误的",
  "younger":"更年轻的",

};
const storyGlossText = $("storyGlossText");
let activeStoryGloss = null;
function resetStoryGloss(){
  if(activeStoryGloss) activeStoryGloss.classList.remove("active");
  activeStoryGloss = null;
  storyGlossText.textContent = "点击英文单词，查看中文释义。";
}
function renderClickableSentence(sentence){
  const clickableTarget = $("shadowEnglish");
  clickableTarget.textContent = "";
  const parts = sentence.match(/[A-Za-z]+(?:'[A-Za-z]+)?|[^A-Za-z]+/g) || [];
  parts.forEach(part => {
    if (/^[A-Za-z]/.test(part)) {
      const span = document.createElement("span");
      span.className = "gloss-word";
      span.dataset.word = part.toLowerCase().replace(/'s$/, "");
      span.textContent = part;
      clickableTarget.appendChild(span);
    } else clickableTarget.appendChild(document.createTextNode(part));
  });
}
$("shadowEnglish").addEventListener("click", event => {
  const clicked = event.target.closest(".gloss-word");
  if (!clicked) { resetStoryGloss(); return; }
  if (activeStoryGloss === clicked) { resetStoryGloss(); return; }
  if (activeStoryGloss) activeStoryGloss.classList.remove("active");
  activeStoryGloss = clicked;
  clicked.classList.add("active");
  const word = clicked.dataset.word;
  const meaning = localGlosses[word] || "释义暂未添加";
  storyGlossText.textContent = `${clicked.textContent}：${meaning}`;
});
// Clicking blank space in the integrated practice area closes the current gloss.
$("practiceScreen").addEventListener("click", event => {
  if (!event.target.closest(".gloss-word") && !event.target.closest(".shadow-gloss-result")) resetStoryGloss();
});


// Pre-written Chinese sentence pairs for the shadowing screen.
const shadowTranslations = {
  "blue-ticket": [
    "她紧握着那个神秘的蓝色信封，犹豫着走进昏暗的走廊。",
    "一张小票滑了出来，落在她的鞋子旁边。",
    "她捡起票，注意到上面用银色墨水写着一个日期。",
    "这张票邀请她去旧剧院参加一场秘密音乐会。",
    "虽然她感到紧张，但好奇心还是推动她走向入口。",
    "一位穿红色外套的友善女士检查了票，然后笑了。",
    "门打开了，温暖的音乐飘进街道。",
    "她走了进去，期待着这个夜晚会带来什么。"
  ],
  "morning-routine": [
    "每天早上，丹尼尔在阳光照进窗户时醒来。",
    "他整理好床铺，拉开窗帘让新鲜空气进来。",
    "在厨房里，他用鸡蛋和吐司准备简单的早餐。",
    "吃饭时，他查看天气并安排一天的计划。",
    "他仔细地收拾书包，并记得带上水瓶。",
    "离开前，丹尼尔给门边的小植物浇水。",
    "他选择步行去车站，而不是乘坐拥挤的公交车。",
    "平静地开始一天，让他觉得自己已经准备好面对任何事情。"
  ],
  "naughty-pets": [
    "主人做晚饭时，小狗米洛异常安静。",
    "它好奇的小鼻子发现了柜台上的一袋面粉。",
    "过了一会儿，白色粉末铺满了厨房地板。",
    "猫坐在沙发上看着这一切，表情十分无辜。",
    "主人回来时，米洛摇着尾巴，一脸惊讶。",
    "猫慢慢走开，好像什么事都没有发生。",
    "清理完一团糟后，主人温和地提醒了两只宠物。",
    "那天晚上，米洛早早睡了，但猫已经在计划下一场冒险。"
  ],
  "weekend-market": [
    "星期六早上，艾玛和祖母一起去了市场。",
    "五彩缤纷的摊位摆满了新鲜水果和手工礼物。",
    "一位友善的摊主请她们品尝一小块成熟的芒果。",
    "祖母挑了一些蔬菜，准备晚餐时使用。",
    "艾玛发现了一本封面有小花的漂亮笔记本。",
    "她数了数硬币，发现自己的钱刚好够。",
    "她们一边聊天，一边提着袋子回家。",
    "艾玛觉得市场是她最喜欢的周末去处。"
  ],
  "helpful-neighbour": [
    "李先生注意到年长的邻居正提着两个沉重的袋子。",
    "他走过去，问她是否需要帮忙。",
    "她笑着解释说，袋子里装满了食品杂货。",
    "他们一起把所有东西安全地搬上楼梯。",
    "她向他道谢，并送给他一块刚烤好的饼干。",
    "他们在前门旁聊了几分钟。",
    "离开前，李先生答应有需要时会尽力帮忙。",
    "一个小小的善举让整个下午都变得更愉快。"
  ],
  "library-mystery": [
    "索菲在一本图书馆的书里发现了一张旧照片。",
    "照片背面有人写了一个日期和一条神秘的信息。",
    "她把照片给图书管理员看，对方显得很惊讶。",
    "照片展示了图书馆翻新之前的样子。",
    "照片里有个小男孩正拿着同一本书。",
    "图书管理员认出他是图书馆的第一位志愿者。",
    "他们把照片放在入口附近的特别展柜里。",
    "索菲又借了一本书，希望发现更多故事。"
  ],
  "rainy-day": [
    "诺亚刚离开学校，乌云就聚集起来。",
    "他翻遍背包，却找不到雨伞。",
    "一位同学注意到他担心的表情，便和他共用一把伞。",
    "他们慢慢地走着，避开人行道上最深的水坑。",
    "在公交车站附近，他们看见一只躲在长椅下的小鸟。",
    "诺亚轻轻挪动一个纸箱，为小鸟做了一个干燥的避雨处。",
    "雨还在下，小鸟跳进了纸箱里。",
    "诺亚到家时全身湿了，但因为帮助了小鸟而很开心。"
  ],
  "new-classmate": [
    "一名新同学安静地站在教室门旁。",
    "米娅注意到他把课程表拿反了。",
    "她向他作了自我介绍，并主动带他参观学校。",
    "首先，他们找到了走廊尽头的科学教室。",
    "接着，米娅解释了学生可以在哪里借体育器材。",
    "午餐时，她邀请他和自己的朋友一起坐。",
    "他渐渐放松下来，并分享了一个关于以前学校的有趣故事。",
    "一天结束时，这名新同学不再感到孤单。"
  ],
  "train-adventure": [
    "奥利弗赶在车门关闭前冲上了火车。",
    "找到座位后，他发现车站名称看起来很陌生。",
    "他查看手机，意识到自己上错了火车。",
    "他没有慌张，而是向另一位乘客询问建议。",
    "那位乘客告诉他应该在哪里换乘。",
    "奥利弗在下一站下车，仔细阅读指示牌。",
    "他终于坐上了正确的火车，并找到一个靠窗的座位。",
    "这次意外绕路让他学会了先检查站台。"
  ],
  "garden-project": [
    "一群邻居决定把一个空角落改造成花园。",
    "他们一起清除杂草并整理土壤。",
    "一个家庭带来了番茄种子，另一个家庭带来了花。",
    "孩子们为每种植物制作了小标牌。",
    "每天下午，都会有人来给新花园浇水。",
    "几周后，第一批绿叶长了出来。",
    "很快，五颜六色的花吸引了蝴蝶来到这里。",
    "邻居们为这个共同创造的地方感到自豪。"
  ],
  "lost-key": [
    "莉娜走到家门口，发现钥匙不见了。",
    "她检查了外套的每个口袋和书包。",
    "然后她想起回家路上曾在面包店停留。",
    "她赶回面包店，询问店员是否有人捡到钥匙。",
    "一位顾客把一把小钥匙放在柜台旁边。",
    "莉娜认出了钥匙柄上系着的蓝色丝带。",
    "她感谢店员，并答应以后会更加小心。",
    "回到家后，她把钥匙放进门边的专用小碗里。"
  ],
  "picnic-plan": [
    "星期天，艾娃计划和表兄妹在湖边野餐。",
    "他们带上三明治、新鲜草莓和一瓶果汁。",
    "她的哥哥带来了足球和一只五颜六色的风筝。",
    "他们到达时，草地上还留着早晨的雨水。",
    "他们在一棵大树下找到了阳光充足的地方。",
    "午饭后，表兄妹轮流放风筝。",
    "微风把风筝吹到了水面上方的高处。",
    "他们回家时虽然很累，却很开心，并已经开始计划下一次野餐。"
  ],
  "bakery-morning": [
    "枫树街的街角新开了一家面包店。",
    "新鲜面包的香味飘到了外面的人行道上。",
    "杰米走进去，看着一排排糕点。",
    "面包师推荐了一种里面有甜红豆馅的松软面包。",
    "杰米点了两个面包和一杯热牛奶。",
    "等待时，杰米注意到一个装着社区书籍的箱子。",
    "店主解释说，顾客可以拿走一本书，也可以留下一本。",
    "杰米带着早餐和一本周末要读的悬疑小说离开了。"
  ],
  "school-festival": [
    "学校礼堂里很热闹，学生们正在为一年一度的节日做准备。",
    "一些学生布置桌子，另一些学生练习表演。",
    "妮娜和朋友们在入口附近经营一个小游戏摊位。",
    "他们制作了五颜六色的标牌，并把奖品整齐地摆好。",
    "一开始，只有几位访客停下来玩。",
    "后来，一群年纪较小的学生来了，并排起了队。",
    "到了午餐时间，所有奖品都送出去了。",
    "朋友们虽然很累，但为摊位的成功感到自豪。"
  ]
};

// Shadowing playback: MediaRecorder captures audio/webm; no speech-to-text or text comparison.
let sourceUtterance = null;
function updateShadowSentence(){
  if(shadowAudioUrl){URL.revokeObjectURL(shadowAudioUrl);shadowAudioUrl=null;}
  const sentence=currentStory.sentences[step][0];
  const translated=shadowTranslations[currentStory.id]?.[step] || "请先听英文句子，再跟读练习。";
  $("shadowChinese").textContent=translated;
  renderClickableSentence(sentence);
  resetStoryGloss();
  $("shadowStatus").textContent="Play the source sentence, record your voice, then compare them.";
  $("stopShadowRecordButton").disabled=true;
  $("startShadowRecordButton").disabled=false;
}
function playSource(onEnd){
  if(!("speechSynthesis" in window)){ $("shadowStatus").textContent="Audio playback is not supported in this browser."; return; }
  window.speechSynthesis.cancel();
  sourceUtterance=new SpeechSynthesisUtterance(currentStory.sentences[step][0]);
  sourceUtterance.lang="en-US"; sourceUtterance.rate=0.85;
  if(onEnd) sourceUtterance.onend=onEnd;
  window.speechSynthesis.speak(sourceUtterance);
}
$("playSourceButton").addEventListener("click",()=>playSource());
async function startShadowRecording(){
  if(!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){
    $("shadowStatus").textContent="Recording is not supported by this browser. Please use Chrome or Edge on localhost or HTTPS.";return;
  }
  try{
    shadowStream=await navigator.mediaDevices.getUserMedia({audio:true});
    shadowChunks=[];
    if(shadowAudioUrl){URL.revokeObjectURL(shadowAudioUrl);shadowAudioUrl=null;}
    const mime=MediaRecorder.isTypeSupported("audio/webm")?"audio/webm": "";
    shadowRecorder=mime?new MediaRecorder(shadowStream,{mimeType:mime}):new MediaRecorder(shadowStream);
    shadowRecorder.ondataavailable=e=>{if(e.data.size)shadowChunks.push(e.data);};
    shadowRecorder.onstop=()=>{
      const blob=new Blob(shadowChunks,{type:shadowRecorder.mimeType||"audio/webm"});
      shadowAudioUrl=URL.createObjectURL(blob);
      if(shadowStream){shadowStream.getTracks().forEach(t=>t.stop());shadowStream=null;}
      shadowRecording=false;
      $("shadowStatus").textContent="Recording saved. Press Play my recording to hear your voice.";
      $("startShadowRecordButton").disabled=false;$("stopShadowRecordButton").disabled=true;
    };
    shadowRecorder.start();shadowRecording=true;
    $("shadowStatus").textContent="Recording... say the English sentence, then press Stop.";
    $("startShadowRecordButton").disabled=true;$("stopShadowRecordButton").disabled=false;
  }catch(error){
    const reason=error?.name==="NotAllowedError"?"Microphone permission was denied. Allow microphone access in your browser settings, then try again.":"The microphone could not be opened. Check that it is connected and that this page is running on localhost or HTTPS.";
    $("shadowStatus").textContent=reason;
    if(shadowStream){shadowStream.getTracks().forEach(t=>t.stop());shadowStream=null;}
  }
}
function stopShadowRecording(){
  if(shadowRecorder && shadowRecorder.state!=="inactive")shadowRecorder.stop();
}
$("startShadowRecordButton").addEventListener("click",startShadowRecording);
$("stopShadowRecordButton").addEventListener("click",stopShadowRecording);
$("playRecordingButton").addEventListener("click",()=>{
  if(!shadowAudioUrl){$("shadowStatus").textContent="Record your voice first, then press Play my recording.";return;}
  const ownAudio=new Audio(shadowAudioUrl);
  ownAudio.play().then(()=>{$("shadowStatus").textContent="Playing your recording...";}).catch(()=>{$("shadowStatus").textContent="Could not play your recording. Please record again.";});
  ownAudio.onended=()=>{$("shadowStatus").textContent="Your recording has finished playing.";};
});


// 2D Bean Parkour: independent sentences unlock progressively harder levels.
const parkourLevels=[
 {name:"Sunny Start",difficulty:"Easy",sentences:["The bright yellow kite floats above the quiet garden.","A little bird sits on the wooden fence.","I can see the sunshine through the window."],platforms:[[0,350,900,40],[170,292,125,14],[360,245,115,14],[545,195,120,14],[735,145,110,14]],finish:820},
 {name:"Bouncy Bridge",difficulty:"Easy · Medium",sentences:["Three cheerful children are crossing the narrow bridge.","Please place the green bottle beside the blue backpack.","The little rabbit quickly jumps over the garden gate."],platforms:[[0,350,125,40],[190,310,95,14],[335,265,85,14],[475,220,80,14],[610,175,85,14],[760,130,140,14]],finish:835},
 {name:"Cloud Steps",difficulty:"Medium",sentences:["Carefully carry the delicious chocolate cake upstairs.","The adventurous explorer discovered a hidden waterfall.","My favourite photographs are inside the purple suitcase."],platforms:[[0,350,90,40],[145,300,75,14],[270,250,70,14],[390,200,70,14],[510,250,70,14],[635,190,70,14],[760,135,140,14]],finish:835},
 {name:"Moving Heights",difficulty:"Hard",sentences:["Although the weather changed, our journey continued.","The musician practised patiently before the performance.","Unexpectedly, the enormous balloon drifted across the playground."],platforms:[[0,350,75,40],[125,300,65,14],[245,245,65,14],[365,190,65,14],[490,245,65,14],[610,185,65,14],[735,125,165,14]],finish:835},
 {name:"Bean Champion",difficulty:"Expert",sentences:["The extraordinary discovery transformed the entire community.","After the challenging competition, everyone celebrated together.","Bright constellations shimmer above the peaceful countryside."],platforms:[[0,350,65,40],[105,290,55,14],[215,235,55,14],[325,180,55,14],[435,235,55,14],[545,170,55,14],[655,220,55,14],[765,125,135,14]],finish:835}
];
const storySkins=[
 ["blue-ticket","Ticket Bean","🎟️","#69a9e8"],["morning-routine","Sunshine Bean","☀️","#ffd84d"],["naughty-pets","Puppy Bean","🐾","#c98b52"],["weekend-market","Market Bean","🧺","#e7a84c"],["helpful-neighbour","Garden Bean","🏡","#70b77a"],["library-mystery","Bookworm Bean","📚","#9b83c9"],["rainy-day","Raincoat Bean","🌧️","#78b8d8"],["new-classmate","School Bean","🎒","#e7a2bc"],["train-adventure","Explorer Bean","🚆","#8c9aa8"],["garden-project","Garden Sprout Bean","🌱","#78ad68"],["lost-key","Key Finder Bean","🗝️","#d7b64c"],["picnic-plan","Picnic Bean","🧺","#8ebf78"],["bakery-morning","Baker Bean","🥐","#d99a67"],["school-festival","Festival Bean","🎉","#d88bb3"]
];
let unlockedLevels=1,activeLevel=0,levelUnlocked=false,bean={x:35,y:300,vx:0,vy:0,w:29,h:37,onGround:false},keys={},gameRunning=false,animationId=null,selectedSkin=0;
const canvas=$("parkourCanvas"),ctx=canvas.getContext("2d");
function isStoryDone(id){try{return localStorage.getItem("completed_"+id)==="true";}catch(e){return false;}}
function isLevelDone(i){try{return localStorage.getItem("parkour_level_"+i)==="true";}catch(e){return false;}}
function unlockStorySkin(id){renderSkins();}
function renderSkins(){const box=$("skinList");box.innerHTML="";const base=["Classic Yellow","🫘","#ffd84d"];const all=[{id:"classic",name:base[0],icon:base[1],color:base[2],unlocked:true},...storySkins.map(s=>({id:s[0],name:s[1],icon:s[2],color:s[3],unlocked:isStoryDone(s[0])}))];all.forEach((skin,i)=>{const b=document.createElement("button");b.className="skin-choice"+(skin.unlocked?"":" locked");b.innerHTML=`<span class="skin-dot" style="background:${skin.color}"></span><span>${skin.icon} ${skin.name}</span>${selectedSkin===i?" ✓":""}`;b.disabled=!skin.unlocked;b.addEventListener("click",()=>{selectedSkin=i;renderSkins();drawParkour();});box.appendChild(b);});}
function renderLevels(){const box=$("parkourLevelList");box.innerHTML="";parkourLevels.forEach((l,i)=>{const b=document.createElement("button");b.className="level-choice"+(i===activeLevel?" active":"");b.disabled=i>=unlockedLevels;b.innerHTML=`<span>${i<unlockedLevels?"🔓":"🔒"}</span><span>Level ${i+1}<br><small>${l.name}</small></span>${isLevelDone(i)?" ✓":""}`;b.addEventListener("click",()=>selectParkourLevel(i));box.appendChild(b);});}
function selectParkourLevel(i){activeLevel=i;levelUnlocked=false;gameRunning=false;const l=parkourLevels[i];$("parkourLevelLabel").textContent=`LEVEL ${i+1}`;$("parkourLevelName").textContent=l.name;$("parkourDifficulty").textContent=l.difficulty;setNewParkourSentence();resetBean();$("parkourOverlay").classList.remove("hidden");$("parkourOverlay").textContent="Unlock the level by saying the sentence above.";$("parkourTip").textContent="Reach the golden flag to complete the level.";renderLevels();drawParkour();}
function setNewParkourSentence(){const a=parkourLevels[activeLevel].sentences;$("parkourSentence").textContent=a[Math.floor(Math.random()*a.length)];}
function normalizeSpeech(t){return t.toLowerCase().replace(/[^a-z\s]/g,"").replace(/\s+/g," ").trim();}
function similarity(a,b){const aa=a.split(" "),bb=b.split(" ");let hit=0;aa.forEach(w=>{if(bb.includes(w))hit++;});return hit/Math.max(aa.length,bb.length,1);}
$("speakUnlockButton").addEventListener("click",()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){$("parkourSpeechStatus").textContent="Speech recognition is not supported here. Please try Chrome or Edge.";return;}const rec=new SR();rec.lang="en-US";rec.continuous=false;rec.interimResults=false;$("speakUnlockButton").disabled=true;$("parkourSpeechStatus").textContent="Listening... say the full sentence.";rec.onresult=e=>{const heard=e.results[0][0].transcript;const target=normalizeSpeech($("parkourSentence").textContent);const score=similarity(target,normalizeSpeech(heard));if(score>=0.78){levelUnlocked=true;gameRunning=true;resetBean();$("parkourOverlay").classList.add("hidden");$("parkourSpeechStatus").textContent=`Great! I heard: “${heard}”. Level unlocked — reach the flag!`;$("parkourTip").textContent="Jump across the platforms and touch the golden flag.";}else{$("parkourSpeechStatus").textContent=`I heard: “${heard}”. Try again and say the whole sentence slowly.`;}};rec.onerror=e=>{$("parkourSpeechStatus").textContent=e.error==="not-allowed"?"Microphone permission was denied. Allow microphone access and try again.":"I could not hear that clearly. Please try again.";};rec.onend=()=>{$("speakUnlockButton").disabled=false;};rec.start();});
$("newParkourSentenceButton").addEventListener("click",()=>{setNewParkourSentence();$("parkourSpeechStatus").textContent="Here is a different sentence. Say it to unlock the level.";});
function resetBean(){bean={x:28,y:300,vx:0,vy:0,w:29,h:37,onGround:false};}
$("restartParkourButton").addEventListener("click",()=>{if(levelUnlocked){resetBean();gameRunning=true;$("parkourTip").textContent="Try again — reach the golden flag!";}});
window.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp"," "].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true;});window.addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false;});
function drawParkour(){const l=parkourLevels[activeLevel];ctx.clearRect(0,0,900,390);const sky=ctx.createLinearGradient(0,0,0,390);sky.addColorStop(0,"#bfe8ff");sky.addColorStop(1,"#fff4cf");ctx.fillStyle=sky;ctx.fillRect(0,0,900,390);ctx.fillStyle="#ffffffaa";[[130,65],[430,85],[710,55]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,22,0,Math.PI*2);ctx.arc(x+24,y+4,27,0,Math.PI*2);ctx.arc(x+50,y,18,0,Math.PI*2);ctx.fill();});l.platforms.forEach((p,i)=>{ctx.fillStyle=i===0?"#6cbd78":"#81c98b";ctx.fillRect(p[0],p[1],p[2],p[3]);ctx.fillStyle="#4c9d61";ctx.fillRect(p[0],p[1],p[2],5);});ctx.fillStyle="#f2bd35";ctx.fillRect(l.finish,83,9,62);ctx.fillStyle="#ffcf45";ctx.beginPath();ctx.moveTo(l.finish+9,84);ctx.lineTo(l.finish+55,99);ctx.lineTo(l.finish+9,115);ctx.fill();const skin=selectedSkin===0?{color:"#ffd84d"}:{color:storySkins[selectedSkin-1]?.[3]||"#ffd84d"};ctx.fillStyle=skin.color;ctx.beginPath();ctx.ellipse(bean.x+bean.w/2,bean.y+bean.h/2,bean.w/2,bean.h/2,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#453d32";ctx.beginPath();ctx.arc(bean.x+10,bean.y+14,2.6,0,Math.PI*2);ctx.arc(bean.x+20,bean.y+14,2.6,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#453d32";ctx.lineWidth=2;ctx.beginPath();ctx.arc(bean.x+15,bean.y+20,4,0.15,Math.PI-0.15);ctx.stroke();}
function finishParkourLevel(){gameRunning=false;try{localStorage.setItem("parkour_level_"+activeLevel,"true");}catch(e){}if(activeLevel+1<parkourLevels.length)unlockedLevels=Math.max(unlockedLevels,activeLevel+2);$("parkourOverlay").classList.remove("hidden");$("parkourOverlay").textContent=activeLevel===parkourLevels.length-1?"Champion! You finished every parkour level!":"Level complete! The next, harder level is now unlocked.";$("parkourTip").textContent="Choose the next level when you are ready.";renderLevels();}
function gameLoop(){if(gameRunning){const speed=3.4+activeLevel*.35;if(keys.arrowleft||keys.a)bean.vx=-speed;else if(keys.arrowright||keys.d)bean.vx=speed;else bean.vx*=.75;if((keys[" "]||keys.arrowup||keys.w)&&bean.onGround){bean.vy=-10.8-activeLevel*.25;bean.onGround=false;}bean.x+=bean.vx;bean.vy+=.48;bean.y+=bean.vy;bean.x=Math.max(0,Math.min(870,bean.x));bean.onGround=false;parkourLevels[activeLevel].platforms.forEach(p=>{if(bean.vy>=0&&bean.x+bean.w>p[0]&&bean.x<p[0]+p[2]&&bean.y+bean.h>=p[1]&&bean.y+bean.h<=p[1]+p[3]+Math.max(bean.vy,2)){bean.y=p[1]-bean.h;bean.vy=0;bean.onGround=true;}});if(bean.y>410){resetBean();$("parkourTip").textContent="Oops! Try the jump again.";}if(bean.x+bean.w>=parkourLevels[activeLevel].finish&&bean.y<150)finishParkourLevel();}drawParkour();animationId=requestAnimationFrame(gameLoop);}
$("parkourButton").addEventListener("click",()=>{showScreen("parkour");renderLevels();renderSkins();selectParkourLevel(Math.min(unlockedLevels-1,activeLevel));});
$("libraryButton").addEventListener("click",()=>showScreen("library"));
parkourLevels.forEach((_,i)=>{if(isLevelDone(i))unlockedLevels=Math.max(unlockedLevels,i+2);});renderLevels();renderSkins();gameLoop();

renderLibrary();showScreen("library");
