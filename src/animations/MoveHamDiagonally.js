import {TimelineMax, Back} from 'gsap'

class MoveHamDiagonally {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-ham-diagonally')
      .set('.ham-slice', {
        alpha: 1,
      })
      .to('.ham-slice', 0.5, {
        x: `+=${distance}`,
        y: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-ham-diagonally')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveHamDiagonally
