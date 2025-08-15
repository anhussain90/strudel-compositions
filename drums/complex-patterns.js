// Complex drum patterns and rhythms
stack(
   sound("[hh? [bd bd]] <sd cp bd> [bd cp] bd oh?").slow(1).gain(.8),
   // Adding whistle pattern
   sound("~ whistle").slow(2).gain(0.2),
     // Additional whistle variation
   sound("~ ~ whistle:1 ~").slow(4).gain(0.5)
)
.room(0.7)
.size(1)