import {TimelineMax, Back} from 'gsap'

class MoveRightHand {

  constructor() {
    this.timeline = new TimelineMax({
      repeat: 1,
      yoyo: true,
    })
    this.timeline
      .add('action-move-right-hand')
      .to('.chef .right-hand .right-arm-1', 0.5, {
        rotation: 45,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-move-right-hand')
      .to('.chef .right-hand .right-arm-bolt', 0.4, {
        x: 45,
        y: 65,
        ease: Back.easeOut,
      }, 'action-move-right-hand')
      .to('.chef .right-hand .right-arm-2', 0.35, {
        x: 65,
        y: 75,
        rotation: 90,
        transformOrigin: '0% 50%',
        ease: Back.easeOut,
      }, 'action-move-right-hand')
      .to('.chef .right-hand .right-claw', 0.3, {
        x: 45,
        y: 175,
        rotation: 0,
        transformOrigin: '50% 50%',
        ease: Back.easeOut,
      }, 'action-move-right-hand')
  }

  play() {
    return new Promise((resolve, reject) => {
      this.timeline.eventCallback('onComplete', resolve)
      this.timeline.play()
    })
  }
}

export default MoveRightHand
