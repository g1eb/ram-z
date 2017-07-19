import {TimelineMax, Back} from 'gsap'

class MoveSandwichLeft {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-sandwich-left')
      .to('.sandwich', 0.5, {
        x: `-=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-sandwich-left')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveSandwichLeft
