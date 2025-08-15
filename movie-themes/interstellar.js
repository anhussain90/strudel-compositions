// Interstellar movie theme composition
stack(
    // Massive bass foundation
    note("c2 g2 c3 e3").slow(8).s('piano').gain(0.8),
    
    // Main organ pattern
    note("c3 g3 c4 e4").slow(8).s('piano').gain(0.7),
    
    // Secondary pattern
    note("e3 c4 e4 g4").slow(8).s('piano').gain(0.7),
    
    // Main melody
    note("c5 g4 c5 e5 g5 e5 g5 c6").slow(6).s('piano').gain(0.6),
    
    // Counter melody
    note("g4 c5 e5 g5 c6 g5 e5 c5").slow(6).s('piano').gain(0.6),
    
    // Fast arpeggios
    note("c4 e4 g4 c5 e5 g5").fast(4).s('piano').gain(0.4),
    
    // High dramatic notes
    note("c6 g6 c7 g6").slow(2).s('piano').gain(0.5),
    
    // Rhythmic intensity
    note("c5 e5 g5 c6").fast(3).s('piano').gain(0.3),
    
    // Highest atmospheric layer
    note("c7 g6 c7").slow(4).s('piano').gain(0.4)
)
.room(1)
.size(1)