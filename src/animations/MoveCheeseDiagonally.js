import {TimelineMax, Back} from 'gsap'

class MoveCheeseDiagonally {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-cheese-diagonally')
      .set('.slice-of-cheese', {
        alpha: 1,
      })
      .to('.slice-of-cheese', 0.5, {
        x: `+=${distance}`,
        y: `+=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-cheese-diagonally')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveCheeseDiagonally
