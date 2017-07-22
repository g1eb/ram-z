import {TimelineMax, Back} from 'gsap'

class MoveHamUp {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-ham-up')
      .set('.ham-slice', {
        alpha: 1,
      })
      .to('.ham-slice', 0.5, {
        y: `-=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-ham-up')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveHamUp
