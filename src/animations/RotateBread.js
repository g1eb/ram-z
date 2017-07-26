import {TimelineMax, Back} from 'gsap'

class RotateBread {

  constructor(angle = 45) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-rotate-bread')
      .to('.bread-slice', 0.5, {
        rotation: `+=${angle}`,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-rotate-bread')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default RotateBread
