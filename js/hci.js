(function(){
  var $=function(i){return document.getElementById(i)};
  document.querySelector(".skip").addEventListener("click",function(e){e.preventDefault();$("main").focus();$("main").scrollIntoView()});
  $("lit").addEventListener("click",function(){
    var on=$("lamp").classList.toggle("lit");this.setAttribute("aria-pressed",on);this.textContent=on?"กลับไปใช้ไฟฉาย":"เปิดไฟทั้งภาพ"});
  window.addEventListener("hashchange",function(){
    var h=document.querySelector(".view.on h2, .view.on h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}});
  var names=[["home","หน้าแรก"],["about","ความเป็นมา"],["work","ระบบเกม"],["blog","จักรวาล"],["info","เกี่ยวกับเกม"]];
  names.forEach(function(n,i){
    if(!i)return;var nav=document.createElement("nav");nav.className="pager";nav.setAttribute("aria-label","หน้าก่อนและถัดไป");
    [[names[i-1],"ก่อนหน้า: "],[names[i+1],"ถัดไป: "]].forEach(function(p){
      if(!p[0])return;var a=document.createElement("a");a.className="go alt";a.href="#"+p[0][0];a.textContent=p[1]+p[0][1];nav.appendChild(a)});
    $(n[0]).querySelector(".page").appendChild(nav)});
  function count(){$("count").textContent="แสดง "+document.querySelectorAll("#blog .entry:not([hidden])").length+" รายการ"}
  $("chips").addEventListener("click",count);count();
  window.addEventListener("scroll",function(){$("up").hidden=window.scrollY<600},{passive:true});
  $("up").addEventListener("click",function(){window.scrollTo(0,0);$("main").focus({preventScroll:true})});
  $("lb").addEventListener("keydown",function(e){if(e.key==="Tab"){e.preventDefault();this.querySelector("button").focus()}});
})();
