import {TimelineMax, Back} from 'gsap'

class RotateCheese {

  constructor(angle = 45) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-rotate-cheese')
      .to('.cheese-slice', 0.5, {
        rotation: `+=${angle}`,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rotate-cheese')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default RotateCheese
