import {TimelineMax, Back} from 'gsap'

class MoveTopBreadSlice {

  constructor(dx=50, dy=50, angle=180) {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-top-bread-slice')
      .set('.top-bread-slice', {
        alpha: 1,
      })
      .to('.top-bread-slice', 0.5, {
        x: `+=${dx}`,
        y: `+=${dy}`,
        rotation: `+=${angle}`,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-move-top-bread-slice')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveTopBreadSlice
