stack(
    // Gentle bass pattern
    note("g2 d3 g3 b3").slow(8).s('piano').gain(0.7),
    
    // Main delicate pattern
    note("g3 b3 d4 g4").slow(8).s('piano').gain(0.6),
    
    // Beautiful melody
    note("g4 a4 b4 d5 g5 d5 b4 g4").slow(8).s('piano').gain(0.5),
    
    // Gentle high notes
    note("d5 g5 b5").slow(4).s('piano').gain(0.4),
    
    // Soft arpeggios
    note("g4 b4 d5 g5").fast(2).s('piano').gain(0.3)
)
.room(0.9)
.size(0.9)