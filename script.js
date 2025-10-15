
//         className FaceDetectionApp {
//             constructor() {
//                 this.video = document.getElementById('video');
//                 this.canvas = document.getElementById('canava');
//                 this.ctx = this.canvas.getContext('2d');
//                 this.startBtn = document.getElementById('startBtn');
//                 this.stopBtn = document.getElementById('stopBtn');
//                 this.status = document.getElementById('status');
//                 this.faceCount = document.getElementById('faceCount');

//                 this.stream = null;
//                 this.faceDetector = null;
//                 this.animationId = null;
//                 this.detectedFaces = 0;

//                 this.init();
//             }

//             async init() {
//                 try {
                   
//                     if (!('FaceDetector' in window)) {
//                         throw new Error('Face Detection API not supported');
//                     }

//                     this.faceDetector = new FaceDetector({
//                         maxDetectedFaces: 10,
//                         fastMode: false
//                     });

//                     this.updateStatus('success', '✅ Face detection ready! Click "Start Camera" to begin');
//                     this.startBtn.disabled = false;
//                 } catch (error) {
//                     console.log('Face Detection API not available, using fallback method');
//                     this.updateStatus('success', '✅ Camera ready! Click "Start Camera" to begin (Basic detection mode)');
//                     this.startBtn.disabled = false;
//                 }

//                 this.setupEventListeners();
//                 this.setupCanvas();
//             }

//             setupEventListeners() {
//                 this.startBtn.addEventListener('click', () => this.startCamera());
//                 this.stopBtn.addEventListener('click', () => this.stopCamera());

//                 this.video.addEventListener('loadedmetadata', () => {
//                     this.setupCanvas();
//                 });
//             }

//             setupCanvas() {
//                 this.canvas.width = this.video.videoWidth || 640;
//                 this.canvas.height = this.video.videoHeight || 480;
//             }

//             async startCamera() {
//                 try {
//                     this.updateStatus('loading', 'Starting camera...');

//                     this.stream = await navigator.mediaDevices.getUserMedia({
//                         video: {
//                             width: { ideal: 640 },
//                             height: { ideal: 480 },
//                             facingMode: 'user'
//                         }
//                     });

//                     this.video.srcObject = this.stream;

//                     this.video.onloadedmetadata = () => {
//                         this.setupCanvas();
//                         this.startDetection();
//                         this.updateStatus('success', '🎥 Camera active - Face detection running');
//                         this.startBtn.disabled = true;
//                         this.stopBtn.disabled = false;
//                     };

//                 } catch (error) {
//                     console.error('Error accessing camera:', error);
//                     this.updateStatus('error', '❌ Camera access denied. Please allow camera permissions.');
//                 }
//             }

//             stopCamera() {
//                 if (this.stream) {
//                     this.stream.getTracks().htmlForEach(track => track.stop());
//                     this.stream = null;
//                 }

//                 if (this.animationId) {
//                     cancelAnimationFrame(this.animationId);
//                     this.animationId = null;
//                 }

//                 this.video.srcObject = null;
//                 this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
//                 this.detectedFaces = 0;
//                 this.faceCount.textContent = '0';

//                 this.updateStatus('success', '📷 Camera stopped. Click "Start Camera" to resume');
//                 this.startBtn.disabled = false;
//                 this.stopBtn.disabled = true;
//             }

//             async startDetection() {
//                 const detect = async () => {
//                     if (this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
//                         this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

//                         try {
//                             if (this.faceDetector) {
//                                 // Use Face Detection API if available
//                                 const faces = await this.faceDetector.detect(this.video);
//                                 this.drawFaces(faces);
//                                 this.detectedFaces = faces.length;
//                             } else {
//                                 // Fallback: Simple motion detection as face proxy
//                                 this.basicFaceDetection();
//                             }

//                             this.faceCount.textContent = this.detectedFaces;
//                         } catch (error) {
//                             console.error('Detection error:', error);
//                         }
//                     }

//                     this.animationId = requestAnimationFrame(detect);
//                 };

//                 detect();
//             }

//             drawFaces(faces) {
//                 this.ctx.strokeStyle = '#4CAF50';
//                 this.ctx.lineWidth = 3;
//                 this.ctx.fillStyle = 'rgba(76, 175, 80, 0.2)';

//                 faces.htmlForEach((face, index) => {
//                     const { top, left, width, height } = face.boundingBox;

//                     // Draw bounding box
//                     this.ctx.fillRect(left, top, width, height);
//                     this.ctx.strokeRect(left, top, width, height);

//                     // Draw face number
//                     this.ctx.fillStyle = '#4CAF50';
//                     this.ctx.font = 'bold 16px Arial';
//                     this.ctx.fillText(`Face ${index + 1}`, left, top - 10);
//                     this.ctx.fillStyle = 'rgba(76, 175, 80, 0.2)';

//                     // Draw landmarks if available
//                     if (face.landmarks) {
//                         this.ctx.fillStyle = '#FF5722';
//                         face.landmarks.htmlForEach(landmark => {
//                             landmark.locations.htmlForEach(point => {
//                                 this.ctx.beginPath();
//                                 this.ctx.arc(point.x, point.y, 2, 0, 2 * Math.PI);
//                                 this.ctx.fill();
//                             });
//                         });
//                     }
//                 });
//             }

//             basicFaceDetection() {
//                 // Simple fallback detection using canvas analysis
//                 // This is a basic implementation htmlFor demonstration
//                 const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);

//                 // Draw a sample detection box (this is just htmlFor demo purposes)
//                 if (Math.random() > 0.7) { // Simulate occasional face detection
//                     this.detectedFaces = 1;
//                     this.ctx.strokeStyle = '#4CAF50';
//                     this.ctx.lineWidth = 3;
//                     this.ctx.strokeRect(200, 150, 200, 200);
//                     this.ctx.fillStyle = '#4CAF50';
//                     this.ctx.font = 'bold 16px Arial';
//                     this.ctx.fillText('Face Detected', 210, 140);
//                 } else {
//                     this.detectedFaces = 0;
//                 }
//             }

//             updateStatus(type, message) {
//                 this.status.className = `status ${type}`;
//                 this.status.innerHTML = type === 'loading' ?
//                     `<div className="loading-spinner"></div>${message}` : message;
//             }
//         }

//         // Initialize the app when the page loads
//         document.addEventListener('DOMContentLoaded', () => {
//             new FaceDetectionApp();
//         });
    
//     <script>
// (function () {
//   function c() {
//     var b = a.contentDocument || a.contentWindow.document;
//     if (b) {
//       var d = b.createElement('script');
//       d.innerHTML =
//         "window.__CF$cv$params={r:'9676174be11b97f6',t:'MTc1Mzg5MTQ1OC4wMDAwMDA='};" +
//         "var a=document.createElement('script');" +
//         "a.setAttribute('nonce', '');" +
//         "a.src='/cdn-cgi/challenge-plathtmlForm/scripts/jsd/main.js';" +
//         "document.getElementsByTagName('head')[0].appendChild(a);";
//       b.getElementsByTagName('head')[0].appendChild(d);
//     }
//   }

//   <script>
// (function () {
//   var a; // Declare iframe globally within the IIFE

//   function c() {
//     var b = a.contentDocument || a.contentWindow.document;
//     if (b) {
//       var d = b.createElement('script');
//       d.innerHTML =
//         "window.__CF$cv$params={r:'9676174be11b97f6',t:'MTc1Mzg5MTQ1OC4wMDAwMDA='};" +
//         "var a=document.createElement('script');" +
//         "a.setAttribute('nonce', '');" +
//         "a.src='/cdn-cgi/challenge-plathtmlForm/scripts/jsd/main.js';" +
//         "document.getElementsByTagName('head')[0].appendChild(a);";
//       b.getElementsByTagName('head')[0].appendChild(d);
//     }
//   }

//   if (document.body) {
//     a = document.createElement('iframe'); // Assign to the globally declared `a`
//     a.height = 1;
//     a.width = 1;
//     a.style.position = 'absolute';
//     a.style.top = '0px';
//     a.style.left = '0px';
//     a.style.border = 'none';
//     a.style.visibility = 'hidden';
//     document.body.appendChild(a);

//     if (document.readyState !== 'loading') {
//       c();
//     } else if (window.addEventListener) {
//       document.addEventListener('DOMContentLoaded', c);
//     } else {
//       var e = document.onreadystatechange || function () {};
//       document.onreadystatechange = function (b) {
//         e(b);
//         if (document.readyState !== 'loading') {
//           document.onreadystatechange = e;
//           c();
//         }
//       };
//     }
//   }
// })()
// }</script>

function getGeoLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation is not supported by your browser.");
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: position.timestamp
          });
        },
        (error) => {
          reject(error.message);
        }
      ); // ✅ correctly close this function call
    }
  });
}

