// Page content for gymshan.com. Each page returns { path, title, description, body, ... }.
// Photos are Pexels images served from the Pexels CDN; swap them for Gymshan's own photos when available.

const IMG = (id, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const PHOTO = { hero: 3763702, kids: 6572659, adults: 3763708, cali: 4803707, hybrid: 16966332, manifesto: 3755835, events: 6572615 };

function programPage(d) {
  return (ctx) => {
    const { contactSection, postCards, faqHtml, faqSchema, posts, SITE } = ctx;
    const related = posts.filter(p => d.related.includes(p.slug));
    return {
      path: d.path, title: d.title, description: d.description, priority: '0.9', preload: IMG(d.img, 1400),
      crumbs: [[d.path, d.crumb]],
      schema: [
        { '@type': 'Service', name: d.serviceName, serviceType: d.serviceType, description: d.description, provider: { '@id': SITE.url + '/#organization' }, areaServed: { '@type': 'Country', name: 'Sri Lanka' }, url: SITE.url + d.path },
        faqSchema(d.faqs),
      ],
      body: `
    <section class="page-hero">
      <div class="hero-image" role="img" aria-label="${d.imgAlt}" style="background-image:url('${IMG(d.img, 1400)}')"></div>
      <div class="hero-shade"></div>
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>${d.crumb}</li></ol>
        <h1>${d.h1}</h1>
        <p class="lead">${d.lead}</p>
        <div class="hero-actions"><a class="button button-blue enquiry-link" data-program="${d.select}" href="#contact">Book a first session <span>↘</span></a><a class="button button-ghost" href="#faq">Common questions</a></div>
      </div>
    </section>

    <section class="content-section section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> ${d.eyebrow}</p><h2>${d.introHeading}</h2></div>
        <div class="prose">${d.intro}</div>
      </div>
      <div class="feature-grid">${d.features.map(([t, x], i) => `<div class="feature"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>
    </section>

    <section class="content-section alt section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> HOW YOU PROGRESS</p><h2>${d.levelsHeading}</h2></div>
        <div class="prose">${d.levelsIntro}
          <ul class="level-list">${d.levels.map(([t, x]) => `<li><strong>${t}</strong><span>${x}</span></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="content-section section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> ${d.extraEyebrow}</p><h2>${d.extraHeading}</h2></div>
        <div class="prose">${d.extra}</div>
      </div>
    </section>

    <section class="content-section alt section-pad" id="faq">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> FAQ</p><h2>${d.crumb.toUpperCase()}<br><span>QUESTIONS.</span></h2></div>
        <div>${faqHtml(d.faqs)}</div>
      </div>
    </section>

    ${related.length ? `<section class="content-section section-pad"><p class="eyebrow"><span class="eyebrow-line"></span> FROM THE BLOG</p><h2 class="title">READ BEFORE<br><span>YOUR FIRST SESSION.</span></h2>${postCards(related)}</section>` : ''}

    ${contactSection({ select: d.select, heading: d.ctaHeading })}`,
    };
  };
}

const home = ({ contactSection, postCards, posts }) => ({
  path: '/', title: 'Gymnastics, Calisthenics & Hybrid Training in Sri Lanka | Gymshan', ogTitle: 'Gymshan — Gymnastics, Calisthenics & Hybrid Training in Sri Lanka',
  description: 'Gymshan offers kids’ and adult gymnastics classes, calisthenics and hybrid athlete training in Sri Lanka. Coached, progressive sessions for every level. Enquire on WhatsApp.',
  priority: '1.0', preload: IMG(PHOTO.hero, 1400),
  body: `
    <section class="hero" id="home">
      <div class="hero-image" role="img" aria-label="Athlete training gymnastics strength in a performance gym"></div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <h1 class="eyebrow hero-h1"><span class="eyebrow-line"></span> GYMNASTICS, CALISTHENICS &amp; HYBRID TRAINING IN SRI LANKA</h1>
        <p class="hero-title">MOVE WITH<br><span>INTENT.</span></p>
        <p class="hero-copy">Gymnastics for kids and adults, calisthenics and hybrid athlete training. Build strength. Master movement. Find your next level.</p>
        <div class="hero-actions">
          <a class="button button-blue" href="#programs">Explore programs <span>↘</span></a>
          <a class="button button-ghost" href="/contact/">Book a first session</a>
        </div>
        <div class="hero-footnote"><span>01 — 04</span><span>GYMNASTICS · CALISTHENICS · PERFORMANCE</span></div>
      </div>
      <div class="hero-side-label">GEARS AND HIGH PERFORMANCE</div>
    </section>

    <section class="intro section-pad">
      <div class="section-index">01 / THE GYMSHAN IDEA</div>
      <div class="intro-main">
        <h2>Not just a place to train.<br><span>A standard to rise to.</span></h2>
        <p>Gymshan brings together coaching, movement, competition and gear. We build the skills and strength behind better performance — from a child’s first <a href="/gymnastics/"><strong>gymnastics class</strong></a> to an adult learning a handstand for the first time, a <a href="/calisthenics/"><strong>calisthenics</strong></a> athlete chasing a muscle-up, or a <a href="/hybrid-training/"><strong>hybrid athlete</strong></a> preparing for their next race in Sri Lanka.</p>
      </div>
      <div class="intro-mark" aria-hidden="true">G<span>/</span></div>
    </section>

    <section class="programs section-pad" id="programs">
      <div class="section-heading">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> FIND YOUR PROGRAM</p><h2>TRAIN FOR<br><span>WHAT'S NEXT.</span></h2></div>
        <p class="heading-note">Every program has a purpose.<br>Every session moves you forward.</p>
      </div>
      <div class="program-grid">
        <article class="program-card program-kids">
          <div class="card-image"></div><div class="card-number">01</div>
          <div class="card-content"><p class="card-tag">FOUNDATION / SKILL</p><h3>Kids’<br>Gymnastics</h3><p>Build coordination, confidence, body awareness and movement skills in a structured, supportive environment.</p><a class="text-link" href="/gymnastics/">Kids’ gymnastics classes <span>↗</span></a></div>
        </article>
        <article class="program-card program-adults">
          <div class="card-image"></div><div class="card-number">02</div>
          <div class="card-content"><p class="card-tag">STRENGTH / CONTROL</p><h3>Adult<br>Gymnastics</h3><p>Learn the fundamentals, develop strength and mobility, and progress toward skills at your own pace.</p><a class="text-link" href="/adult-gymnastics/">Adult gymnastics classes <span>↗</span></a></div>
        </article>
        <article class="program-card program-calisthenics">
          <div class="card-image"></div><div class="card-number">03</div>
          <div class="card-content"><p class="card-tag">BODYWEIGHT / MASTERY</p><h3>Calisthenics</h3><p>Develop relative strength, control and bodyweight skills through progressive, intentional training.</p><a class="text-link" href="/calisthenics/">Calisthenics training <span>↗</span></a></div>
        </article>
        <article class="program-card program-hybrid">
          <div class="card-image"></div><div class="card-number">04</div>
          <div class="card-content"><p class="card-tag">STRENGTH / ENGINE</p><h3>Hybrid<br>Athlete</h3><p>Bring strength and conditioning together to build a more complete, capable and resilient athlete.</p><a class="text-link" href="/hybrid-training/">Hybrid training program <span>↗</span></a></div>
        </article>
      </div>
      <div class="program-bottom"><span>NOT SURE WHERE TO START?</span><a class="text-link" href="/contact/">Talk to our team <span>↗</span></a></div>
    </section>

    <section class="manifesto">
      <div class="manifesto-image"></div><div class="manifesto-overlay"></div>
      <div class="manifesto-content"><p class="eyebrow"><span class="eyebrow-line"></span> THE GYMSHAN STANDARD</p><h2>SKILL IS BUILT.<br><span>PERFORMANCE IS EARNED.</span></h2><p>Good training is more than hard work. It is a process — learn the movement, build the capacity, measure the progress, repeat with purpose.</p><a class="button button-light" href="/about/">Our approach <span>↘</span></a></div>
      <div class="manifesto-coordinates">MOVEMENT / STRENGTH / CAPACITY</div>
    </section>

    <section class="content-section section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> TRAINING IN SRI LANKA</p><h2>ONE STANDARD.<br><span>FOUR WAYS IN.</span></h2></div>
        <div class="prose">
          <p>Whether you are a parent looking for <strong>gymnastics classes for your child in Sri Lanka</strong>, an adult who always wanted to learn a cartwheel, or an athlete who wants to be strong <em>and</em> fit, Gymshan gives you a coached, step-by-step path.</p>
          <p><strong><a href="/gymnastics/">Kids’ gymnastics</a></strong> builds the movement foundations — rolling, balancing, jumping, landing and supporting body weight — that carry into every sport. <strong><a href="/adult-gymnastics/">Adult gymnastics</a></strong> is for beginners and returning gymnasts who want strength, flexibility and real skills. <strong><a href="/calisthenics/">Calisthenics</a></strong> develops pulling, pushing and core strength through bodyweight progressions toward skills like the muscle-up, L-sit and handstand. And <strong><a href="/hybrid-training/">hybrid training</a></strong> blends strength work with running and conditioning so you can lift, run and compete in Sri Lanka’s heat.</p>
          <p>Every program starts where you are. No experience is needed — just a willingness to show up and progress.</p>
        </div>
      </div>
    </section>

    <section class="events section-pad" id="events">
      <div class="section-heading">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> MORE THAN TRAINING</p><h2>SHOW UP.<br><span>TEST YOURSELF.</span></h2></div>
        <p class="heading-note">Challenges, competitions and community experiences designed to bring people together through movement.</p>
      </div>
      <div class="event-feature">
        <div class="event-photo"></div>
        <div class="event-info"><p class="card-tag">GYMSHAN / EVENTS</p><h3>Make your<br>next move count.</h3><p>From skill challenges to future competitions, Gymshan events create a place to test progress, meet the community and celebrate the work behind performance.</p><div class="event-status"><span class="status-dot"></span> UPCOMING EVENTS ANNOUNCED HERE</div><a class="button button-blue" href="/events/">See events <span>↗</span></a></div>
      </div>
    </section>

    <section class="gear section-pad" id="gear">
      <div class="gear-copy"><p class="eyebrow"><span class="eyebrow-line"></span> THE GEAR YOU TRAIN IN</p><h2>GEAR THAT<br><span>EARNS ITS PLACE.</span></h2><p>Gymshan performance t-shirts, training shorts and socks — lightweight, breathable and made for movement in a tropical climate.</p><a class="button button-dark" href="/gear/">Explore Gymshan Gear <span>↗</span></a><p class="gear-note">APPAREL / ACCESSORIES / EQUIPMENT</p></div>
      <div class="gear-visual">
        <div class="gear-photo gear-photo-one" role="img" aria-label="Gymshan sportswear catalogue: performance t-shirts, shorts and socks"></div><div class="gear-photo gear-photo-two"></div>
        <div class="gear-stamp"><span>G</span><small>GEAR<br>FOR<br>PERFORMANCE</small></div>
      </div>
    </section>

    <section class="content-section alt section-pad">
      <div class="section-heading" style="margin-bottom:0"><div><p class="eyebrow"><span class="eyebrow-line"></span> THE GYMSHAN BLOG</p><h2 style="color:var(--ink)">LEARN.<br><span>THEN TRAIN.</span></h2></div><a class="text-link" href="/blog/">All articles <span>↗</span></a></div>
      ${postCards(posts.slice(0, 3))}
    </section>

    <section class="about section-pad" id="about">
      <div class="section-index">02 / OUR APPROACH</div>
      <div class="about-content"><p class="eyebrow"><span class="eyebrow-line"></span> INTENTION OVER NOISE</p><h2>MOVE BETTER.<br>GET STRONGER.<br><span>KEEP PROGRESSING.</span></h2><div class="about-bottom"><p>We believe high performance starts with strong foundations. We combine thoughtful coaching, progressive training and a culture that values consistency — whether you’re learning your first skill or preparing for your next challenge.</p><a class="text-link" href="/about/">About Gymshan <span>↗</span></a></div></div>
    </section>

    ${contactSection()}`,
});

const kids = programPage({
  path: '/gymnastics/', crumb: 'Gymnastics', select: 'Kids’ Gymnastics',
  title: 'Gymnastics Classes for Kids in Sri Lanka | Gymshan',
  description: 'Kids’ gymnastics classes in Sri Lanka that build coordination, strength, flexibility and confidence. Coached, progressive sessions for beginners and juniors. Enquire today.',
  serviceName: 'Kids’ gymnastics classes', serviceType: 'Gymnastics classes for children',
  img: PHOTO.kids, imgAlt: 'Young gymnast practising a gymnastics skill',
  h1: 'Gymnastics classes<br><span>for kids in Sri Lanka</span>',
  lead: 'Coordination, confidence and strength — built one skill at a time. Our kids’ gymnastics program gives children the movement foundations that carry into every sport.',
  eyebrow: 'KIDS’ GYMNASTICS', introHeading: 'THE FOUNDATION<br><span>FOR EVERY SPORT.</span>',
  intro: `<p>Gymnastics is one of the best things a child can learn. It teaches children how to control their own bodies — how to balance, roll, jump, land safely, hang, swing and support their own weight. Those abilities show up later in cricket, rugby, football, swimming, athletics, dance and martial arts.</p>
  <p>At Gymshan, kids’ gymnastics classes are structured and progressive. Each session has a warm-up, skill stations, strength and flexibility work, and a fun finish. Children learn skills in a logical order, so every new skill is built on one they already own — which keeps training safe and keeps them motivated.</p>
  <p>No experience is needed. Whether your child is naturally energetic, a little shy, or already doing another sport, we’ll help them find the right starting point.</p>`,
  features: [
    ['Coordination & balance', 'Body awareness, spatial awareness and balance that make every other sport easier to learn.'],
    ['Strength & flexibility', 'Age-appropriate bodyweight strength and mobility — no weights required, just their own body.'],
    ['Confidence & focus', 'Children set small goals, practise, and achieve them. That habit of earned progress builds real confidence.'],
    ['Safe falling & landing', 'Learning to fall, roll and land correctly is a life skill that reduces the risk of injury in play and sport.'],
    ['Core gymnastics skills', 'Forward and backward rolls, cartwheels, handstands, bridges, jumps and balances, taught step by step.'],
    ['Fun & friendship', 'Gymnastics is social. Kids train alongside others, cheer each other on and enjoy moving together.'],
  ],
  levelsHeading: 'SKILL BY SKILL.<br><span>LEVEL BY LEVEL.</span>',
  levelsIntro: '<p>Children move through clear stages so parents can see progress and kids always have a next goal to work toward.</p>',
  levels: [
    ['Foundation', 'Fundamental movement: running, jumping, landing, rolling, crawling patterns, simple balances and body shapes (tuck, pike, straddle, hollow).'],
    ['Developing', 'Cartwheels, bridges, handstand progressions against the wall, backward rolls and more controlled balances, with growing strength and flexibility.'],
    ['Skill', 'Linking skills into short sequences, round-offs, freestanding handstand work and stronger conditioning, with a pathway toward events and challenges.'],
  ],
  extraEyebrow: 'FOR PARENTS', extraHeading: 'WHAT TO KNOW<br><span>BEFORE CLASS.</span>',
  extra: `<h3>What should my child wear?</h3><p>Fitted sportswear such as a t-shirt and shorts or leggings, so coaches can see body positions clearly. Gymnastics is usually done barefoot. Long hair should be tied back and jewellery removed.</p>
  <h3>What should they bring?</h3><p>A water bottle — especially important in Sri Lanka’s heat and humidity — and a small towel. A light snack for afterwards is a good idea for younger children.</p>
  <h3>How often should they train?</h3><p>One or two sessions a week is a great start for most children. Consistency matters more than volume. We’re happy to advise based on your child’s age, other sports and goals.</p>
  <p>Want to learn more first? Read our <a href="/blog/kids-gymnastics-sri-lanka-parents-guide/">parents’ guide to kids’ gymnastics in Sri Lanka</a>.</p>`,
  faqs: [
    ['What age can my child start gymnastics?', 'Many children start foundation gymnastics in early primary-school years, and it is never too late to begin as a child or teenager. Message us with your child’s age and we’ll recommend the right group.'],
    ['Does my child need any experience?', 'No. Our kids’ gymnastics classes start from the fundamentals. Coaches assess each child in the first session and set appropriate goals.'],
    ['Is gymnastics safe for children?', 'Gymnastics taught progressively — with good warm-ups, correct technique, appropriate matting and skills introduced in the right order — is a safe and very beneficial sport. Learning how to fall and land well also reduces injury risk in everyday play.'],
    ['Will gymnastics help my child in other sports?', 'Yes. Gymnastics develops balance, coordination, core strength, flexibility and body awareness, which transfer to almost every sport, from cricket and football to swimming and martial arts.'],
    ['Can my child compete?', 'As children progress, we create opportunities to test their skills through Gymshan challenges and events. Ask us about current events and pathways.'],
    ['What are the class times and fees?', 'Class times and fees can change by term, so please send us a quick WhatsApp message and we’ll share the current schedule and pricing.'],
  ],
  related: ['kids-gymnastics-sri-lanka-parents-guide', 'gymnastics-vs-calisthenics', 'adult-gymnastics-sri-lanka-beginners-guide'],
  ctaHeading: 'BOOK A FIRST<br><span>GYMNASTICS CLASS.</span>',
});

const adults = programPage({
  path: '/adult-gymnastics/', crumb: 'Adult Gymnastics', select: 'Adults’ Gymnastics',
  title: 'Adult Gymnastics Classes in Sri Lanka | Beginners Welcome | Gymshan',
  description: 'Adult gymnastics classes in Sri Lanka for complete beginners and returning gymnasts. Learn handstands, cartwheels and real skills while building strength and mobility.',
  serviceName: 'Adult gymnastics classes', serviceType: 'Gymnastics classes for adults',
  img: PHOTO.adults, imgAlt: 'Adult athlete training gymnastics strength and control',
  h1: 'Adult gymnastics<br><span>in Sri Lanka</span>',
  lead: 'It’s not too late. Learn handstands, cartwheels and real gymnastics skills as an adult — while building the strength, flexibility and control most gyms never train.',
  eyebrow: 'ADULT GYMNASTICS', introHeading: 'NEVER DID GYMNASTICS?<br><span>PERFECT.</span>',
  intro: `<p>Most adults never got the chance to do gymnastics as children — or stopped years ago. Adult gymnastics at Gymshan is built for exactly those people. You don’t need to be flexible, young or already fit. You need to be curious and consistent.</p>
  <p>Sessions combine skill practice with the strength and mobility that make skills possible. You’ll work on body shapes, handstand progressions, rolls, cartwheels and bridges, alongside conditioning for your shoulders, core, wrists and hips. Every skill is broken into steps, so you always know what you’re working toward and why.</p>
  <p>The result is a different kind of fitness: strength you can control, flexibility you can use, and the satisfaction of learning skills you didn’t think were possible.</p>`,
  features: [
    ['Complete beginners', 'Never done a cartwheel? You’ll start from the fundamentals with clear progressions and plenty of support.'],
    ['Returning gymnasts', 'Did gymnastics as a kid? Rebuild your basics safely, then get back to the skills you remember.'],
    ['Athletes & movers', 'Dancers, climbers, martial artists, CrossFit and calisthenics athletes who want better body control, mobility and skill.'],
    ['Handstands', 'Wall drills, alignment, balance and shoulder strength on a structured path toward a freestanding handstand.'],
    ['Mobility that lasts', 'Active flexibility for splits, bridges and pike — trained gradually and safely, at your own pace.'],
    ['Strength for life', 'Core, shoulder and wrist strength that protects your joints and carries over to daily life and other sports.'],
  ],
  levelsHeading: 'START WHERE<br><span>YOU ARE.</span>',
  levelsIntro: '<p>There’s no audition. In your first session we’ll look at how you move and suggest a starting point. From there, progress is steady and measurable.</p>',
  levels: [
    ['Beginner', 'Body shapes (hollow, arch, tuck, pike), rolls, wall handstand drills, bridge preparation, basic balances, and building wrist, shoulder and core strength.'],
    ['Intermediate', 'Cartwheels and round-off preparation, kick-up to handstand, bridge from standing (with progressions), and deeper active flexibility.'],
    ['Advanced', 'Freestanding handstands, linked skills and short routines, and work toward walkovers and more advanced floor skills.'],
  ],
  extraEyebrow: 'WHY ADULTS LOVE IT', extraHeading: 'FITNESS WITH<br><span>A PURPOSE.</span>',
  extra: `<p>Most workouts measure how tired you get. Adult gymnastics measures what you can <strong>do</strong>. A first unassisted handstand, a clean cartwheel or a full bridge is a milestone you’ll remember — and the strength and mobility you build along the way make everyday life feel easier.</p>
  <p>It’s also a brilliant complement to other training. Runners and lifters use gymnastics to improve mobility and joint resilience. Calisthenics athletes use it to sharpen handstands and body lines. If you’re deciding between them, read <a href="/blog/gymnastics-vs-calisthenics/">gymnastics vs calisthenics: which should you choose?</a></p>
  <p>New to it all? Our <a href="/blog/adult-gymnastics-sri-lanka-beginners-guide/">beginner’s guide to adult gymnastics in Sri Lanka</a> answers the questions most adults ask before their first class.</p>`,
  faqs: [
    ['Am I too old to start gymnastics?', 'No. Adults of many ages start gymnastics as complete beginners. Training is scaled to your current strength and mobility, and skills are introduced gradually.'],
    ['Do I need to be flexible already?', 'Not at all. Flexibility is something you build in class. Most beginners start stiff — that’s normal and it improves with consistent practice.'],
    ['How fit do I need to be?', 'You don’t need to be fit to start. Sessions are coached and scaled so you can work at your level while getting stronger each week.'],
    ['I have an old injury. Can I join?', 'Tell us about it when you enquire, and check with your doctor or physiotherapist first if needed. Many movements can be modified, and building strength gradually often helps.'],
    ['What should I wear to adult gymnastics?', 'Comfortable, fitted sportswear that lets you move freely, such as a t-shirt with shorts or leggings. We usually train barefoot. Bring water and a towel.'],
    ['How long until I can do a handstand?', 'It depends on your starting strength, mobility and how often you practise. With regular training, most adults see clear progress within weeks, and a freestanding handstand becomes a realistic goal over months.'],
  ],
  related: ['adult-gymnastics-sri-lanka-beginners-guide', 'gymnastics-vs-calisthenics', 'calisthenics-for-beginners-sri-lanka'],
  ctaHeading: 'START ADULT<br><span>GYMNASTICS.</span>',
});

const cali = programPage({
  path: '/calisthenics/', crumb: 'Calisthenics', select: 'Calisthenics',
  title: 'Calisthenics Training & Classes in Sri Lanka | Gymshan',
  description: 'Calisthenics training in Sri Lanka for beginners to advanced. Build bodyweight strength and work toward pull-ups, muscle-ups, L-sits, handstands and levers with coaching.',
  serviceName: 'Calisthenics training', serviceType: 'Calisthenics classes and coaching',
  img: PHOTO.cali, imgAlt: 'Calisthenics athlete performing a bodyweight strength exercise',
  h1: 'Calisthenics training<br><span>in Sri Lanka</span>',
  lead: 'Master your bodyweight. Build real strength and control with coached calisthenics progressions — from your first pull-up to muscle-ups, levers and handstands.',
  eyebrow: 'CALISTHENICS', introHeading: 'STRENGTH YOU<br><span>CAN CONTROL.</span>',
  intro: `<p>Calisthenics is strength training with your own body weight — pull-ups, dips, push-ups, squats, core work and the skills built from them. It develops <strong>relative strength</strong> (how strong you are for your size), joint resilience, muscle and body control, with minimal equipment.</p>
  <p>Training on your own often stalls because it’s hard to know which progression to use, how many reps to do or why a skill isn’t clicking. Gymshan calisthenics sessions solve that with structured programming, clear technique standards and coaching feedback, so every week builds on the last.</p>
  <p>You can start with zero pull-ups. We’ll scale every movement to your level using leverage, assistance and tempo — the same principles that take advanced athletes to front levers and planches.</p>`,
  features: [
    ['Pulling strength', 'From hangs and rows to strict pull-ups, chin-ups and weighted variations.'],
    ['Pushing strength', 'Push-up and dip progressions that build strong, healthy shoulders and powerful arms.'],
    ['Core & compression', 'Hollow body, L-sit, leg raises and compression strength for skills and a resilient trunk.'],
    ['Skills', 'Muscle-up, handstand, L-sit, front lever and planche foundations — taught with step-by-step progressions.'],
    ['Legs too', 'Squat, lunge, pistol and jumping progressions, because a complete athlete doesn’t skip legs.'],
    ['Train anywhere', 'Learn movements and programs you can also practise at home, in a park or while travelling.'],
  ],
  levelsHeading: 'FROM FIRST REP<br><span>TO FIRST SKILL.</span>',
  levelsIntro: '<p>We use simple strength benchmarks so you can see where you are and what to work on next.</p>',
  levels: [
    ['Beginner', 'Building toward your first strict pull-up, full push-ups and dips, hollow-body holds, bodyweight squats and active hangs.'],
    ['Intermediate', 'Multiple clean pull-ups and dips, L-sit, wall and kick-up handstands, pistol squat progressions, and muscle-up preparation.'],
    ['Advanced', 'Muscle-ups, freestanding handstands, front lever and planche progressions, and weighted pull-ups and dips.'],
  ],
  extraEyebrow: 'HOW WE COACH', extraHeading: 'PROGRESS, NOT<br><span>RANDOM WORKOUTS.</span>',
  extra: `<p>Every Gymshan calisthenics session has a purpose. A typical session includes a joint-prep warm-up for wrists, shoulders and hips; skill practice while you’re fresh; strength work using the right progression for you; and targeted conditioning or mobility to finish.</p>
  <p>We focus on clean technique and full range of motion before adding difficulty — it’s what makes calisthenics strength last and keeps your elbows and shoulders healthy.</p>
  <p>Want to get started on your own first? Try our <a href="/blog/calisthenics-for-beginners-sri-lanka/">4-week calisthenics plan for beginners</a>. Training outdoors? Read <a href="/blog/training-in-sri-lanka-heat-humidity/">how to train safely in Sri Lanka’s heat and humidity</a>.</p>`,
  faqs: [
    ['Can a complete beginner do calisthenics?', 'Yes. Every exercise has easier progressions — for example, rows and assisted pull-ups before strict pull-ups, or incline push-ups before full push-ups. You start where you are.'],
    ['Can you build muscle with calisthenics?', 'Yes. Bodyweight training builds muscle when it is progressively overloaded — by using harder leverage, more reps, slower tempo or added weight — and supported by enough protein, food and sleep.'],
    ['How often should I train calisthenics?', 'Two to four sessions a week works well for most people. Beginners often progress fastest with full-body sessions on non-consecutive days.'],
    ['Do I need equipment for calisthenics?', 'Very little. A pull-up bar and parallel bars or rings cover most of it, and many exercises need nothing at all.'],
    ['How long does it take to get a muscle-up?', 'It varies. A common rule of thumb is to build solid strict pull-ups and dips with good technique first. From there, specific muscle-up training can bring it within reach over a few months.'],
    ['Is calisthenics better than the gym?', 'They are different tools. Calisthenics excels at relative strength, body control and skills; weights make it easy to load specific muscles. Many athletes combine both — which is exactly what our hybrid training does.'],
  ],
  related: ['calisthenics-for-beginners-sri-lanka', 'gymnastics-vs-calisthenics', 'training-in-sri-lanka-heat-humidity'],
  ctaHeading: 'START YOUR<br><span>CALISTHENICS.</span>',
});

const hybrid = programPage({
  path: '/hybrid-training/', crumb: 'Hybrid Training', select: 'Hybrid Athlete Program',
  title: 'Hybrid Training in Sri Lanka | Strength + Endurance Program | Gymshan',
  description: 'Hybrid athlete training in Sri Lanka that combines strength, running and conditioning. Get stronger and fitter at the same time and prepare for fitness races and events.',
  serviceName: 'Hybrid athlete training program', serviceType: 'Hybrid training (strength and endurance)',
  img: PHOTO.hybrid, imgAlt: 'Hybrid athlete combining strength and conditioning training',
  h1: 'Hybrid training<br><span>in Sri Lanka</span>',
  lead: 'Strong enough to lift. Fit enough to run. Our hybrid athlete program blends strength, conditioning and endurance into one intelligent plan.',
  eyebrow: 'HYBRID ATHLETE PROGRAM', introHeading: 'STRONG AND FIT.<br><span>NOT ONE OR THE OTHER.</span>',
  intro: `<p>Hybrid training means developing strength and endurance together, instead of choosing between being a lifter or a runner. A hybrid athlete can squat, deadlift and pull with strength — and still run, row and push through a long conditioning effort.</p>
  <p>Done randomly, combining the two can leave you tired and stuck. Done well, it makes you more capable, more resilient and more interesting to train. The Gymshan hybrid athlete program balances strength sessions, running and conditioning, mobility and recovery, so each quality supports the others.</p>
  <p>It’s ideal if you want all-round fitness, you’re preparing for a fitness race or obstacle event, or you’re a runner who wants strength (or a lifter who wants an engine).</p>`,
  features: [
    ['Strength', 'Squat, hinge, push, pull and carry patterns using barbells, kettlebells, dumbbells and bodyweight.'],
    ['Engine', 'Easy aerobic base work plus intervals and tempo efforts for running and conditioning.'],
    ['Work capacity', 'Mixed-modal workouts that teach you to hold strength under fatigue — key for fitness racing.'],
    ['Gymnastics strength', 'Pull-ups, dips, core and bodyweight control borrowed from gymnastics and calisthenics.'],
    ['Mobility & resilience', 'Joint prep and mobility to keep hips, ankles, knees and shoulders healthy under more training.'],
    ['Built for Sri Lanka', 'Session timing, hydration and heat-acclimatisation guidance for training in a hot, humid climate.'],
  ],
  levelsHeading: 'BUILD THE BASE.<br><span>THEN BUILD THE ATHLETE.</span>',
  levelsIntro: '<p>Hybrid training is scaled to your history. A runner new to lifting and a lifter new to running start in different places — and that’s the point.</p>',
  levels: [
    ['Base', 'Learn the main lifts with good technique, build an easy aerobic base, and establish a sustainable weekly routine.'],
    ['Build', 'Progressive strength cycles, structured intervals and tempo runs, and mixed conditioning to raise work capacity.'],
    ['Perform', 'Event-specific preparation for fitness races and challenges: pacing, transitions, race simulations and tapering.'],
  ],
  extraEyebrow: 'A SAMPLE WEEK', extraHeading: 'WHAT HYBRID<br><span>TRAINING LOOKS LIKE.</span>',
  extra: `<p>Every athlete’s plan is different, but a typical intermediate week might look like this:</p>
  <ul><li><strong>Day 1:</strong> Lower-body strength + short intervals</li><li><strong>Day 2:</strong> Easy aerobic run or row (conversational pace)</li><li><strong>Day 3:</strong> Upper-body strength + gymnastics/core work</li><li><strong>Day 4:</strong> Rest or mobility</li><li><strong>Day 5:</strong> Full-body strength + mixed conditioning</li><li><strong>Day 6:</strong> Longer easy aerobic session</li><li><strong>Day 7:</strong> Rest</li></ul>
  <p>Hard sessions are separated, easy days stay easy, and strength and endurance are arranged so one doesn’t ruin the other. Learn more in <a href="/blog/what-is-hybrid-training/">what is hybrid training? A complete guide</a>.</p>`,
  faqs: [
    ['What is a hybrid athlete?', 'A hybrid athlete trains for strength and endurance at the same time — for example, lifting heavy and running well — instead of specialising in only one.'],
    ['Will running kill my strength gains?', 'Not if it is programmed well. Keeping most cardio easy, separating hard sessions and eating and sleeping enough lets most people build strength and endurance together.'],
    ['How many days a week is hybrid training?', 'Many people do well with four to six sessions a week, mixing strength, easy aerobic work and one or two harder conditioning sessions. Beginners can start with three or four.'],
    ['Do I need to be a runner already?', 'No. We build your running gradually alongside strength, and conditioning can also use rowing, cycling or other machines.'],
    ['Can hybrid training prepare me for fitness races?', 'Yes. Fitness races combine running with strength and functional stations, which is exactly what hybrid training develops. We can build event-specific phases into your plan.'],
    ['How do I train safely in Sri Lanka’s heat?', 'Train in cooler parts of the day where possible, hydrate before, during and after sessions, replace electrolytes on long or sweaty days, and give your body one to two weeks to adapt when increasing training in the heat.'],
  ],
  related: ['what-is-hybrid-training', 'training-in-sri-lanka-heat-humidity', 'calisthenics-for-beginners-sri-lanka'],
  ctaHeading: 'BECOME A<br><span>HYBRID ATHLETE.</span>',
});

const blogIndex = ({ postCards, posts }) => ({
  path: '/blog/', nav: '/blog/', title: 'Gymnastics, Calisthenics & Hybrid Training Blog | Gymshan Sri Lanka',
  description: 'Guides and training tips on gymnastics, adult gymnastics, calisthenics and hybrid training in Sri Lanka from the Gymshan coaching team.',
  priority: '0.8', crumbs: [['/blog/', 'Blog']],
  schema: { '@type': 'Blog', name: 'The Gymshan Blog', url: 'https://gymshan.com/blog/', inLanguage: 'en-LK', blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: 'https://gymshan.com' + p.path, datePublished: p.date })) },
  body: `
    <section class="page-hero plain">
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>Blog</li></ol>
        <h1>The Gymshan<br><span>blog.</span></h1>
        <p class="lead">Practical guides on gymnastics, adult gymnastics, calisthenics and hybrid training — written for athletes, beginners and parents in Sri Lanka.</p>
      </div>
    </section>
    <section class="content-section alt section-pad">
      ${postCards(posts)}
    </section>`,
});

const events = ({ contactSection }) => ({
  path: '/events/', nav: '/events/', title: 'Gymnastics & Calisthenics Events in Sri Lanka | Gymshan',
  description: 'Gymshan events in Sri Lanka: skill challenges, workshops, competitions and community sessions for gymnastics, calisthenics and hybrid athletes.',
  crumbs: [['/events/', 'Events']],
  body: `
    <section class="page-hero">
      <div class="hero-image" role="img" aria-label="Athletes at a training event" style="background-image:url('${IMG(PHOTO.events)}')"></div><div class="hero-shade"></div>
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>Events</li></ol>
        <h1>Show up.<br><span>Test yourself.</span></h1>
        <p class="lead">Skill challenges, workshops, competitions and community sessions for gymnastics, calisthenics and hybrid athletes in Sri Lanka.</p>
      </div>
    </section>
    <section class="content-section section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> GYMSHAN EVENTS</p><h2>MORE THAN<br><span>TRAINING.</span></h2></div>
        <div class="prose"><p>Training gives you skills. Events give you a reason to sharpen them. Gymshan events are designed to bring the movement community together, test progress in a supportive setting and celebrate the work behind performance.</p>
        <div class="event-status"><span class="status-dot"></span> UPCOMING EVENTS WILL BE ANNOUNCED HERE</div>
        <p>Want to hear first? Send us a WhatsApp message and we’ll let you know when the next event opens.</p></div>
      </div>
      <div class="feature-grid">
        <div class="feature"><span class="num">01</span><h3>Skill challenges</h3><p>Handstand holds, pull-up and muscle-up challenges and other benchmark tests for calisthenics and gymnastics athletes.</p></div>
        <div class="feature"><span class="num">02</span><h3>Workshops</h3><p>Focused sessions on a single skill or topic — handstands, mobility, muscle-ups or running for hybrid athletes.</p></div>
        <div class="feature"><span class="num">03</span><h3>Competitions</h3><p>Friendly in-house competitions and showcases for kids, adults and hybrid athletes as the community grows.</p></div>
      </div>
    </section>
    ${contactSection({ select: 'Events & competitions', heading: 'ASK ABOUT<br><span>EVENTS.</span>' })}`,
});

const gear = ({ contactSection }) => ({
  path: '/gear/', nav: '/gear/', title: 'Gymshan Gear | Performance T-Shirts, Shorts & Socks Sri Lanka',
  description: 'Gymshan performance sportswear made for training in Sri Lanka: lightweight, breathable t-shirts, training shorts with pockets and cushioned performance socks.',
  crumbs: [['/gear/', 'Gear']],
  body: `
    <section class="page-hero plain">
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>Gear</li></ol>
        <h1>Gear that<br><span>earns its place.</span></h1>
        <p class="lead">Gymshan performance apparel — lightweight, breathable and minimal, designed for gymnastics, calisthenics and hybrid training in a tropical climate.</p>
      </div>
    </section>
    <section class="content-section section-pad">
      <picture><source srcset="/assets/gymshan-sportswear-catalogue.webp" type="image/webp"><img src="/assets/gymshan-sportswear-catalogue.jpg" alt="Gymshan sportswear catalogue showing performance t-shirts, training shorts and performance socks in black, white, charcoal and navy" width="1200" height="800" loading="lazy" style="width:100%;height:auto;display:block"></picture>
      <div class="feature-grid">
        <div class="feature"><span class="num">01</span><h3>Performance T-Shirts</h3><p>Lightweight, breathable fabric with reflective details. Available in black, white, charcoal and navy.</p></div>
        <div class="feature"><span class="num">02</span><h3>Training Shorts</h3><p>Adjustable drawcord fit and practical zip pockets, built to move. Available in black, charcoal and navy.</p></div>
        <div class="feature"><span class="num">03</span><h3>Performance Socks</h3><p>Cushioned support for all-day comfort, in white, black and navy.</p></div>
      </div>
    </section>
    ${contactSection({ select: 'Gymshan Gear & Apparel', heading: 'GET YOUR<br><span>GYMSHAN GEAR.</span>', text: 'Ask us about sizes, colours, availability and delivery in Sri Lanka.' })}`,
});

const about = ({ contactSection }) => ({
  path: '/about/', nav: '/about/', title: 'About Gymshan | Human Performance Brand in Sri Lanka',
  description: 'Gymshan is a Sri Lankan human performance brand built around gymnastics, calisthenics, hybrid training, events and performance gear. Learn about our coaching approach.',
  crumbs: [['/about/', 'About']],
  body: `
    <section class="page-hero">
      <div class="hero-image" role="img" aria-label="Athlete training with focus" style="background-image:url('${IMG(PHOTO.manifesto)}')"></div><div class="hero-shade"></div>
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>About</li></ol>
        <h1>Skill is built.<br><span>Performance is earned.</span></h1>
        <p class="lead">Gymshan is a human performance brand from Sri Lanka, built around gymnastics, calisthenics, hybrid training, events and gear.</p>
      </div>
    </section>
    <section class="content-section section-pad">
      <div class="split">
        <div><p class="eyebrow"><span class="eyebrow-line"></span> OUR APPROACH</p><h2>INTENTION<br><span>OVER NOISE.</span></h2></div>
        <div class="prose">
          <p>We believe high performance starts with strong foundations. Good training is more than hard work — it’s a process: learn the movement, build the capacity, measure the progress, and repeat with purpose.</p>
          <p>That’s why every Gymshan program — <a href="/gymnastics/">kids’ gymnastics</a>, <a href="/adult-gymnastics/">adult gymnastics</a>, <a href="/calisthenics/">calisthenics</a> and <a href="/hybrid-training/">hybrid training</a> — follows clear progressions. You always know where you are, what comes next and why.</p>
          <p>We combine thoughtful coaching, progressive training and a culture that values consistency — whether you’re learning your first skill or preparing for your next challenge.</p>
        </div>
      </div>
      <div class="feature-grid">
        <div class="feature"><span class="num">01</span><h3>Learn the movement</h3><p>Technique first. Skills are broken into steps you can own before moving on.</p></div>
        <div class="feature"><span class="num">02</span><h3>Build the capacity</h3><p>Strength, mobility and conditioning that make skills possible and keep you resilient.</p></div>
        <div class="feature"><span class="num">03</span><h3>Measure the progress</h3><p>Clear benchmarks and levels so progress is visible — to you, and to parents.</p></div>
      </div>
    </section>
    ${contactSection({ heading: 'TRAIN WITH<br><span>GYMSHAN.</span>' })}`,
});

const contact = ({ contactSection, SITE }) => ({
  path: '/contact/', nav: '/contact/', title: 'Contact Gymshan | Book Gymnastics, Calisthenics & Hybrid Training',
  description: 'Contact Gymshan on WhatsApp or by phone to book gymnastics, adult gymnastics, calisthenics or hybrid training sessions in Sri Lanka, or to ask about events and gear.',
  crumbs: [['/contact/', 'Contact']],
  body: `
    <section class="page-hero plain">
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>Contact</li></ol>
        <h1>Let’s get<br><span>you moving.</span></h1>
        <p class="lead">Message us on WhatsApp or call <a href="tel:${SITE.phone.replace(/\s/g, '')}" style="color:#fff;text-decoration:underline">${SITE.phone}</a> for class times, fees, events and gear.${SITE.address.streetAddress ? `<br>${[SITE.address.streetAddress, SITE.address.addressLocality].filter(Boolean).join(', ')}, Sri Lanka` : ''}</p>
      </div>
    </section>
    ${contactSection({ heading: 'TELL US WHAT<br><span>YOU’RE AFTER.</span>' })}`,
});


const privacy = ({ SITE }) => ({
  path: '/privacy/', nav: '/privacy/', title: 'Privacy Policy | Gymshan', priority: '0.2',
  description: 'How gymshan.com uses Google Analytics and how enquiries sent through the website and WhatsApp are handled.',
  crumbs: [['/privacy/', 'Privacy']],
  body: `
    <section class="page-hero plain">
      <div class="page-hero-content">
        <ol class="breadcrumb"><li><a href="/">Home</a></li><li>Privacy</li></ol>
        <h1>Privacy<br><span>policy.</span></h1>
        <p class="lead">Last updated 8 December 2026.</p>
      </div>
    </section>
    <section class="content-section section-pad">
      <div class="prose" style="max-width:760px">
        <h2>Who we are</h2>
        <p>This website, gymshan.com, is run by Gymshan in Sri Lanka. You can contact us on WhatsApp or by phone at <a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a>.</p>
        <h2>Website analytics</h2>
        <p>We use <strong>Google Analytics</strong> to understand how people use this website, for example how many people visit, which pages they view, where they came from (such as a search engine or social media), and which buttons they click (such as the WhatsApp enquiry button). Google Analytics uses cookies and collects information such as your approximate location, device, browser and pages viewed. We use this information only in aggregate to improve the website and our services. We do not use it to identify you personally.</p>
        <p>Google processes this data under its own privacy policy: <a href="https://policies.google.com/privacy">policies.google.com/privacy</a>. You can block analytics cookies in your browser settings, or install the <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</a>.</p>
        <h2>Enquiries</h2>
        <p>The enquiry form on this website does not store anything on our website. When you press “Enquire on WhatsApp”, it opens WhatsApp with your message ready to send. If you send it, we receive your name, phone number and message through WhatsApp and use them only to reply to your enquiry and help you with our programs, events or gear. WhatsApp’s own privacy policy also applies.</p>
        <h2>Your choices</h2>
        <p>You can ask us at any time to tell you what information we hold about you from your enquiries, to correct it or to delete it. Just message or call us using the details above.</p>
        <h2>Changes</h2>
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
      </div>
    </section>`,
});

const notFound = () => ({
  path: '/404.html', file: '404.html', noindex: true, nav: '', title: 'Page not found | Gymshan', description: 'This page could not be found.',
  body: `
    <section class="page-hero plain notfound">
      <div class="page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line"></span> ERROR 404</p>
        <h1>Wrong move.<br><span>Try again.</span></h1>
        <p class="lead">We couldn’t find that page. Try one of our programs instead:</p>
        <div class="hero-actions"><a class="button button-blue" href="/">Home <span>↗</span></a><a class="button button-ghost" href="/gymnastics/">Gymnastics</a><a class="button button-ghost" href="/calisthenics/">Calisthenics</a><a class="button button-ghost" href="/hybrid-training/">Hybrid training</a><a class="button button-ghost" href="/blog/">Blog</a></div>
      </div>
    </section>`,
});

module.exports = { IMG, pages: [home, kids, adults, cali, hybrid, blogIndex, events, gear, about, contact, privacy, notFound] };
