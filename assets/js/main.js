/* ===== EDIT ME: contact + testimonials ===== */
var WA = '918332828168';
var TESTIMONIALS = [
  // Remove sample:true and replace with real client quotes when available.
  { n: 'Client name', w: 'Wedding · Vijayawada', t: 'Replace this with a real review from a happy client.', sample: true },
  { n: 'Client name', w: 'Birthday · Nandigama', t: 'Replace this with a real review from a happy client.', sample: true },
  { n: 'Shop owner', w: 'Promo reel · Jaggayyapeta', t: 'Replace this with a real review from a happy client.', sample: true }
];
/* ======================================== */

var $ = function (s) { return document.querySelector(s); };
var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Studio ticker */
var mqEl = $('#mq');
if (mqEl) {
  var tickerText = 'WEDDINGS  /  BIRTHDAYS  /  FUNCTIONS  /  SHOP PROMOS  /  30-MIN REELS  /  ';
  mqEl.textContent = tickerText.repeat(4);
}

/* Honest client feedback rendering (only real reviews without sample:true) */
var tmEl = $('#tm');
var reviewsWrap = $('#reviews-wrap');
if (tmEl) {
  var realReviews = TESTIMONIALS.filter(function (x) { return !x.sample; });
  if (realReviews.length) {
    if (reviewsWrap) reviewsWrap.hidden = false;
    tmEl.className = 'tm-grid';
    tmEl.innerHTML = realReviews.map(function (x) {
      return '<blockquote class="q"><p>“' + x.t + '”</p><footer><b>' + x.n + '</b><br><small>' + x.w + '</small></footer></blockquote>';
    }).join('');
  } else if (reviewsWrap) {
    reviewsWrap.hidden = true;
  }
}

/* Gentle staggered entrance & scroll reveals when motion is allowed */
if (window.gsap && !calm) {
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
  gsap.from('.hero-copy .eyebrow, .hero-copy h1, .hero-copy .lead, .hero-copy .cta, .spec-strip > div', {
    y: 18,
    opacity: 0,
    duration: 0.55,
    stagger: 0.06,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
  gsap.from('.viewfinder', {
    y: 22,
    opacity: 0,
    scale: 0.97,
    duration: 0.65,
    delay: 0.14,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  if (window.ScrollTrigger) {
    ['.service-grid .service-item', '.reels .ph', '.price .pc', '.pic-frame, .about-copy', '.hire-info, .booking-form'].forEach(function (sel) {
      gsap.from(sel, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sel,
          start: 'top 88%',
          once: true
        }
      });
    });
  }
}

/* Reel playback on visibility + accessible button sound toggle */
document.querySelectorAll('.ph .v').forEach(function (box) {
  var video = box.querySelector('video');
  var btn = box.querySelector('.reel-btn');
  var label = box.querySelector('.reel-sound');
  if (!video || !btn || !label) return;

  if (!calm && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        video.play().catch(function () {});
      } else {
        video.pause();
      }
    }, { threshold: 0.5 }).observe(video);
  }

  btn.addEventListener('click', function () {
    video.muted = !video.muted;
    var unmuted = !video.muted;
    btn.setAttribute('aria-pressed', String(unmuted));
    label.textContent = unmuted ? 'Sound on' : 'Sound off';
    if (video.paused) {
      video.play().catch(function () {});
    }
  });
});

/* 3D Cinema Camera (Three.js) in Navy, Cream & Amber */
(function () {
  var host = $('#cam');
  if (!host || !window.THREE) return;
  try {
    var W = host.clientWidth || 400;
    var H = host.clientHeight || 360;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 100);
    camera.position.set(0, 0.35, 8.8);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H);
    host.appendChild(renderer.domElement);

    var mat = function (c, m, r) {
      return new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
    };
    var rig = new THREE.Group();
    var add = function (geo, material, x, y, z, rx) {
      var mesh = new THREE.Mesh(geo, material);
      mesh.position.set(x, y, z);
      if (rx) mesh.rotation.x = rx;
      rig.add(mesh);
      return mesh;
    };

    // Matte navy body + cream & amber machined details
    add(new THREE.BoxGeometry(3.2, 1.9, 1.3), mat(0x0B274A, 0.55, 0.42), 0, 0, 0);
    add(new THREE.BoxGeometry(1.2, 0.5, 1.1), mat(0x133663, 0.5, 0.38), -0.2, 1.15, 0);
    add(new THREE.BoxGeometry(0.6, 0.3, 0.5), mat(0xE7D7BA, 0.7, 0.3), 1.0, 1.05, 0);
    add(new THREE.BoxGeometry(0.5, 0.2, 0.1), mat(0xF38C2B, 0.4, 0.35), -1.2, 0.6, 0.66);

    // Barrel + warm cream & amber aperture rings
    add(new THREE.CylinderGeometry(0.95, 1.05, 0.9, 48), mat(0x071A33, 0.75, 0.3), 0, 0, 1.05, Math.PI / 2);
    add(new THREE.TorusGeometry(0.98, 0.065, 16, 60), mat(0xF38C2B, 0.8, 0.22), 0, 0, 1.52);
    add(new THREE.TorusGeometry(0.65, 0.045, 16, 50), mat(0xE7D7BA, 0.85, 0.2), 0, 0, 1.5);

    var lens = add(
      new THREE.SphereGeometry(0.62, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x1A4B84,
        metalness: 0.25,
        roughness: 0.08,
        clearcoat: 1,
        emissive: 0x071A33,
        emissiveIntensity: 0.6
      }),
      0, 0, 1.35
    );
    lens.scale.z = 0.45;

    // Tally light in amber
    var rec = add(new THREE.SphereGeometry(0.085, 16, 16), new THREE.MeshBasicMaterial({ color: 0xF38C2B }), 1.3, 0.7, 0.66);

    rig.rotation.x = 0.12;
    rig.rotation.y = -0.28;
    scene.add(rig);
    scene.add(new THREE.AmbientLight(0xE7D7BA, 0.65));

    [
      [0xF38C2B, -5, 4, 5, 1.4],
      [0xE7D7BA, 5, 2, 5, 1.2],
      [0x4A78B8, 0, -4, -3, 0.9]
    ].forEach(function (l) {
      var light = new THREE.PointLight(l[0], l[3], 40);
      light.position.set(l[1], l[2], l[4]);
      scene.add(light);
    });

    var mx = 0;
    var my = 0;
    if (!calm) {
      addEventListener('mousemove', function (e) {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      });
    }

    addEventListener('resize', function () {
      W = host.clientWidth;
      H = host.clientHeight;
      if (!W || !H) return;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    });

    if (calm) {
      renderer.render(scene, camera);
    } else {
      var t = 0;
      (function loop() {
        t += 0.014;
        rig.rotation.y += ((mx * 1.3 + Math.sin(t) * 0.28) - rig.rotation.y) * 0.05;
        rig.rotation.x += ((0.12 + my * 0.4) - rig.rotation.x) * 0.05;
        rig.position.y = Math.sin(t * 1.4) * 0.12;
        rec.visible = Math.sin(t * 3.5) > -0.3;
        renderer.render(scene, camera);
        requestAnimationFrame(loop);
      })();
    }
  } catch (e) {
    host.style.display = 'none';
  }
})();

/* Package buttons + WhatsApp booking form */
document.querySelectorAll('[data-pk]').forEach(function (a) {
  a.addEventListener('click', function () {
    var sel = $('#pk');
    if (sel) sel.value = a.dataset.pk;
  });
});

var hireForm = $('#hf');
if (hireForm) {
  hireForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var v = function (n) { return (f.elements[n] && f.elements[n].value) || '-'; };
    var message =
      'Hi Boni! I would like to book a shoot.\n' +
      'Name: ' + v('n') + '\n' +
      'Phone: ' + v('p') + '\n' +
      'Type: ' + v('t') + '\n' +
      'Package: ' + v('k') + '\n' +
      'Date: ' + v('d') + '\n' +
      'Location: ' + v('l') + '\n' +
      'Notes: ' + v('m');
    open('https://wa.me/' + WA + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });
}

/* Rule-based assistant (no external API) */
var KB = [
  [/price|cost|rate|charge|rs|₹|offer|799|1499|how much/, 'The launch offer is ₹799 for shoot and reel editing for the first 10 customers. After that, the standard rate is ₹1,499.'],
  [/deliver|time|fast|30|minute|when/, 'Boni shoots, edits, and delivers your reel in about 30 minutes.'],
  [/area|where|location|town|city|travel|vijayawada|kodad|nandigama|machilipatnam|jaggayyapeta/, 'Boni covers Jaggayyapeta, Kodad, Machilipatnam, Vijayawada, and Nandigama.'],
  [/wedding|birthday|function|event|promo|shop|place|reel|service|shoot|edit/, 'Boni shoots weddings, birthdays, functions, shop and venue promo videos, and vertical reel edits.'],
  [/contact|call|phone|number|mail|email|insta/, 'Phone: 8332828168. Email: bhuvix26@gmail.com. Instagram: @bnovix.'],
  [/book|hire|available|date|slot/, 'Fill out the booking form in the Hire me section and it will open WhatsApp with your details ready to send.'],
  [/hi|hello|hey|hii/, 'Hi there. Ask about pricing, 30-minute delivery, towns covered, or booking a shoot.']
];

var QR = ['Pricing', 'Delivery time', 'Towns', 'Services', 'Book now'];
var cbMessages = $('#cbm');
var cbWindow = $('#cbw');
var cbToggle = $('#cbt');
var cbClose = $('#cbx');
var cbQuick = $('#cbq');
var cbForm = $('#cbf');
var cbInput = $('#cbi');

function say(text, fromUser) {
  if (!cbMessages) return;
  var div = document.createElement('div');
  div.className = 'm' + (fromUser ? ' u' : '');
  div.textContent = text;
  cbMessages.appendChild(div);
  cbMessages.scrollTop = cbMessages.scrollHeight;
}

function ask(query) {
  say(query, true);
  var answer = null;
  KB.some(function (pair) {
    if (pair[0].test(query.toLowerCase())) {
      answer = pair[1];
      return true;
    }
    return false;
  });

  setTimeout(function () {
    say(answer || 'I do not have that answer here. Message Boni directly on WhatsApp and she will reply soon.');
    if (!answer && cbMessages) {
      var link = document.createElement('a');
      link.className = 'm';
      link.href = 'https://wa.me/' + WA;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open WhatsApp';
      cbMessages.appendChild(link);
      cbMessages.scrollTop = cbMessages.scrollHeight;
    }
  }, 250);
}

function setChatOpen(open) {
  if (!cbWindow || !cbToggle) return;
  cbWindow.classList.toggle('on', open);
  cbToggle.setAttribute('aria-expanded', String(open));
  if (open && cbInput) {
    cbInput.focus();
  }
}

if (cbQuick) {
  cbQuick.innerHTML = QR.map(function (q) {
    return '<button type="button">' + q + '</button>';
  }).join('');
  cbQuick.addEventListener('click', function (e) {
    if (e.target.tagName === 'BUTTON') {
      var q = e.target.textContent;
      ask(q === 'Book now' ? 'book' : (q === 'Towns' ? 'areas' : q));
    }
  });
}

if (cbForm && cbInput) {
  cbForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (cbInput.value.trim()) {
      ask(cbInput.value.trim());
    }
    cbInput.value = '';
  });
}

if (cbToggle && cbWindow) {
  cbToggle.addEventListener('click', function () {
    setChatOpen(!cbWindow.classList.contains('on'));
  });
}

if (cbClose) {
  cbClose.addEventListener('click', function () {
    setChatOpen(false);
    if (cbToggle) cbToggle.focus();
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && cbWindow && cbWindow.classList.contains('on')) {
    setChatOpen(false);
    if (cbToggle) cbToggle.focus();
  }
});

say('Hi, I am the Bnovix assistant. Ask about pricing, delivery time, towns, or booking.');
