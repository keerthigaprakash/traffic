const admin = require('firebase-admin');

const initializeFirebase = () => {
  try {
    if (!process.env.FIREBASE_PROJECT_ID) {
      console.warn('Firebase configuration missing. Notifications will be disabled.');
      return null;
    }

    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
      })
    });
    console.log('Firebase Admin Initialized');
    return admin;
  } catch (error) {
    console.error('Firebase initialization error:', error);
    return null;
  }
};

const sendPushNotification = async (token, payload) => {
  try {
    const response = await admin.messaging().send({
      token,
      notification: {
        title: payload.title,
        body: payload.body
      },
      data: payload.data || {}
    });
    return response;
  } catch (error) {
    console.error('Error sending push notification:', error);
    throw error;
  }
};

module.exports = { initializeFirebase, sendPushNotification };
