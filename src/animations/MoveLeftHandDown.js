import {TimelineMax, Back} from 'gsap'

class MoveLeftHandDown {

  constructor() {
    this.timeline = new TimelineMax({
      paused: true,
    })
    this.timeline
      .add('action-move-left-hand-down')
      .to('.chef .left-hand .arm-1', 0.5, {
        rotation: -45,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand-down')
      .to('.chef .left-hand .arm-1 .bolt', 0.4, {
        rotation: -180,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand-down')
      .to('.chef .left-hand .arm-2', 0.35, {
        x: 30,
        y: 70,
        rotation: -90,
        transformOrigin: '100% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand-down')
      .to('.chef .left-hand .arm-2 .claw', 0.3, {
        rotation: -5,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-move-left-hand-down')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveLeftHandDown
