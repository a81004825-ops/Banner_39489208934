/* Luv 티스토리 스킨 스크립트 — 상단 카테고리 바, 로고, 대문 위젯, 하단 자막 띠 + 지프 */
(function(){
var B='https://a81004825-ops.github.io/Banner_39489208934/';
var CATS=[['HOME','/','cat1.png'],['ARCHIVE','/category/%EB%B0%B1%EC%97%85','cat3.png'],['OOC','/category/OOC','cat2.png'],['GALLARY','/category/%EA%B0%A4%EB%9F%AC%EB%A6%AC','cat4.png'],['GIFT','/category/GIFT','cat5.png']];
var LYR=['I keep my life behind the driver\'s seat','Half a pack, some clothes, a little gasoline','Different town, different bed, different name','Morning comes, I disappear the same','I know the roads that nobody takes','Where the desert burns and the cold wind breaks','Never needed anybody by my side','I got good at leaving before goodbye','Then you climbed into my passenger seat','Said, "Anywhere is fine with me"','I laughed like it meant nothing at all','But I drove a little slower after that','No return date','No ticket home','Just your feet on my dashboard','And nowhere we have to go','Quédate','Just one more night','I\'ve spent my whole life chasing roads','Now I don\'t wanna leave your side','No return date','No final sign','If you ask me where we\'re going','Baby, anywhere is fine','Valparaíso colors on your skin','Cheap red wine and salt caught in the wind','You fall asleep while I drive south','Your name tastes strange and good in my mouth','I\'ve had enough hands to forget their touch','Enough empty rooms to stop asking much','Loneliness was easy when it had no face','Then you made yourself at home in every place','You say the next town is where we part','I say, "Sure," like I don\'t feel my heart','Then I find another road, another view','Another stupid reason to keep you','No return date','No ticket home','Just your feet on my dashboard','And nowhere we have to go','Quédate','Just one more night','I\'ve spent my whole life chasing roads','Now I don\'t wanna leave your side','No return date','No final sign','If you ask me where we\'re going','Baby, anywhere is fine','Maybe I\'m bad at staying','Maybe you\'re bad at goodbye','Maybe we keep pretending','There\'s always one more night','From Atacama to the southern rain','I used to love the road because nothing stayed','Now every mile feels different with you','Funny what a drifter learns to lose','No return date','Throw the map away','If the road keeps running','Then I\'ll keep finding reasons to stay','Quédate','Don\'t make me ask twice','You can choose the ocean','You can choose the mountains','You can choose my whole damn life','No return date','No need to decide','I don\'t care where this road ends','As long as you\'re still by my side','So tell me where you wanna go','Anywhere','Anywhere with you','No return date','No goodbye'];
function build(){
  if(document.getElementById('luv-top'))return;
  var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Anton&family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(f);
  var path=decodeURIComponent(location.pathname), h='<div id="luv-top"><nav id="luv-cat"><span class="lc-t">Category</span>';
  CATS.forEach(function(c){var on=(c[1]=='/'?path=='/':decodeURIComponent(c[1])==path)?' on':'';h+='<a class="lc-i'+on+'" href="'+c[1]+'" title="'+c[0]+'"><img src="'+B+c[2]+'" alt="'+c[0]+'"></a>';});
  h+='<span class="lc-t">- $19,800</span></nav><div id="luv-logo"><a href="/"><img src="'+B+'LOGO.png" alt="LOGO"></a></div></div>';
  var w=document.getElementById('wrap'),d=document.createElement('div');d.innerHTML=h;
  document.body.insertBefore(d.firstChild,document.body.firstChild);
  var home=document.createElement('section');home.id='luv-home';
  home.innerHTML='<div class="lh-cols"><div class="lh-main"><iframe src="'+B+'home.html" title="프로필" loading="lazy"></iframe></div><aside class="lh-side" id="luv-side"></aside></div>';
  var top=document.getElementById('luv-top');top.parentNode.insertBefore(home,top.nextSibling);
  var tk=document.createElement('div');tk.id='luv-tk';
  var s='';for(var k=0;k<2;k++)LYR.forEach(function(x){s+='<i>'+x+'</i>';});
  tk.innerHTML='<div class="b"><div class="t">'+s+'</div></div><div id="luv-nrd"></div><div id="luv-jeep"></div>';
  document.body.appendChild(tk);
}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();