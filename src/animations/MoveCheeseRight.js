import {TimelineMax, Back} from 'gsap'

class MoveCheeseRight {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-cheese-right')
      .set('.cheese-slice', {
        alpha: 1,
      })
      .to('.cheese-slice', 0.5, {
        x: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-cheese-right')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveCheeseRight
