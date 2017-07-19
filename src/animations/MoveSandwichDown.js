import {TimelineMax, Back} from 'gsap'

class MoveSandwichDown {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-sandwich-down')
      .to('.sandwich', 0.5, {
        y: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-sandwich-down')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveSandwichDown
