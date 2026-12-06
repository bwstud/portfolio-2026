/* Written by tools/make-pulses.mjs: what each click sound is like, measured from its file. hz: where the weight of its
   spectrum lies. rings: one per rise in its loudness, as [seconds in, size (the largest is 1), seconds the rise takes]. */
window.PULSE_SHAPES = {
  'boom-dark-low-hit': { hz: 112, rings: [[0.048,1,0.223],[0.463,0.27,0.023],[0.979,0.39,0.149],[1.222,0.28,0.056]] },
  'boom-dark-ultra-low-short': { hz: 62, rings: [[0,1,0.02],[0.188,0.28,0.113],[0.703,0.35,0.041],[1.056,0.29,0.07]] },
  'boom-distant-hit': { hz: 88, rings: [[0,1,0.031]] },
  'boom-electrical-gritty': { hz: 227, rings: [[0.033,1,0.052]] },
  'boom-kick-hit': { hz: 97, rings: [[0,1,0.01]] },
  'boom-low-hit': { hz: 74, rings: [[0,1,0.053],[0.126,0.3,0.034],[0.385,0.59,0.044]] },
  'boom-low-sub-03': { hz: 70, rings: [[0.085,1,0.114],[0.303,0.52,0.143],[0.685,0.5,0.036]] },
  'boom-piano-tonal-mysterious': { hz: 103, rings: [[0,1,0.022],[0.241,0.49,0.149],[0.485,0.32,0.066]] },
  'boom-pulse-signal-suspense': { hz: 94, rings: [[0,1,0.01]] },
  'boom-stone-slammer': { hz: 63, rings: [[0.001,1,0.047]] },
  'boom-sustained-bass-tone': { hz: 102, rings: [[0,1,0.01]] },
  'boom-thud-deep-low': { hz: 83, rings: [[0,1,0.052]] },
  'rumble-super-low-shattering': { hz: 134, rings: [[0,1,0.263],[0.35,0.55,0.033],[0.808,0.58,0.035],[1.215,0.57,0.027]] },
};
