"use strict";
var mode="enc";
var $=function(id){return document.getElementById(id);};
function shiftText(text,shift){
  return text.replace(/[a-z]/gi,function(ch){
    var base=ch<="Z"?65:97;
    return String.fromCharCode((ch.charCodeAt(0)-base+shift)%26+base);
  });
}
var COMMON={E:12.7,T:9.1,A:8.2,O:7.5,I:7.0,N:6.7,S:6.3,H:6.1,R:6.0,D:4.3,L:4.0,U:2.8};
var WORDS=[" the "," and "," is "," to "," of "," in "," you "," that "," it "," was "," for "," on "," are "," with "," at "," me "];
function score(text){
  var up=" "+text.toUpperCase()+" ", s=0, letters=0;
  for(var i=0;i<up.length;i++){var c=up[i];if(c>="A"&&c<="Z"){letters++;if(COMMON[c])s+=COMMON[c];}}
  if(letters)s=s/letters*10;
  var low=" "+text.toLowerCase()+" ";
  WORDS.forEach(function(w){if(low.indexOf(w)>-1)s+=8;});
  return Math.round(s*10)/10;
}
function render(){
  var shift=+$("shift").value;
  $("shiftNum").textContent=shift;
  var plain="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  $("alpha").innerHTML="Plain:&nbsp; "+plain+"<br>Cipher: "+shiftText(plain,shift);
  var input=$("input").value;
  $("output").value=shiftText(input,mode==="enc"?shift:(26-shift)%26);
  // Brute force always decodes the current input by every shift
  var rows=[],best=-1,bestShift=0;
  for(var s=1;s<=25;s++){
    var decoded=shiftText(input,(26-s)%26), sc=input.trim()?score(decoded):0;
    rows.push({s:s,text:decoded,sc:sc});
    if(sc>best){best=sc;bestShift=s;}
  }
  var tb=$("brute");tb.innerHTML="";
  rows.forEach(function(r){
    var tr=document.createElement("tr");
    if(r.s===bestShift&&input.trim())tr.className="best";
    var td1=document.createElement("td");td1.textContent=r.s;
    var td2=document.createElement("td");td2.className="out";td2.textContent=r.text||"—";
    var td3=document.createElement("td");td3.textContent=input.trim()?r.sc:"—";
    tr.appendChild(td1);tr.appendChild(td2);tr.appendChild(td3);tb.appendChild(tr);
  });
  // Frequency hint
  var counts={},total=0,top="",topN=0;
  input.toUpperCase().split("").forEach(function(c){
    if(c>="A"&&c<="Z"){counts[c]=(counts[c]||0)+1;total++;if(counts[c]>topN){topN=counts[c];top=c;}}
  });
  if(total>=10){
    var guess=(top.charCodeAt(0)-"E".charCodeAt(0)+26)%26;
    $("freqHint").textContent="Most common letter in your text: "+top+" ("+topN+" of "+total+" letters). In English the most common letter is E, which suggests a shift of "+guess+". Best-scoring brute-force shift: "+bestShift+".";
  }else{
    $("freqHint").textContent="Type at least 10 letters for a frequency hint. Short texts are hard to crack by frequency alone.";
  }
}
function setMode(m){
  mode=m;
  $("mEnc").className=m==="enc"?"on":"";$("mDec").className=m==="dec"?"on":"";
  $("inLabel").textContent=m==="enc"?"Plain text":"Cipher text";
  $("outLabel").textContent=m==="enc"?"Cipher text":"Plain text";
  render();
}
$("mEnc").onclick=function(){setMode("enc");};
$("mDec").onclick=function(){setMode("dec");};
$("input").addEventListener("input",render);
$("shift").addEventListener("input",render);
$("copy").onclick=function(){
  if(!$("output").value){$("msg").textContent="Nothing to copy yet.";return;}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText($("output").value).then(
      function(){$("msg").textContent="Result copied.";},
      function(){$("msg").textContent="Copy blocked — select the result and copy manually.";});
  }else{$("msg").textContent="Clipboard not available — select and copy manually.";}
};
$("useAsInput").onclick=function(){$("input").value=$("output").value;render();$("msg").textContent="Result moved to input.";};
$("clear").onclick=function(){$("input").value="";render();$("msg").textContent="";};
render();
