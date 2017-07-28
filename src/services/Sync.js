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
}

export default Sync
