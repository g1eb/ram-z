import {TimelineMax, Back} from 'gsap'

class Animations {

  constructor() {
    this.animations = []
    this.tl = new TimelineMax()
  }

  play(actions) {
    return new Promise((resolve, reject) => {
      // eslint-disable-next-line
      actions.map((action) => {
        if ( action.indexOf('wave') >= 0 ) {
          this.animations.push(this.wave())
        } else if ( action.indexOf('move') >= 0 && action.indexOf('left') >= 0 ) {
          this.animations.push(this.moveLeft())
        } else if ( action.indexOf('move') >= 0 && action.indexOf('right') >= 0 ) {
          this.animations.push(this.moveRight())
        } else if ( action.indexOf('jump') ) {
          this.animations.push(this.jump())
        }
      })

      Promise.all(this.animations).then(() => {
        resolve()
      })
    })
  }

  wave() {
    return new Promise((resolve, reject) => {
      Promise.all(this.animations).then(() => {
        const tl = new TimelineMax({
          repeat: 1,
          onComplete: resolve,
        })
        tl
          .add('action-wave')
          .to('.right-hand .arm1', 0.25, {
            y: -50,
            x: -30,
            rotation: -45,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .bolt', 0.25, {
            y: -85,
            x: -45,
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .arm2', 0.25, {
            y: -70,
            x: -55,
            rotation: -60,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .claw', 0.25, {
            y: -110,
            x: -75,
            rotation: -45,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave')
          .to('.right-hand .arm1', 0.25, {
            y: 0,
            x: 0,
            rotation: -13,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .bolt', 0.25, {
            y: -10,
            x: 0,
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .arm2', 0.25, {
            y: 15,
            x: 0,
            rotation: -39,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
          .to('.right-hand .claw', 0.25, {
            y: -5,
            x: 0,
            rotation: -15,
            transformOrigin: '50% 50%',
            ease: Back.easeOut,
          }, 'action-wave+=0.25')
      })
    })
  }

  moveLeft() {
    return new Promise((resolve, reject) => {
      Promise.all(this.animations).then(() => {
        const tl = new TimelineMax({
          onComplete: resolve,
        })
        tl
          .add('action-move-left')
          .to('.body', 0.25, {
            x: -100,
            ease: Back.easeOut,
          }, 'action-move-left')
          .to('.left-hand', 0.25, {
            x: -100,
            ease: Back.easeOut,
          }, 'action-move-left')
          .to('.right-hand', 0.25, {
            x: -100,
            ease: Back.easeOut,
          }, 'action-move-left')
          .to('.head', 0.25, {
            x: -100,
            ease: Back.easeOut,
          }, 'action-move-left')
      })
    })
  }

  moveRight() {
    return new Promise((resolve, reject) => {
      Promise.all(this.animations).then(() => {
        const tl = new TimelineMax({
          onComplete: resolve,
        })
        tl
          .add('action-move-right')
          .to('.body', 0.25, {
            x: 100,
            ease: Back.easeOut,
          }, 'action-move-right')
          .to('.left-hand', 0.25, {
            x: 100,
            ease: Back.easeOut,
          }, 'action-move-right')
          .to('.right-hand', 0.25, {
            x: 100,
            ease: Back.easeOut,
          }, 'action-move-right')
          .to('.head', 0.25, {
            x: 100,
            ease: Back.easeOut,
          }, 'action-move-right')
      })
    })
  }

  jump() {
    return new Promise((resolve, reject) => {
      Promise.all(this.animations).then(() => {
        const tl = new TimelineMax({
          repeat: 1,
          yoyo: true,
          onComplete: resolve,
        })
        tl
          .add('action-jump')
          .to('.body', 0.25, {
            y: -100,
            ease: Back.easeOut,
          }, 'action-jump')
          .to('.left-hand', 0.25, {
            y: -100,
            ease: Back.easeOut,
          }, 'action-jump')
          .to('.right-hand', 0.25, {
            y: -100,
            ease: Back.easeOut,
          }, 'action-jump')
          .to('.head', 0.25, {
            y: -100,
            ease: Back.easeOut,
          }, 'action-jump')
          .to('.body', 0.25, {
            y: 0,
            ease: Back.easeOut,
          }, 'action-jump+=0.25')
          .to('.left-hand', 0.25, {
            y: 0,
            ease: Back.easeOut,
          }, 'action-jump+=0.25')
          .to('.right-hand', 0.25, {
            y: 0,
            ease: Back.easeOut,
          }, 'action-jump+=0.25')
          .to('.head', 0.25, {
            y: 0,
            ease: Back.easeOut,
          }, 'action-jump+=0.25')
      })
    })
  }

}

export default Animations
