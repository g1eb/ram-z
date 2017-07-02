import {TimelineMax, Back} from 'gsap'

class MoveCheeseUp {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-cheese-up')
      .set('.slice-of-cheese', {
        alpha: 1,
      })
      .to('.slice-of-cheese', 0.5, {
        y: `-=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-cheese-up')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveCheeseUp
