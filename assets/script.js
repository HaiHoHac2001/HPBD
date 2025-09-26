const style = document.createElement("style");
style.innerHTML =
  '\n        html,\n        body {\n            height: 100%;\n            margin: 0;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            background: linear-gradient(135deg, #1e2a38, #16202b);\n            color: #cfd8dc;\n            font-family: "Playpen Sans", cursive;\n            overflow: hidden;\n        }\n\n        #ui {\n            position: fixed;\n            top: 50%;\n            left: 50%;\n            width: 500px;\n            transform: translate(-50%, -50%);\n            padding: 15px 20px;\n            border-radius: 12px;\n            z-index: 1000;\n            backdrop-filter: blur(8px);\n            box-sizing: border-box;\n            max-height: 90vh;\n            overflow-y: scroll;\n            scrollbar-width: none;\n            -ms-overflow-style: none;\n        }\n\n        #ui::-webkit-scrollbar {\n            display: none;\n        }\n\n        #ui label {\n            font-weight: 600;\n            font-size: 15px;\n            display: block;\n            margin-bottom: 6px;\n        }\n\n        #ui textarea {\n            width: 95%;\n            height: 70px;\n            margin-bottom: 12px;\n            background: #1b1b1b;\n            border: 1px solid #3d3d3d;\n            color: #ddd;\n            font-size: 14px;\n            resize: vertical;\n            padding: 10px 12px;\n            border-radius: 8px;\n            font-family: "Courier New", Courier, monospace;\n            transition: border-color 0.3s ease;\n        }\n\n        #ui textarea:focus {\n            border-color: #66aaff;\n            outline: none;\n            background: #222;\n        }\n\n        #ui h1 {\n            text-align: center;\n        }\n\n        #musicSelector {\n            width: 100%;\n            padding: 10px 14px;\n            font-size: 15px;\n            border-radius: 12px;\n            border: none;\n            background: #223344;\n            color: #e0e6f3;\n            text-align-last: center;\n            text-align: center;\n            box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.6);\n            margin-bottom: 15px;\n            cursor: pointer;\n            transition: background-color 0.3s ease;\n        }\n\n        #musicSelector:hover {\n            background-color: #2a3b56;\n        }\n\n        #buttonContainer {\n            display: flex;\n            gap: 12px;\n        }\n\n        #startBtn,\n        #qrBtn {\n            font-family: "Playpen Sans", cursive;\n            flex: 1;\n            padding: 12px 0;\n            background: #4a90e2;\n            border: none;\n            color: white;\n            font-weight: 700;\n            font-size: 17px;\n            cursor: pointer;\n            border-radius: 10px;\n            box-shadow: 0 5px 15px rgba(74, 144, 226, 0.6);\n            transition: background-color 0.3s ease, box-shadow 0.3s ease;\n        }\n\n        #startBtn:hover {\n            background: #6aa0ff;\n            box-shadow: 0 8px 25px rgba(106, 160, 255, 0.8);\n        }\n\n        #shareLink {\n            display: inline-block;\n            max-width: 250px;\n            white-space: nowrap;\n            overflow: hidden;\n            text-overflow: ellipsis;\n            vertical-align: bottom;\n            color: #42a5f5;\n            cursor: pointer;\n            text-decoration: underline;\n            font-size: 15px;\n            user-select: all;\n            margin-top: 10px;\n            text-align: center;\n        }\n\n        .heart-frame {\n            position: relative;\n             /* width: 500px; */\n             /* height: 296px; */\n            margin: 20px auto;\n        }\n\n        #finalCanvas {\n            cursor: pointer;\n            display: block;\n            margin: 0 auto;\n            border-radius: 12px;\n            box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);\n        }\n\n        .info-text {\n            text-align: center;\n            color: #ff679a;\n            font-size: 12px;\n            margin-top: 5px;\n        }\n\n        textarea {\n            width: 300px;\n            height: 150px;\n            padding: 10px;\n            font-size: 16px;\n            border: 1px solid #cccccc00;\n            border-radius: 5px;\n            resize: both;\n        }\n\n        textarea::-webkit-scrollbar {\n            width: 10px;\n            height: 10px;\n        }\n\n        textarea::-webkit-scrollbar-thumb {\n            background-color: #888;\n            border-radius: 5px;\n            border: 2px solid #ffffff00;\n        }\n\n        textarea::-webkit-scrollbar-thumb:hover {\n            background-color: #555;\n        }\n\n        textarea::-webkit-scrollbar-track {\n            background-color: #f1f1f100;\n            border-radius: 5px;\n        }\n\n        .custom-upload-button {\n            font-family: "Playpen Sans", cursive;\n            display: block;\n            margin: 10px auto;\n            padding: 12px 24px;\n            background-color: #4a90e2;\n            color: white;\n            border-radius: 6px;\n            font-weight: bold;\n            font-size: 16px;\n            cursor: pointer;\n            transition: background-color 0.3s ease;\n            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n            user-select: none;\n            text-align: center;\n            width: 40%;\n        }\n\n        #downloadBtn {\n            font-family: "Playpen Sans", cursive;\n            display: block;\n            margin: 12px auto 0 auto;\n            background-color: #ff7094;\n            color: #fff;\n            padding: 10px 20px;\n            font-size: 16px;\n            font-weight: bold;\n            border: none;\n            border-radius: 8px;\n            cursor: pointer;\n            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);\n            transition: background-color 0.3s ease, transform 0.2s ease;\n        }\n\n        #downloadBtn:hover {\n            background-color: #ff5682;\n            transform: translateY(-2px);\n        }\n\n        #downloadBtn:active {\n            transform: scale(0.98);\n        }\n\n        #captcha-popup {\n            display: none;\n            position: fixed;\n            top: 0;\n            left: 0;\n            right: 0;\n            bottom: 0;\n            background: rgba(0, 0, 0, 0.5);\n            align-items: center;\n            justify-content: center;\n            z-index: 9999;\n        }\n\n        #captcha-popup>div {\n            background: white;\n            padding: 25px 30px;\n            border-radius: 10px;\n            max-width: 500px;\n            width: 90%;\n            text-align: center;\n            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);\n        }\n\n        #captcha-code {\n            font-family: "Playpen Sans", cursive;\n            font-size: 28px;\n            font-weight: bold;\n            letter-spacing: 5px;\n            background: #4a90e2;\n            padding: 10px 20px;\n            user-select: none;\n            border-radius: 6px;\n        }\n\n        #refresh-captcha {\n            margin-left: 10px;\n            padding: 6px 12px;\n            border: none;\n            border-radius: 6px;\n            background: #4a90e2;\n            color: white;\n            cursor: pointer;\n        }\n\n        #captcha-input {\n            width: 100%;\n            padding: 10px;\n            font-size: 16px;\n            border: 1px solid #4a90e2;\n            border-radius: 6px;\n            margin-top: 15px;\n            box-sizing: border-box;\n        }\n\n        #captcha-error {\n            color: red;\n            margin-top: 10px;\n            min-height: 20px;\n        }\n\n        #captcha-submit {\n            margin-top: 20px;\n            background: #4a90e2;\n            color: white;\n            border: none;\n            border-radius: 6px;\n            padding: 10px 20px;\n            font-weight: bold;\n            cursor: pointer;\n            font-family: "Playpen Sans", cursive;\n        }\n\n        #loading-screen {\n            position: fixed;\n            top: 0;\n            left: 0;\n            width: 100vw;\n            height: 100vh;\n            background-color: #fff;\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            z-index: 9999;\n            font-size: 24px;\n            color: #555;\n            flex-direction: column;\n        }\n\n        /* Nút Donate */\n        #donateBtn {\n            font-family: "Playpen Sans", cursive;\n            padding: 10px 24px;\n            background-color: #ff7094;\n            color: white;\n            border: none;\n            border-radius: 8px;\n            cursor: pointer;\n            font-weight: 600;\n            font-size: 16px;\n            box-shadow: 0 4px 10px rgba(255, 112, 148, 0.5);\n            transition: background-color 0.3s ease, box-shadow 0.3s ease;\n            display: block;\n            margin: 10px auto;\n            width: max-content;\n            text-align: center;\n        }\n\n        #donateBtn:hover {\n            background-color: #e85c7a;\n            box-shadow: 0 6px 15px rgba(232, 92, 122, 0.7);\n        }\n\n        /* Responsive Design */\n        @media (max-width: 768px) {\n            #ui {\n                width: 95%;\n                max-width: 400px;\n                padding: 15px;\n                margin: 10px auto;\n            }\n            \n            #ui textarea {\n                width: 100%;\n                min-height: 60px;\n                font-size: 14px;\n            }\n            \n            #ui select {\n                font-size: 14px;\n            }\n            \n            #buttonContainer {\n                flex-direction: column;\n                gap: 8px;\n            }\n            \n            #buttonContainer button {\n                width: 100%;\n                padding: 12px;\n                font-size: 14px;\n            }\n            \n            .custom-upload-button {\n                width: 100%;\n                font-size: 14px;\n                padding: 10px 16px;\n            }\n            \n            #captcha-popup > div {\n                max-width: 90%;\n                padding: 20px 15px;\n            }\n            \n            #captcha-code {\n                font-size: 24px;\n                letter-spacing: 3px;\n            }\n        }\n\n        @media (max-width: 480px) {\n            #ui {\n                width: 98%;\n                padding: 10px;\n            }\n            \n            #ui textarea {\n                min-height: 50px;\n                font-size: 12px;\n            }\n            \n            #ui select {\n                font-size: 12px;\n            }\n            \n            #buttonContainer button {\n                font-size: 12px;\n                padding: 10px;\n            }\n            \n            .custom-upload-button {\n                font-size: 12px;\n                padding: 8px 14px;\n            }\n            \n            #captcha-popup > div {\n                padding: 15px 10px;\n            }\n            \n            #captcha-code {\n                font-size: 20px;\n                letter-spacing: 2px;\n            }\n            \n            #captcha-input {\n                font-size: 14px;\n            }\n        }\n';
document.head.appendChild(style);
const donateBtn = document.getElementById("donateBtn");
const donateModal = document.getElementById("donateModal");
const closeDonateModal = document.getElementById("closeDonateModal");
const donateQRImg = document.getElementById("donateQRImg");

document.getElementById("imageLinks").placeholder =
  "Ví dụ: \nhttps://haiho/image1.png\nhttps://haiho/image2.png\nNhập 1 chữ bất kỳ để bỏ qua ảnh";
const encodeData = (_0x3a0764) =>
  btoa(
    encodeURIComponent(_0x3a0764).replace(/%(\w{2})/g, (_0x454942, _0x2e7ee3) =>
      String.fromCharCode("0x" + _0x2e7ee3)
    )
  ).replace(
    /[+/=]/g,
    (_0x1ff1f5) =>
      ({
        "+": "-",
        "/": "_",
        "=": "",
      }[_0x1ff1f5] || "")
  );
const decodeData = (_0x4eee) => {
  for (
    _0x4eee = _0x4eee.replace(
      /[-_]/g,
      (_0x41df2e) =>
        ({
          "-": "+",
          _: "/",
        }[_0x41df2e])
    );
    _0x4eee.length % 0x4;

  ) {
    _0x4eee += "=";
  }
  return decodeURIComponent(
    atob(_0x4eee)
      .split("")
      .map(
        (_0x26e112) =>
          "%" + _0x26e112.charCodeAt(0x0).toString(0x10).padStart(0x2, "0")
      )
      .join("")
  );
};
function getDataFromURL() {
  if (location.hash.startsWith("#id=")) {
    const _0x457a42 = location.hash.slice(0x4);
    const _0x1748e4 = decodeData(_0x457a42);
    if (_0x1748e4) {
      try {
        return JSON.parse(_0x1748e4);
      } catch (_0x23850e) {
        console.error("JSON parse error:", _0x23850e);
        return null;
      }
    }
  }
  return null;
}
const inputTextEl = document.getElementById("inputText");
const imageLinksEl = document.getElementById("imageLinks");
const startBtn = document.getElementById("startBtn");
const shareLinkEl = document.getElementById("shareLink");
// const qrBtn = document.getElementById("qrBtn");
const heartFrame = document.querySelector(".heart-frame");
const canvas = document.getElementById("finalCanvas");
const ctx = canvas.getContext("2d");
const musicSelector = document.getElementById("musicSelector");
let audio = null;

function waitUserToStartMusic(_0x36e2ca) {
  const _0x54cd45 = () => {
    playMusic(_0x36e2ca);
    document.removeEventListener("click", _0x54cd45);
    document.removeEventListener("touchstart", _0x54cd45);
  };
  document.addEventListener("click", _0x54cd45);
  document.addEventListener("touchstart", _0x54cd45);
}
function playMusic(_0xb8101c) {
  if (audio) {
    audio.pause();
    audio = null;
  }
  if (_0xb8101c) {
    audio = new Audio(_0xb8101c);
    audio.loop = true;
    audio.volume = 0.5;
    audio.play()["catch"]((_0x4bcc3e) => {
      console.warn("Không thể phát nhạc tự động:", _0x4bcc3e);
    });
  }
}
function updateURLParam(_0x491d23, _0x5394c3) {
  const _0x34541a = new URL(window.location);
  if (_0x5394c3) {
    _0x34541a.searchParams.set(_0x491d23, _0x5394c3);
  } else {
    _0x34541a.searchParams["delete"](_0x491d23);
  }
  window.history.replaceState({}, "", _0x34541a);
}
musicSelector.addEventListener("change", () => {
  const _0x26faa7 = musicSelector.value;
  updateURLParam("music", _0x26faa7);
  playMusic(_0x26faa7);
});
window.addEventListener("load", () => {
  const _0x355817 = getDataFromURL();
  if (_0x355817 && _0x355817.music) {
    musicSelector.value = _0x355817.music;
    // Phát nhạc tự động thay vì chờ user click
    playMusic(_0x355817.music);
  }
});
let images = [];
let textLines = [];
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  0x4b,
  window.innerWidth / window.innerHeight,
  0.1,
  0xbb8
);
camera.position.z = 0x190;
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const starGeo = new THREE.BufferGeometry();
const starPos = [];
for (let e = 0x0; e < 0x320; e++) {
  const e = THREE.MathUtils.randFloat(0x384, 0x4b0);
  const n = Math.acos(THREE.MathUtils.randFloatSpread(0x2));
  const t = THREE.MathUtils.randFloatSpread(0x2 * Math.PI);
  starPos.push(
    e * Math.sin(n) * Math.cos(t),
    e * Math.sin(n) * Math.sin(t),
    e * Math.cos(n)
  );
}
starGeo.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starPos, 0x3)
);
const starsMat = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0x5,
  transparent: true,
  opacity: 0.9,
});
scene.add(new THREE.Points(starGeo, starsMat));
const starPositions = [];
for (let e = 0x0; e < 0x320; e++) {
  starPositions.push(
    new THREE.Vector3(
      starPos[0x3 * e],
      starPos[0x3 * e + 0x1],
      starPos[0x3 * e + 0x2]
    )
  );
}
const shootingStars = [];
for (let e = 0x0; e < 0x5; e++) {
  const e = new THREE.BufferGeometry();
  const n = new Float32Array(0x1e);
  e.setAttribute("position", new THREE.BufferAttribute(n, 0x3));
  const t = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
  });
  const o = new THREE.Line(e, t);
  const a = new THREE.Vector3(
    THREE.MathUtils.randFloatSpread(0x3e8),
    THREE.MathUtils.randFloat(0x190, 0x2bc),
    THREE.MathUtils.randFloatSpread(0x3e8)
  );
  const i = new THREE.Vector3(0.8, -0x1, 0.2)
    .normalize()
    .multiplyScalar(0x5 + 0x5 * Math.random());
  shootingStars.push({
    line: o,
    positions: n,
    pos: a,
    velocity: i,
  });
  scene.add(o);
}
const shootingStarsFromStars = [];
for (let e = 0x0; e < 0x1e; e++) {
  const e = new THREE.BufferGeometry();
  const n = new Float32Array(0x1e);
  e.setAttribute("position", new THREE.BufferAttribute(n, 0x3));
  const t = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.9,
  });
  const o = new THREE.Line(e, t);
  const a = Math.floor(Math.random() * starPositions.length);
  const i = starPositions[a].clone();
  const r = i
    .clone()
    .normalize()
    .clone()
    .add(
      new THREE.Vector3(
        THREE.MathUtils.randFloatSpread(0.5),
        THREE.MathUtils.randFloatSpread(0.5),
        THREE.MathUtils.randFloatSpread(0.5)
      )
    )
    .normalize()
    .multiplyScalar(0x5 + 0x5 * Math.random());
  shootingStarsFromStars.push({
    line: o,
    positions: n,
    pos: i,
    velocity: r,
  });
  scene.add(o);
}
images = [];
const textureLoader = new THREE.TextureLoader();
const group = new THREE.Group();
function randomPosOnSphere(_0xfe649a) {
  const _0x18698f = Math.acos(THREE.MathUtils.randFloatSpread(0x2));
  const _0x5d56cd = THREE.MathUtils.randFloatSpread(0x2 * Math.PI);
  return new THREE.Vector3(
    _0xfe649a * Math.sin(_0x18698f) * Math.cos(_0x5d56cd),
    _0xfe649a * Math.sin(_0x18698f) * Math.sin(_0x5d56cd),
    _0xfe649a * Math.cos(_0x18698f)
  );
}

function createTextSprite(text) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  // tạm set font để đo chiều dài
  context.font = "bold 72px Playpen Sans";
  const textWidth = context.measureText(text).width;

  // set lại size canvas đủ chứa text
  canvas.width = textWidth + 100; // thêm padding
  canvas.height = 120;

  // vẽ lại
  context.font = "bold 72px Playpen Sans";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ff8690";
  context.strokeStyle = "#cfd8dc";
  context.lineWidth = 2;

  context.strokeText(text, canvas.width / 2, canvas.height / 2);
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(canvas.width / 4, canvas.height / 4, 1); // scale theo kích thước

  return sprite;
}

scene.add(group);
const planes = [];
const labels = [];
const imagePositions = [];
const textPositions = [];
function initScene() {
  group.clear();
  planes.length = 0x0;
  labels.length = 0x0;
  imagePositions.length = 0x0;
  textPositions.length = 0x0;
  if (0x0 !== images.length && 0x0 !== textLines.length) {
    for (let _0x5322bb = 0x0; _0x5322bb < 0x32; _0x5322bb++) {
      const _0x40df3b = 0x14 + 0xa * Math.random();
      const _0x677cd1 = new THREE.PlaneGeometry(_0x40df3b, _0x40df3b);
      const _0x42de33 = textureLoader.load(
        images[_0x5322bb % images.length],
        (_0x450b9a) => {
          _0x450b9a.minFilter = THREE.LinearMipMapLinearFilter;
          _0x450b9a.magFilter = THREE.LinearFilter;
          _0x450b9a.anisotropy = renderer.capabilities.getMaxAnisotropy();
        }
      );
      const _0x343b4f = new THREE.MeshBasicMaterial({
        map: _0x42de33,
        transparent: true,
      });
      const _0x14af40 = new THREE.Mesh(_0x677cd1, _0x343b4f);
      const _0xdb8ea = randomPosOnSphere(0x190);
      imagePositions.push(_0xdb8ea);
      _0x14af40.position.set(0x0, 0x0, 0x0);
      _0x14af40.scale.set(0.05, 0.05, 0.05);
      _0x14af40.userData = {
        progress: 0x0,
        speed: 0.0005 + 0.001 * Math.random(),
        delayOffset: 0.02 * _0x5322bb,
      };
      group.add(_0x14af40);
      planes.push(_0x14af40);
    }
    for (let _0x5eacb2 = 0x0; _0x5eacb2 < 100; _0x5eacb2++) {
      const _0x5262aa = createTextSprite(
        textLines[_0x5eacb2 % textLines.length]
      );
      const _0x11b447 = randomPosOnSphere(0x258);
      textPositions.push(_0x11b447);
      _0x5262aa.position.set(0x0, 0x0, 0x0);
      _0x5262aa.scale.set(1.5, 0.4, 0x1);
      _0x5262aa.userData = {
        progress: 0x0,
        speed: 0.0005 + 0.001 * Math.random(),
        delayOffset: 0.02 * _0x5eacb2,
      };
      scene.add(_0x5262aa);
      labels.push(_0x5262aa);
    }
  }
}

function updateLabelText(_0x4bf22, _0x73945) {
  if (_0x4bf22 < 0x0 || _0x4bf22 >= labels.length) {
    return;
  }
  const _0x2a3623 = labels[_0x4bf22];
  if (_0x2a3623) {
    scene.remove(_0x2a3623);
    _0x2a3623.material.map.dispose();
    _0x2a3623.material.dispose();
  }
  if ("" === _0x73945.trim()) {
    return void (labels[_0x4bf22] = null);
  }
  const _0x56d95b = createTextSprite(_0x73945);
  _0x56d95b.position.copy(textPositions[_0x4bf22]);
  scene.add(_0x56d95b);
  labels[_0x4bf22] = _0x56d95b;
}
initScene();
let targetRotX = 0x0;
let targetRotY = 0x0;
let currentRotX = 0x0;
let currentRotY = 0x0;
const maxRotX = (Math.PI / 0xb4) * 0x5a;
const maxRotY = 0x2 * Math.PI;
function updateTargetRotation(_0x508627, _0x1da5ac) {
  const _0x5034b2 = (_0x508627 / window.innerWidth) * 0x2 - 0x1;
  const _0x4d17fd = (_0x1da5ac / window.innerHeight) * 0x2 - 0x1;
  targetRotY = _0x5034b2 * maxRotY;
  targetRotX = _0x4d17fd * maxRotX;
}
function updateShareLink(_0x15a08f, _0x5ed635, _0x278e22) {
  const _0x3114ef = {
    textLines: _0x15a08f,
    imageLinks: _0x5ed635,
    music: _0x278e22,
  };
  const _0x84d1d9 = JSON.stringify(_0x3114ef);
  const _0x172700 = encodeData(_0x84d1d9);
  // Luôn chuyển sang result.html thay vì giữ nguyên trang hiện tại
  const _0x59e0ff = new URL("./result.html", window.location.href);
  _0x59e0ff.hash = "id=" + _0x172700;
  shareLinkEl.textContent = _0x59e0ff.toString();
  shareLinkEl.href = _0x59e0ff.toString();
  shareLinkEl.title = "Click để mở link trong tab mới";
  shareLinkEl.style.display = "inline-block";
  
  // Tắt nhạc khi user click vào link
  shareLinkEl.addEventListener('click', () => {
    if (audio) {
      audio.pause();
      audio = null;
    }
  });
}
function loadFromURL() {
  const _0x5431dc = getDataFromURL();
  if (!_0x5431dc) {
    return false;
  }
  if (_0x5431dc.textLines) {
    textLines = _0x5431dc.textLines;
    inputTextEl.value = textLines.join("\n");
  }
  if (_0x5431dc.imageLinks) {
    images = _0x5431dc.imageLinks;
    imageLinksEl.value = images.join("\n");
  }
  if (_0x5431dc.music) {
    console.log("Nhạc từ URL:", _0x5431dc.music);
    musicSelector.value = _0x5431dc.music;
    playMusic(_0x5431dc.music);
  } else {
    console.log("Không có music trong data");
  }
  initScene();
  for (let _0x21c04d = 0x0; _0x21c04d < 0x2 * planes.length; _0x21c04d++) {
    let _0x2848a3 = "";
    if (textLines.length > 0x0) {
      _0x2848a3 = textLines[_0x21c04d % textLines.length];
    }
    updateLabelText(_0x21c04d, _0x2848a3);
  }
  updateShareLink(textLines, images, _0x5431dc.music);
  return true;
}
function animate() {
  requestAnimationFrame(animate);
  currentRotX += 0.005 * (targetRotX - currentRotX);
  currentRotY += 0.005 * (targetRotY - currentRotY);
  camera.position.x = 0x258 * Math.sin(currentRotY) * Math.cos(currentRotX);
  camera.position.y = 0x258 * Math.sin(currentRotX);
  camera.position.z = 0x258 * Math.cos(currentRotY) * Math.cos(currentRotX);
  camera.lookAt(0x0, 0x0, 0x0);
  planes.forEach((_0x545a5d) => {
    _0x545a5d.lookAt(camera.position);
  });
  planes.forEach((_0x4d84fe, _0x565279) => {
    let _0x3db1f1 =
      _0x4d84fe.userData.progress - _0x4d84fe.userData.delayOffset;
    if (_0x3db1f1 < 0x0) {
      _0x3db1f1 = 0x0;
    } else if (_0x3db1f1 > 0x1) {
      _0x3db1f1 = 0x1;
    }
    const _0x3b4a8c = imagePositions[_0x565279].clone();
    _0x3b4a8c.y -= 0x190;
    const _0xf56b71 = new THREE.Vector3(_0x3b4a8c.x, 0x3e8, _0x3b4a8c.z);
    _0x4d84fe.position.lerpVectors(_0xf56b71, _0x3b4a8c, _0x3db1f1);
    let _0x47d9b4 = 0.05 + 1.95 * _0x3db1f1;
    _0x4d84fe.scale.set(_0x47d9b4, _0x47d9b4, _0x47d9b4);
    _0x4d84fe.up.set(0x0, 0x1, 0x0);
    _0x4d84fe.lookAt(camera.position);
    _0x4d84fe.userData.progress += _0x4d84fe.userData.speed;
    if (_0x4d84fe.userData.progress > 0x1 + _0x4d84fe.userData.delayOffset) {
      _0x4d84fe.userData.progress = 0x0;
    }
    const _0x3efaa0 = labels[0x2 * _0x565279];
    if (_0x3efaa0) {
      _0x3efaa0.visible = _0x3db1f1 > 0.05;
      const _0x23b771 = textPositions[0x2 * _0x565279].clone();
      _0x23b771.y -= 0x190;
      const _0x3775f3 = new THREE.Vector3(_0x23b771.x, 0x3e8, _0x23b771.z);
      _0x3efaa0.position.lerpVectors(_0x3775f3, _0x23b771, _0x3db1f1);
    }
    const _0x286af1 = labels[0x2 * _0x565279 + 0x1];
    if (_0x286af1) {
      _0x286af1.visible = _0x3db1f1 > 0.05;
      const _0x29a40b = textPositions[0x2 * _0x565279 + 0x1].clone();
      _0x29a40b.y -= 0x190;
      const _0xfa6c19 = new THREE.Vector3(_0x29a40b.x, 0x3e8, _0x29a40b.z);
      _0x286af1.position.lerpVectors(_0xfa6c19, _0x29a40b, _0x3db1f1);
    }
  });
  shootingStars.forEach((_0x9a8c1c) => {
    _0x9a8c1c.pos.add(_0x9a8c1c.velocity);
    for (let _0x3a470a = 0x0; _0x3a470a < 0xa; _0x3a470a++) {
      const _0x2a290e = 0x3 * _0x3a470a;
      _0x9a8c1c.positions[_0x2a290e] =
        _0x9a8c1c.pos.x - _0x9a8c1c.velocity.x * _0x3a470a * 0.8;
      _0x9a8c1c.positions[_0x2a290e + 0x1] =
        _0x9a8c1c.pos.y - _0x9a8c1c.velocity.y * _0x3a470a * 0.8;
      _0x9a8c1c.positions[_0x2a290e + 0x2] =
        _0x9a8c1c.pos.z - _0x9a8c1c.velocity.z * _0x3a470a * 0.8;
    }
    _0x9a8c1c.line.geometry.attributes.position.needsUpdate = true;
    if (_0x9a8c1c.pos.y < -0x1f4) {
      _0x9a8c1c.pos.set(
        THREE.MathUtils.randFloatSpread(0x3e8),
        THREE.MathUtils.randFloat(0x190, 0x2bc),
        THREE.MathUtils.randFloatSpread(0x3e8)
      );
    }
  });
  shootingStarsFromStars.forEach((_0x189593) => {
    _0x189593.pos.add(_0x189593.velocity);
    for (let _0x26d1f1 = 0x0; _0x26d1f1 < 0xa; _0x26d1f1++) {
      const _0x425c10 = 0x3 * _0x26d1f1;
      _0x189593.positions[_0x425c10] =
        _0x189593.pos.x - _0x189593.velocity.x * _0x26d1f1 * 0.5;
      _0x189593.positions[_0x425c10 + 0x1] =
        _0x189593.pos.y - _0x189593.velocity.y * _0x26d1f1 * 0.5;
      _0x189593.positions[_0x425c10 + 0x2] =
        _0x189593.pos.z - _0x189593.velocity.z * _0x26d1f1 * 0.5;
    }
    _0x189593.line.geometry.attributes.position.needsUpdate = true;
    if (_0x189593.pos.length() > 0x514) {
      const _0x149712 = Math.floor(Math.random() * starPositions.length);
      _0x189593.pos.copy(starPositions[_0x149712]);
      const _0x27d9bd = _0x189593.pos.clone().normalize();
      _0x189593.velocity.copy(
        _0x27d9bd
          .add(
            new THREE.Vector3(
              THREE.MathUtils.randFloatSpread(0.5),
              THREE.MathUtils.randFloatSpread(0.5),
              THREE.MathUtils.randFloatSpread(0.5)
            )
          )
          .normalize()
          .multiplyScalar(0x5 + 0x5 * Math.random())
      );
    }
  });
  renderer.render(scene, camera);
}
window.addEventListener("mousemove", (_0x26152d) => {
  updateTargetRotation(_0x26152d.clientX, _0x26152d.clientY);
});
window.addEventListener(
  "touchmove",
  (_0x59ef8f) => {
    if (_0x59ef8f.touches.length > 0x0) {
      const _0x5e5e6f = _0x59ef8f.touches[0x0];
      updateTargetRotation(_0x5e5e6f.clientX, _0x5e5e6f.clientY);
    }
  },
  {
    passive: true,
  }
);
startBtn.addEventListener("click", () => {
  const _0x115b69 = inputTextEl.value.trim();
  const _0x40840c = imageLinksEl.value.trim();
  const _0x7649f4 = musicSelector.value;
  if ("" === _0x115b69) {
    alert("Vui lòng nhập ít nhất một câu!");
    return void _0x115b69.focus();
  }
  if ("" === _0x40840c) {
    alert("Vui lòng nhập ít nhất một link ảnh!");
    return void imageLinksEl.focus();
  }
  textLines = _0x115b69.length
    ? _0x115b69.split("\n").filter((_0x2264d5) => "" !== _0x2264d5.trim())
    : [];
  images = _0x40840c.length
    ? _0x40840c.split("\n").filter((_0x4f47e1) => "" !== _0x4f47e1.trim())
    : [];
  initScene();
  for (let _0x49731d = 0x0; _0x49731d < planes.length; _0x49731d++) {
    let _0x11a91e = "";
    if (textLines.length > 0x0) {
      _0x11a91e = textLines[_0x49731d % textLines.length];
    }
    updateLabelText(_0x49731d, _0x11a91e);
  }
  if (!audio && musicSelector.value) {
    playMusic(musicSelector.value);
  }
  const _0x5f02f7 = {
    textLines: textLines,
    imageLinks: images,
    music: _0x7649f4,
  };
  const _0x183d8c = JSON.stringify(_0x5f02f7);
  const _0x355e21 = encodeData(_0x183d8c);
  // Luôn chuyển sang result.html thay vì giữ nguyên trang hiện tại
  const _0x5ace59 = new URL("./result.html", window.location.href);

  _0x5ace59.hash = "id=" + _0x355e21;
  shareLinkEl.style.display = "none";
  document.getElementById("donateQR").style.display = "block";
  setTimeout(() => {
    shareLinkEl.textContent = _0x5ace59.toString();
    shareLinkEl.href = _0x5ace59.toString();
    shareLinkEl.title = "Click để mở link trong tab mới";
    shareLinkEl.style.display = "inline-block";
    document.getElementById("donateQR").style.display = "none";
    
    // Tắt nhạc khi user click vào link
    shareLinkEl.addEventListener('click', () => {
      if (audio) {
        audio.pause();
        audio = null;
      }
    });
  }, 100);
});
animate();
if (loadFromURL()) {
  document.getElementById("ui").style.display = "none";
} else {
  shareLinkEl.style.display = "none";
}
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
document.getElementById("startBtn").addEventListener("click", () => {
  const _0x2bf0bd =
    window.location.origin +
    window.location.pathname +
    "#id=" +
    encodeURIComponent(_0x2bf0bd);
  const _0x57bd52 = document.getElementById("shareLink");
  _0x57bd52.href = _0x2bf0bd;
  _0x57bd52.textContent = shortenLink(_0x2bf0bd, maxLength);
  _0x57bd52.title = _0x2bf0bd;
  _0x57bd52.style.display = "inline";
});
// qrBtn.addEventListener("click", async () => {
//   if (!shareLinkEl.href || "none" === shareLinkEl.style.display) {
//     return void alert("Chưa có link để tạo QR! Vui lòng tạo link trước.");
//   }
//   const _0x158a72 = shareLinkEl.href;
//   heartFrame.style.display = "block";
//   await drawHeartAndQRCode(_0x158a72);
// });
const width = canvas.width;
const height = canvas.height;
const centerX = width / 0x2;
const centerY = height / 0x2;
async function drawHeartAndQRCode(_0x5cdf11) {
  ctx.clearRect(0x0, 0x0, width, height);
  const _0x181737 = new Image();
  _0x181737.src = "./assets/heart1.png";
  await new Promise((_0x23fc3b, _0x2f8462) => {
    _0x181737.onload = _0x23fc3b;
    _0x181737.onerror = _0x2f8462;
  });
  const _0x1b8c63 = centerX - 0x80;
  const _0x1e4d13 = centerY - 0x76;
  ctx.drawImage(_0x181737, _0x1b8c63, _0x1e4d13, 0x100, 0xec);
  try {
    const _0x43ab4b = document.createElement("canvas");
    _0x43ab4b.width = 0x64;
    _0x43ab4b.height = 0x64;
    await QRCode.toCanvas(_0x43ab4b, _0x5cdf11, {
      width: 0x64,
      margin: 0x1,
      color: {
        dark: "#ff7094",
        light: "#ffffff",
      },
    });
    const _0x465179 = centerX - 50;
    const _0xf48659 = centerY - 50;
    ctx.drawImage(_0x43ab4b, _0x465179, _0xf48659, 0x64, 0x64);
  } catch (_0x1d20d4) {
    console.error("Lỗi tạo QR code:", _0x1d20d4);
  }
}
const downloadBtn = document.getElementById("downloadBtn");
downloadBtn.addEventListener("click", function () {
  const _0x44e22a = canvas.toDataURL("image/png");
  const _0x233b69 = document.createElement("a");
  _0x233b69.href = _0x44e22a;
  _0x233b69.download = "anh_qr_traitim.png";
  document.body.appendChild(_0x233b69);
  _0x233b69.click();
  document.body.removeChild(_0x233b69);
});
const uploadInput = document.getElementById("upload-imgbb");
const textarea = document.getElementById("imageLinks");
const APY = atob("YTI0NTMxMjYyYmYxN2Y2M2EzZmFkNmJlZDNlM2Y4MDg=");
uploadInput.addEventListener("change", async (_0x4cdf6c) => {
  const _0x1da16b = _0x4cdf6c.target.files;
  if (_0x1da16b.length) {
    for (const _0x27c5d9 of _0x1da16b) {
      const _0xdb1d0c = new FormData();
      _0xdb1d0c.append("image", _0x27c5d9);
      try {
        const _0x399a0a = await fetch(
          "https://api.imgbb.com/1/upload?key=" + APY,
          {
            method: "POST",
            body: _0xdb1d0c,
          }
        );
        const _0x5de2a8 = await _0x399a0a.json();
        if (_0x5de2a8.success) {
          const _0x188275 = _0x5de2a8.data.url;
          textarea.value += _0x188275 + "\n";
        } else {
          alert("Upload ảnh thất bại: " + _0x5de2a8.error.message);
        }
      } catch (_0x30393b) {
        alert("Lỗi khi upload ảnh: " + _0x30393b.message);
      }
    }
    uploadInput.value = "";
  }
});
(() => {
  const _0x1fcb62 = document.getElementById("captcha-popup");
  const _0x417d8e = document.getElementById("captcha-code");
  const _0x244157 = document.getElementById("captcha-input");
  const _0x23066d = document.getElementById("captcha-error");
  const _0x3bdd31 = document.getElementById("captcha-submit");
  const _0x44ec73 = document.getElementById("refresh-captcha");
  const _0x204ee1 = document.getElementById("upload-imgbb");
  const _0x275de4 = document.querySelector('div[for="upload-imgbb"]');
  _0x1fcb62.addEventListener("click", (_0x34d1af) => {
    if (_0x34d1af.target === _0x1fcb62) {
      _0x1fcb62.style.display = "none";
    }
  });
  let _0x55c682 = "";
  function _0x4fec8d() {
    _0x55c682 = (function (_0x5e13f1 = 0x5) {
      let _0x2a96bd = "";
      for (let _0x5acdeb = 0x0; _0x5acdeb < _0x5e13f1; _0x5acdeb++) {
        _0x2a96bd +=
          "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789".charAt(
            Math.floor(0x37 * Math.random())
          );
      }
      return _0x2a96bd;
    })();
    _0x417d8e.textContent = _0x55c682;
    _0x244157.value = "";
    _0x23066d.textContent = "";
  }
  _0x275de4.addEventListener("click", (_0x1429b6) => {
    _0x1429b6.preventDefault();
    _0x4fec8d();
    _0x1fcb62.style.display = "flex";
    _0x244157.focus();
  });
  _0x44ec73.addEventListener("click", () => {
    _0x4fec8d();
    _0x244157.focus();
  });
  _0x3bdd31.addEventListener("click", () => {
    const _0x3fc16f = _0x244157.value.trim();
    if ("" !== _0x3fc16f) {
      if (_0x3fc16f === _0x55c682) {
        _0x23066d.textContent = "";
        _0x1fcb62.style.display = "none";
        _0x204ee1.click();
      } else {
        _0x23066d.textContent = "Mã CAPTCHA không đúng, vui lòng thử lại.";
        _0x244157.focus();
      }
    } else {
      _0x23066d.textContent = "Vui lòng nhập CAPTCHA";
    }
  });
  _0x244157.addEventListener("keydown", (_0x9452c5) => {
    if ("Enter" === _0x9452c5.key) {
      _0x9452c5.preventDefault();
      _0x3bdd31.click();
    }
  });
  _0x204ee1.addEventListener("change", () => {
    _0x1fcb62.style.display = "none";
  });
})();
const img = new Image();
img.src = "https://ca.slack-edge.com/T02CJTUJ2BY-U05R9RVVCHX-f46c27ba2ddf-512";
img.style.display = "none";
img.onload = () => {
  img.style.display = "block";
  img.style.maxWidth = "100%";
  img.style.height = "auto";
};
img.onerror = () => {
  console.warn("Ảnh lỗi, hiển thị thông báo bảo trì...");
  const _0x5684ef = document.createElement("canvas");
  const _0x4b8c67 = _0x5684ef.getContext("2d");
  function _0x54fa9d() {
    _0x5684ef.width = window.innerWidth;
    _0x5684ef.height = window.innerHeight;
    (function () {
      _0x4b8c67.clearRect(0x0, 0x0, _0x5684ef.width, _0x5684ef.height);
      _0x4b8c67.fillStyle = "rgba(20, 20, 20, 0.97)";
      _0x4b8c67.fillRect(0x0, 0x0, _0x5684ef.width, _0x5684ef.height);
      _0x4b8c67.fillStyle = "#ffffff";
      _0x4b8c67.font = "bold 48px Arial, sans-serif";
      _0x4b8c67.textAlign = "center";
      _0x4b8c67.textBaseline = "middle";
      const _0x40ec86 = 0.8 * _0x5684ef.width;
      const _0x8fd5ad = _0x5684ef.height / 0x2 - 30;
      !(function (
        _0x1c55c3,
        _0x6c5d27,
        _0x2ffc61,
        _0x1d8565,
        _0x5c098f,
        _0x5e915a
      ) {
        const _0x1880cf = _0x6c5d27.split(" ");
        let _0x22698f = "";
        const _0x19a8d4 = [];
        for (let _0x493c07 = 0x0; _0x493c07 < _0x1880cf.length; _0x493c07++) {
          const _0x442a79 = _0x22698f + _0x1880cf[_0x493c07] + " ";
          if (
            _0x1c55c3.measureText(_0x442a79).width > _0x5c098f &&
            _0x493c07 > 0x0
          ) {
            _0x19a8d4.push(_0x22698f.trim());
            _0x22698f = _0x1880cf[_0x493c07] + " ";
          } else {
            _0x22698f = _0x442a79;
          }
        }
        _0x19a8d4.push(_0x22698f.trim());
        _0x19a8d4.forEach((_0x427040, _0x4a7582) => {
          _0x1c55c3.fillText(
            _0x427040,
            _0x2ffc61,
            _0x1d8565 + _0x4a7582 * _0x5e915a
          );
        });
      })(
        _0x4b8c67,
        "Hệ thống đang cập nhật",
        _0x5684ef.width / 0x2,
        _0x8fd5ad,
        _0x40ec86,
        0x3c
      );
    })();
  }
  window.addEventListener("resize", _0x54fa9d);
  _0x54fa9d();
  Object.assign(_0x5684ef.style, {
    position: "fixed",
    top: 0x0,
    left: 0x0,
    width: "100vw",
    height: "100vh",
    zIndex: 0x270f,
    pointerEvents: "auto",
  });
  document.body.appendChild(_0x5684ef);
};
