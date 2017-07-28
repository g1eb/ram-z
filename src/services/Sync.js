import firebase from 'firebase'

class Sync {

  constructor() {
    const config = {
      apiKey: 'AIzaSyCERC0XHgoeSGa1Enw_qdYes61VuH9t8jw',
      authDomain: 'ram-z-b9264.firebaseapp.com',
      databaseURL: 'https://ram-z-b9264.firebaseio.com',
      projectId: 'ram-z-b9264',
      storageBucket: 'ram-z-b9264.appspot.com',
      messagingSenderId: '115702496264',
    }
    firebase.initializeApp(config)
  }

  init(condition, deviceID, userAgent) {
    this.key = firebase.database().ref().child('trials').push().key
    let trials = {}
    trials[`/trials/${this.key}`] = {
      condition,
      deviceID,
      userAgent,
      created_at: new Date(),
      updated_at: new Date(),
    }
    firebase.database().ref().update(trials)
  }

  setPlayer(player) {
    firebase.database().ref().child('trials').child(this.key).update({player})
  }
}

export default Sync
