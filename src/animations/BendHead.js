import {TimelineMax, Back} from 'gsap'

class BendHead {

  constructor(distance=25) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-bend-head')
      .to('.chef .head', 0.25, {
        y: `+=${distance}`,
        rotation: 3,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-bend-head')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default BendHead
