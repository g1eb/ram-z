import {TimelineMax, Back} from 'gsap'

class MoveCheeseDown {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-cheese-down')
      .set('.cheese-slice', {
        alpha: 1,
      })
      .to('.cheese-slice', 0.5, {
        y: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-cheese-down')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveCheeseDown
