/** 13x13 pixel icons for the blocks in the homepage game. Each letter is a colour below; dots are empty. */
const COLORS: Record<string, string> = {
  k: "#11181b",
  w: "#ffffff",
  b: "#2f74c0",
  B: "#54b9f0",
  n: "#0b5394",
  t: "#1fb3cf",
  r: "#e8432f",
  o: "#f26b21",
  O: "#ff7262",
  y: "#f5cf1d",
  g: "#17b978",
  p: "#777bb3",
  P: "#7a3aa0",
  v: "#a259ff",
};

const ICONS: Record<string, string> = {
  PHP: `
    .............
    .............
    ...ppppppp...
    .ppppppppppp.
    pwwppwpwpwwpp
    pwpwpwpwpwpwp
    pwwppwwwpwwpp
    pwpppwpwpwppp
    pwpppwpwpwppp
    .ppppppppppp.
    ...ppppppp...
    .............
    .............`,
  Laravel: `
    .............
    .rr..........
    r..r.........
    rr.r....rr...
    r.rr...r..r..
    r..r...rr.r..
    r..r...r.rr..
    r..r.rr..r...
    r..rr..rr.r..
    r..r..rr..r..
    .r..rr...r...
    ..rr..rrr....
    ....rr.......`,
  "REST API": `
    .............
    ...bb...bb...
    ..b.......b..
    ..b.......b..
    ..b.......b..
    ..b.......b..
    .b..o.o.o..b.
    ..b.......b..
    ..b.......b..
    ..b.......b..
    ..b.......b..
    ...bb...bb...
    .............`,
  Python: `
    ....bbbbb....
    ...bwbbbbb...
    ...bbbbbbb...
    .......bbb...
    .bbbbbbbbb.y.
    bbbbbbbbbb.yy
    bbbb.....yyyy
    bb.yyyyyyyyyy
    .b.yyyyyyyyy.
    ...yyy.......
    ...yyyyyyy...
    ...yyyyywy...
    ....yyyyy....`,
  Flask: `
    ....kkkkk....
    .....k.k.....
    .....k.k.....
    .....k.k.....
    ....k...k....
    ....k...k....
    ...k.....k...
    ...ktttttk...
    ..kttttwttk..
    ..ktwtttttk..
    .ktttttttttk.
    .ktttttttttk.
    ..kkkkkkkkk..`,
  Flutter: `
    .......BBBB..
    ......BBBB...
    .....BBBB....
    ....BBBB.....
    ...BBBB......
    ..BBBB.......
    .BBBB..BBBB..
    ..BB..BBBB...
    .....BBBB....
    ....nBBB.....
    .....nnnn....
    ......nnnn...
    .......nnnn..`,
  Dart: `
    .............
    ....bbbbb....
    ...bbbbbbb...
    ..tbbbbbbbb..
    .ttBbbbbbbbb.
    .tttBbbbbbbb.
    .ttttBbbbbbb.
    .tttttBbbbbb.
    .ttttttBbbbb.
    ..ttttttBbb..
    ...tttttttt..
    ....tttttt...
    .............`,
  SQLite: `
    ..........nn.
    ........nnBn.
    .......nBBBn.
    ......nBBBn..
    .....nBBwBn..
    ....nBBwBn...
    ....nBwBBn...
    ...nBBwBn....
    ...nBwBn.....
    ...nwBn......
    ...nnn.......
    ..n..........
    .n...........`,
  Unity: `
    ......k......
    ....kkkkk....
    ..kkkk.kkkk..
    .kkkk...kkkk.
    .kk.kk.kk.kk.
    .kk.kkkkk.kk.
    .kk..kkk..kk.
    .kk...k...kk.
    .kkk..k..kkk.
    .kkkk.k.kkkk.
    ...kkkkkkk...
    .....kkk.....
    ......k......`,
  "C#": `
    ......P......
    ....PPPPP....
    ..PPPPPPPPP..
    .PPPPPPPPPPP.
    .PPwwPPwPwPP.
    .PwPPPwwwwwP.
    .PwPPPPwPwPP.
    .PwPPPwwwwwP.
    .PPwwPPwPwPP.
    .PPPPPPPPPPP.
    ..PPPPPPPPP..
    ....PPPPP....
    ......P......`,
  HTML: `
    .ooooooooooo.
    .ooooooooooo.
    .oowwwwwwwoo.
    .oowoooooooo.
    .oowoooooooo.
    .oowwwwwwooo.
    .oooooooowoo.
    .oooooooowoo.
    .oowooooowoo.
    .ooowwwwwooo.
    ..ooooooooo..
    ...ooooooo...
    .....ooo.....`,
  CSS: `
    .bbbbbbbbbbb.
    .bbbbbbbbbbb.
    .bbwwwwwwbbb.
    .bbbbbbbbwbb.
    .bbbbbbbbwbb.
    .bbbwwwwwbbb.
    .bbbbbbbbwbb.
    .bbbbbbbbwbb.
    .bbwbbbbbwbb.
    .bbbwwwwwbbb.
    ..bbbbbbbbb..
    ...bbbbbbb...
    .....bbb.....`,
  JavaScript: `
    yyyyyyyyyyyyy
    yyyyyyyyyyyyy
    yyyyyyyyyyyyy
    yyyyyyyyyyyyy
    yyyyyyyyyyyyy
    yyyyykyykkkyy
    yyyyykykyyyyy
    yyyyykyykkyyy
    yyyyykyyyykyy
    yyykykyyyykyy
    yyyykyykkkyyy
    yyyyyyyyyyyyy
    yyyyyyyyyyyyy`,
  "Tailwind CSS": `
    .............
    .............
    ....tttt.....
    ...tttttt..tt
    ..ttt..tttttt
    ..t.....tttt.
    .............
    ..tttt.......
    .tttttt..tt..
    ttt..tttttt..
    t.....tttt...
    .............
    .............`,
  "Next.js": `
    ....kkkkk....
    ..kkkkkkkkk..
    .kkkkkkkkkkk.
    .kkwkkkkkwkk.
    kkkwwkkkkwkkk
    kkkwkwkkkwkkk
    kkkwkkwkkwkkk
    kkkwkkkwkwkkk
    kkkwkkkkwwkkk
    .kkwkkkkkwkk.
    .kkkkkkkkkkk.
    ..kkkkkkkkk..
    ....kkkkk....`,
  MySQL: `
    ...bbbbbbb...
    .bbBBBBBBBbb.
    .bBBBBBBBBBb.
    .bbbBBBBBbbb.
    .bbbbbbbbbbb.
    .obbbbbbbbbo.
    .boobbbbboob.
    .bbbooooobbb.
    .bbbbbbbbbbb.
    .obbbbbbbbbo.
    .boobbbbboob.
    .bbbooooobbb.
    ...bbbbbbb...`,
  "VS Code": `
    .........bb..
    ........bbbb.
    .......bbbbb.
    .b....bbb.bb.
    bbb..bbb..bb.
    .bbbbbb...bb.
    ..bbbb....bb.
    .bbbbbb...bb.
    bbb..bbb..bb.
    .b....bbb.bb.
    .......bbbbb.
    ........bbbb.
    .........bb..`,
  Git: `
    ......r......
    .....rrr.....
    ....rwwrr....
    ...rrrwwrr...
    ..rrrrwwrrr..
    .rrrrrwrwrrr.
    rrrrrrwrrwwrr
    .rrrrrwrrwwr.
    ..rrrwwrrrr..
    ...rrwwrrr...
    ....rrrrr....
    .....rrr.....
    ......r......`,
  GitHub: `
    ....kkkkk....
    ..kkkkkkkkk..
    .kkwkkkkkwkk.
    .kkwwwwwwwkk.
    kkkwwwwwwwkkk
    kkwwwwwwwwwkk
    kkwwwwwwwwwkk
    kkkwwwwwwwkkk
    kwkkwwwwwkkkk
    .kwkkwwwkkkk.
    .kkwwwwwkkkk.
    ..kkkwwwkkk..
    ....kwwwk....`,
  Postman: `
    ....ooooo....
    ..ooooooooo..
    .ooooooowwoo.
    .oooooowwwwo.
    ooooooowwwwoo
    oooooowowwooo
    ooooowooooooo
    oooowoooooooo
    ooowooooooooo
    .owooooooooo.
    .ooooooooooo.
    ..ooooooooo..
    ....ooooo....`,
  Figma: `
    ...rrrOOO....
    ..rrrrOOOO...
    ..rrrrOOOO...
    ...rrrOOO....
    ...vvv.BB....
    ..vvvvBBBB...
    ..vvvvBBBB...
    ...vvv.BB....
    ...ggg.......
    ..gggg.......
    ..gggg.......
    ...gg........
    .............`,
  XAMPP: `
    .ooooooooooo.
    ooooooooooooo
    ooooooooooooo
    oowwooooowwoo
    ooowwooowwooo
    oooowwowwoooo
    ooooowwwooooo
    oooowwowwoooo
    ooowwooowwooo
    oowwooooowwoo
    ooooooooooooo
    ooooooooooooo
    .ooooooooooo.`,
};

export type IconPixel = { x: number; y: number; color: string };

/** The pixels of a skill's icon, or null if it has none yet. */
export function skillIcon(skill: string): IconPixel[] | null {
  if (!(skill in ICONS)) return null;
  return ICONS[skill]
    .trim()
    .split(/\s+/)
    .flatMap((row, y) => [...row].flatMap((code, x) => (code === "." ? [] : [{ x, y, color: COLORS[code] }])));
}
