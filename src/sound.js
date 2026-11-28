const ctx = new AudioContext();

function playNote(freq, start, duration) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.frequency.value = freq;
    osc.type = "sine";

    osc.connect(gain);
    gain.connect(ctx.destination);

    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(
        0.2,
        start + 0.01
    );
    gain.gain.linearRampToValueAtTime(
        0,
        start + duration
    );

    osc.start(start);
    osc.stop(start + duration);
}


const now = ctx.currentTime;
for( i=0 ; i < 12 ; i++ ){
frequency = 440 * 2 ** (i / 12);
playNote(frequency,now + i*0.4 ,.1 )
}





