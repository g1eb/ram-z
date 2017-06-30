import {TimelineMax, Circ} from 'gsap'

class Wave {

  constructor() {
    this.timeline = new TimelineMax({
      repeat: 1,
      yoyo: true,
    })
    this.timeline.add('action-wave')
  }

  play() {
    this.timeline
      .to('.chef .right-hand .right-arm-1', 0.3, {
        rotation: -45,
        transformOrigin: '0% 50%',
        ease: Circ.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-arm-bolt', 0.25, {
        x: 55,
        y: -75,
        ease: Circ.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-arm-2', 0.2, {
        x: 60,
        y: -150,
        rotation: 25,
        transformOrigin: '0% 50%',
        ease: Circ.easeOut,
      }, 'action-wave')
      .to('.chef .right-hand .right-claw', 0.15, {
        x: 85,
        y: -175,
        rotation: -180,
        transformOrigin: '50% 50%',
        ease: Circ.easeOut,
      }, 'action-wave')
  }
}

export default Wave
