// The cast, shared by every batch of stories
const FOLK={gus:{skin:'#E3A07A',body:'#3D5BC4',leg:'#27336B',hat:'top',stache:true,hc:'#6B3E26',pitch:.75},pip:{skin:'#8C5A3C',body:'#F0703A',leg:'#40518A',hair:'puffs',hc:'#241815',pitch:1.5},
 flo:{skin:'#F0BE98',body:'#D8447A',leg:'#4A2B5C',hair:'curl',hc:'#B4552B',pitch:1.25},bo:{skin:'#A56B45',body:'#2E8B6F',leg:'#1F3E46',hat:'cap',hc:'#E0A72E',pitch:.85},
 hush:{skin:'#D99B74',body:'#7A4FB5',leg:'#33264F',hair:'bun',hc:'#5A5F6E',glasses:true,pitch:1.35},lenny:{skin:'#F0BE98',body:'#E2573F',leg:'#2D3E66',hair:'flat',hc:'#3A2A22',stripe:'#FFE3C2',pitch:1},
 mom:{skin:'#F0BE98',body:'#1F8C96',leg:'#3B2F55',hair:'curl',hc:'#3A2A22',pitch:1.3},cat:{kind:'cat',body:'#33303F',belly:'#CFC8D8',pitch:1.15},
 dog:{kind:'dog',h:178,body:'#D9913F',belly:'#FFF0D6',ear:'#8A5023',pitch:.95},kiwi:{kind:'parrot',h:182,body:'#3FAE5A',belly:'#CDEB8B',wing:'#1F7FA8',tail:'#E2483D',pitch:2},
 ada:{skin:'#8C5A3C',body:'#C24D8C',leg:'#3B3566',hair:'bun',hc:'#241815',pitch:1.25},dad:{skin:'#7A4C33',body:'#3A7CA5',leg:'#26334F',hair:'flat',hc:'#1E1512',pitch:.85},bea:{kind:'baby',h:196,skin:'#8C5A3C',body:'#F7C443',bib:'#FFF6E3',hc:'#241815',pitch:1.9}};
const pick=o=>Object.fromEntries(Object.entries(o).map(([k,at])=>[k,{...FOLK[k],at}]));
