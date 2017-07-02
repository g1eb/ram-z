import {TimelineMax, Back} from 'gsap'

class MoveBreadUp {

  constructor(distance = 50) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-bread-up')
      .set('.slice-of-bread', {
        alpha: 1,
      })
      .to('.slice-of-bread', 0.5, {
        y: `-=${distance}`,
        ease: Back.easeOut,
      }, 'action-move-bread-up')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveBreadUp
