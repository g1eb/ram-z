import {TimelineMax, Back} from 'gsap'

class MoveCheeseLeft {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-cheese-left')
      .set('.slice-of-cheese', {
        alpha: 1,
      })
      .to('.slice-of-cheese', 0.5, {
        x: `-=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-cheese-left')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveCheeseLeft
