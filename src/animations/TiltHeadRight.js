import {TimelineMax, Back} from 'gsap'

class TiltHeadRight {

  constructor(distance=25) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-tilt-head-right')
      .to('.chef .head', 0.25, {
        x: `+=${distance}`,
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
