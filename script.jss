
const VOICES = {
  friendly: {
    greet: a => `Hey ${a || 'there'},`,
    close: "Talk soon,",
    punch: "!",
    adj: ["easy", "simple", "quick"],
    verb: ["grab", "dive in", "check it out"]
  },

  professional: {
    greet: a => `Hi ${a || 'there'},`,
    close: "Best regards,",
    punch: ".",
    adj: ["effective", "reliable", "efficient"],
    verb: ["get started", "review the details", "take a look"]
  },

  bold: {
    greet: a => `${a || 'Hey'} —`,
    close: "Let's go,",
    punch: "!",
    adj: ["unstoppable", "game-changing", "huge"],
    verb: ["claim it now", "move fast", "don't wait"]
  },

  warm: {
    greet: a => `Hi ${a || 'friend'},`,
    close: "With gratitude,",
    punch: ".",
    adj: ["thoughtful", "meaningful", "genuine"],
    verb: ["take a moment", "settle in", "see for yourself"]
  }
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function fields() {
  return {
    type: document.getElementById('type').value,
    brand: document.getElementById('brand').value.trim() || 'your brand',
    audience: document.getElementById('audience').value.trim(),
    benefit: document.getElementById('benefit').value.trim() || 'a better way to get things done',
    cta: document.getElementById('cta').value.trim() || 'Get started',
    tone: document.getElementById('tone').value,
    urgency: document.getElementById('urgency').checked
  };
}

const TYPE_LABEL = {
  welcome: "Welcome / onboarding",
  cart: "Abandoned cart",
  winback: "Re-engagement",
  postpurchase: "Post-purchase",
  promo: "Promotional",
  newsletter: "Newsletter",
  event: "Event invite",
  trial: "Trial ending"
};

function buildBlueprint(f) {
  const v = VOICES[f.tone];
  const brand = f.brand;
  const benefit = f.benefit;
  const cta = f.cta;
  const aud = f.audience;

  const banks = {
    welcome: {
      subjects: [
        `Welcome to ${brand}${v.punch}`,
        `You're in — here's how to get ${benefit}`,
        `Let's get you set up with ${brand}`
      ],
      preheader: `A quick guide to ${benefit}, no fluff.`,
      hooks: [
        `${v.greet(aud)} welcome to ${brand}.`,
        `${v.greet(aud)} glad you're here.`
      ],
      body: [
        `You just joined ${brand}, and the fastest way to see value is to focus on one thing first: ${benefit}.`,
        `Most people who ${v.verb[0]} in the first week get the most out of ${brand} long-term. Here's where to start.`
      ],
      ctaHead: "Take the first step",
      ctaSub: "It takes about two minutes."
    },

    cart: {
      subjects: [
        "You left something behind",
        "Still thinking it over?",
        "Your cart is waiting"
      ],
      preheader: "Come back and finish up — it's still here.",
      hooks: [
        `${v.greet(aud)} noticed you didn't finish checking out.`,
        `${v.greet(aud)} your items are still saved.`
      ],
      body: [
        "We saved everything in your cart, so you can pick up right where you left off.",
        `If something got in the way, no problem — just come back whenever you're ready for ${benefit}.`
      ],
      ctaHead: "Finish checking out",
      ctaSub: "Your cart is saved and ready."
    },

    winback: {
      subjects: [
        `We miss you at ${brand}`,
        "It's been a while — here's what's new",
        `Come back to ${benefit}`
      ],
      preheader: "A lot has changed since your last visit.",
      hooks: [
        `${v.greet(aud)} it's been a minute since we've seen you.`,
        `${v.greet(aud)} we've made some changes since you were last here.`
      ],
      body: [
        `We've been working on making ${brand} better, especially around ${benefit}.`,
        "We'd love to have you back — no pressure, just an open door."
      ],
      ctaHead: "See what's new",
      ctaSub: "Jump back in whenever you're ready."
    },

    postpurchase: {
      subjects: [
        `Thanks for your order${v.punch}`,
        "Here's what happens next",
        `You're all set with ${brand}`
      ],
      preheader: "Order details and a few tips inside.",
      hooks: [
        `${v.greet(aud)} thanks for your order.`,
        `${v.greet(aud)} your order with ${brand} is confirmed.`
      ],
      body: [
        `We're getting everything ready. In the meantime, here's how to get the most out of ${benefit}.`,
        "If anything comes up, we're one reply away."
      ],
      ctaHead: "Track your order",
      ctaSub: "Updates land in your inbox automatically."
    },

    promo: {
      subjects: [
        `${cap(benefit)} — for a limited time`,
        "This one's worth opening",
        "A deal built for you"
      ],
      preheader: "Here's the offer, no catch.",
      hooks: [
        `${v.greet(aud)} we've got something for you.`,
        `${v.greet(aud)} this offer won't last.`
      ],
      body: [
        `Right now, ${brand} is offering ${benefit} — one of our best deals this season.`,
        `It's simple: ${v.verb[1]} and see if it's a fit.`
      ],
      ctaHead: "Claim the offer",
      ctaSub: "Available while supplies last."
    },

    newsletter: {
      subjects: [
        `What's new at ${brand} this week`,
        "Your roundup is here",
        "A few things worth your time"
      ],
      preheader: "Highlights, updates, and one thing to try.",
      hooks: [
        `${v.greet(aud)} here's what's been happening.`,
        `${v.greet(aud)} a short roundup for you.`
      ],
      body: [
        `Here's what stood out this week, plus one update related to ${benefit}.`,
        "As always, feel free to reply — we read every message."
      ],
      ctaHead: "Read the full roundup",
      ctaSub: "About a three-minute read."
    },

    event: {
      subjects: [
        "You're invited: join us",
        "Save your spot",
        `An event built around ${benefit}`
      ],
      preheader: "Details, timing, and how to RSVP.",
      hooks: [
        `${v.greet(aud)} we're hosting something we think you'll like.`,
        `${v.greet(aud)} you're invited to join us.`
      ],
      body: [
        `We're bringing together people interested in ${benefit} for a session hosted by ${brand}.`,
        "Spots are limited, so grab yours early."
      ],
      ctaHead: "Save your spot",
      ctaSub: "Takes less than a minute to RSVP."
    },

    trial: {
      subjects: [
        "Your trial ends soon",
        `Don't lose access to ${brand}`,
        "A few days left"
      ],
      preheader: "Here's how to keep everything you've set up.",
      hooks: [
        `${v.greet(aud)} your trial is wrapping up soon.`,
        `${v.greet(aud)} just a heads-up on your trial.`
      ],
      body: [
        `You've been using ${brand} to work toward ${benefit} — upgrading keeps all of that in place.`,
        "No surprises: here's exactly what changes when you upgrade."
      ],
      ctaHead: "Keep your access",
      ctaSub: "Upgrade takes under a minute."
    }
  };

  const b = banks[f.type];

  const ps = f.urgency
    ? pick([
        "This offer wraps up soon — worth acting on now.",
        "Spots or supply are limited, so don't wait too long.",
        "Once this window closes, it's closed."
      ])
    : null;

  return {
    typeLabel: TYPE_LABEL[f.type],
    subjects: b.subjects,
    preheader: b.preheader,
    hook: pick(b.hooks),
    body: b.body,
    ctaHead: b.ctaHead,
    ctaSub: b.ctaSub,
    ctaText: cta,
    ps: ps,
    closer: v.close,
    brand: brand
  };
}

function render(bp, f) {
  const tb = document.getElementById('titleblock');
  tb.style.display = 'grid';

  tb.innerHTML = `
    <div><span class="k">Type</span><span class="v">${bp.typeLabel}</span></div>
    <div><span class="k">Tone</span><span class="v">${cap(f.tone)}</span></div>
    <div><span class="k">Brand</span><span class="v">${bp.brand}</span></div>
    <div><span class="k">Rev</span><span class="v">${new Date().toLocaleDateString()}</span></div>
  `;

  const out = document.getElementById('output');

  out.innerHTML = `
    <div class="sections">

      <div class="sec subject">
        <div class="tag">Subject line options</div>
        <div class="body">
          ${bp.subjects.map((s, i) =>
            `<div class="opt"><span class="num">0${i + 1}</span>${s}</div>`
          ).join('')}
        </div>
      </div>

      <div class="sec">
        <div class="tag">Preheader</div>
        <div class="body">${bp.preheader}</div>
      </div>

      <div class="sec">
        <div class="tag">Opening hook</div>
        <div class="body">${bp.hook}</div>
      </div>

      <div class="sec">
        <div class="tag">Body</div>
        <div class="body">${bp.body.join('\n\n')}</div>
      </div>

      <div class="sec">
        <div class="tag">Call to action block</div>
        <div class="body">${bp.ctaHead} — ${bp.ctaSub}</div>
        <div class="cta-block">${bp.ctaText}</div>
      </div>

      ${bp.ps ? `
        <div class="sec">
          <div class="tag">Urgency line</div>
          <div class="body">${bp.ps}</div>
        </div>
      ` : ''}

      <div class="sec" style="border-left:none; padding-left:0;">
        <div class="body" style="color:var(--paper-dim);">
          ${bp.closer}<br>${bp.brand}
        </div>
      </div>

    </div>
  `;

  document.getElementById('actionsBar').style.display = 'flex';
}

let currentField = null;
let lastBlueprint = null;

function generate() {
  const f = fields();
  currentField = f;

  const bp = buildBlueprint(f);
  lastBlueprint = bp;

  render(bp, f);
}

function toPlainText(bp) {
  return [
    "SUBJECT LINE OPTIONS",
    ...bp.subjects.map((s, i) => `  ${i + 1}. ${s}`),
    "",
    "PREHEADER",
    `  ${bp.preheader}`,
    "",
    "OPENING HOOK",
    `  ${bp.hook}`,
    "",
    "BODY",
    `  ${bp.body.join('\n\n  ')}`,
    "",
    "CALL TO ACTION",
    `  ${bp.ctaHead} — ${bp.ctaSub}`,
    `  [ ${bp.ctaText} ]`,
    bp.ps ? `\nURGENCY LINE\n  ${bp.ps}` : '',
    "",
    `  ${bp.closer}`,
    `  ${bp.brand}`
  ].join('\n');
}

document.getElementById('genBtn').addEventListener('click', generate);

document.getElementById('rerollBtn').addEventListener('click', generate);

document.getElementById('copyBtn').addEventListener('click', async () => {
  if (!lastBlueprint) return;

  const text = toPlainText(lastBlueprint);

  try {
    await navigator.clipboard.writeText(text);

    const btn = document.getElementById('copyBtn');
    const original = btn.textContent;

    btn.textContent = 'Copied';

    setTimeout(() => {
      btn.textContent = original;
    }, 1200);

  } catch (error) {
    alert('Copy failed. Please use a secure browser connection.');
  }
});
