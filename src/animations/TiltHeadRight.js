import {TimelineMax, Back} from 'gsap'

class TiltHeadRight {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-tilt-head-right')
      .to('.chef .head', 0.25, {
        x: '+=50',
        rotation: 5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-tilt-head-right')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default TiltHeadRight
