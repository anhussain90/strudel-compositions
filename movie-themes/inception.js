// Inception movie theme composition
stack(
    // Bass foundation
    note("d2 a2 d3 f3").slow(8).s('piano').gain(0.7),
    
    // Rhythmic pattern
    note("d3 f3 a3 d4").fast(3).s('piano').gain(0.5),
    
    // Main melody
    note("d4 f4 a4 d5 f5 d5 a4 f4").slow(4).s('piano').gain(0.6),
    
    // High atmospheric layer
    note("d5 a5 d6 a5").slow(2).s('piano').gain(0.4),
    
    // Additional intensity
    note("d4 a4 d5").fast(4).s('piano').gain(0.3)
)
.room(1)
.size(0.95)