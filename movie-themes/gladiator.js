// Gladiator movie theme composition
stack(
    // Deep bass foundation
    note("d2 a2 d3 f3").slow(8).s('piano').gain(0.8),
    
    // Strong mid-bass pattern
    note("d3 a3 d4 f4").slow(8).s('piano').gain(0.7),
    
    // Main epic theme
    note("d4 f4 g4 a4 d5 a4 g4 f4").slow(8).s('piano').gain(0.7),
    
    // Dramatic high melody
    note("d5 a5 d6 f6 g6 f6 d6 a5").slow(8).s('piano').gain(0.6),
    
    // Fast emotional pattern
    note("d4 f4 a4 d5 f5 d5 a4 f4").fast(3).s('piano').gain(0.4),
    
    // Highest dramatic notes
    note("d6 a6 d7").slow(4).s('piano').gain(0.5),
    
    // Rhythmic intensity
    note("d5 a5 d6").fast(4).s('piano').gain(0.3)
)
.room(1)
.size(0.98)