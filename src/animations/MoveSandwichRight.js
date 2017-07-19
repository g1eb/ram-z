import {TimelineMax, Back} from 'gsap'

class MoveSandwichRight {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-sandwich-right')
      .to('.sandwich', 0.5, {
        x: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-sandwich-right')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveSandwichRight
