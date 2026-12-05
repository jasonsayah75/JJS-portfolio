// ============================================================
//  PROJECTS DATA — This is the ONLY file you need to edit!
// ============================================================
//
//  HOW TO ADD A NEW PROJECT:
//  1. Add your project images to "images/<project>/" (for example images/my-robot/)
//  2. Copy one of the project objects below
//  3. Paste it at the TOP of the array (so it shows first)
//  4. Fill in your details
//  5. Run:  python3 optimize-images.py
//     (builds the small WebP files the site actually loads)
//  6. Save and refresh your site — done!
//
//  HOW TO EDIT A PROJECT:
//  Just change the text below and save.
//
//  HOW TO REMOVE A PROJECT:
//  Delete everything between its { and }, including the comma after.
//
//  HOW TO REORDER PROJECTS:
//  Cut and paste a whole { ... }, block to move it up or down.
//
//  FIXING A CROPPED / OFF-CENTER PHOTO:
//  Every image below is normally just a plain filename, e.g.:
//
//      thumbnail: "images/my-project-thumb.jpg"
//
//  Images get cropped to fit their box (thumbnails, hero photos, etc.),
//  and by default that crop is centered — which is why heads or subjects
//  can get cut off. If a specific photo needs adjusting, swap the plain
//  filename for an object with a "focus" point instead:
//
//      thumbnail: { src: "images/my-project-thumb.jpg", focus: "50% 20%" }
//
//  The focus is the point (as % from left, % from top) that the crop will
//  always keep visible. "50% 20%" keeps things centered horizontally but
//  biased toward the top of the photo, so a head near the top doesn't get
//  cut off. You can also use plain words: "top", "bottom", "top left", etc.
//
//  This works on ANY image field: thumbnail, heroImages, section images,
//  and carousel images.
//
//  IMAGE CAROUSEL:
//  Use "carousel" instead of "images" when a section should show one large
//  photo with a filmstrip of the rest underneath. The first item is the one
//  shown large. Nothing moves on its own — a visitor clicks a thumbnail, or
//  uses the left and right arrow keys, to change the photo.
//
//      carousel: [
//        "images/my-project/hero.jpg",
//        { src: "images/my-project/detail.jpg", focus: "50% 30%" }
//      ]
//
//  Don't want to guess the numbers? Open crop-helper.html in your browser,
//  drop the photo in, drag the crosshair to where you want the focus, and
//  it will show you a live preview plus the exact code to paste in.
//
// ============================================================

// Turns an image entry into the attributes the templates need.
// Accepts a filename ("images/x.jpg") or { src, focus }.
// If optimize-images.py has built a variant, the page requests that
// sized WebP instead of the original camera file.
function imgAttrs(entry, role) {
  var src = typeof entry === "string" ? entry : entry.src;
  var style = entry && entry.focus ? "object-position:" + entry.focus + ";" : "";
  var variants = (typeof OPTIMIZED !== "undefined" && OPTIMIZED[src]) || null;
  var eager = role === "hero";
  var sizes = role === "hero"
    ? "(max-width: 768px) 50vw, 280px"
    : role === "card"
      ? "(max-width: 768px) 100vw, 360px"
      : "(max-width: 768px) 100vw, 600px";
  var dims = role === "hero" ? [4, 5] : [16, 10];
  var out = {
    src: src,
    srcset: "",
    sizes: sizes,
    style: style,
    loading: eager ? "eager" : "lazy",
    fetchpriority: "auto",
    width: String(dims[0] * 100),
    height: String(dims[1] * 100)
  };
  if (variants && variants.length) {
    out.srcset = variants.map(function (v) { return v.src + " " + v.w + "w"; }).join(", ");
    var pick = variants[variants.length - 1];
    for (var i = 0; i < variants.length; i++) {
      if (variants[i].w >= 640) { pick = variants[i]; break; }
    }
    out.src = pick.src;
  }
  return out;
}

function imgTag(entry, role, alt, extraClass, highPriority) {
  var a = imgAttrs(entry, role);
  if (highPriority) a.fetchpriority = "high";
  var cls = extraClass ? ' class="' + extraClass + '"' : "";
  var srcset = a.srcset ? ' srcset="' + a.srcset + '" sizes="' + a.sizes + '"' : "";
  var pri = a.fetchpriority === "high" ? ' fetchpriority="high"' : "";
  return '<img' + cls + ' src="' + a.src + '"' + srcset +
    ' width="' + a.width + '" height="' + a.height + '"' +
    ' style="' + a.style + '" alt="' + alt + '"' +
    ' loading="' + a.loading + '" decoding="async"' + pri + '>';
}

const PROJECTS = [
  {
    id: "treatturbine",
    title: "The TreatTurbine",
    subtitle: "An open-source autonomous treat delivery drone for wildlife conservation",
    thumbnail: "images/treatturbine/treatturbine-thumb.jpg",
    heroTitle: "The TreatTurbine",
    sections: [
      {
        heading: "The Problem",
        text: "Alveus Sanctuary asked us to increase engagement between their global online audience and their wolfdogs by enabling viewer-triggered treat \"airdrops\" by drone. Over a two semester capstone project, our team of five needed to design, build, and deploy a complete system focussed on the five main requirements of safety, reliability, ease of operation, autonomy, and showiness."
      },
      {
        heading: "The Solution",
        text: "Below you can see the designed payload system integrated with an off the shelf hexacopter that we added video and GPS subsystems to.",
        carousel: [
          "images/treatturbine/treatturbine-2.jpg",
          "images/treatturbine/treatturbine-drone-isometric.png",
          "images/treatturbine/treatturbine-isometric.png",
          "images/treatturbine/treatturbine-top-down.png",
          "images/treatturbine/treatturbine-drawing.png",
          "images/treatturbine/treatturbine-1.jpg"
        ]
      },
      {
        heading: "Live for the World",
        text: "This video showcases our team's first live flights, audience reactions, and a project overview from the perspective of Alveus Sanctuary.",
        video: "https://www.youtube.com/watch?v=TzSdpMenv9s"
      },
      {
        heading: "Design Challenges",
        text: "The first challenge our team needed to tackle was developing the actual treat-dispensing mechanism (TreatTurbine). The final design is a partitioned drum that can be indexed using a simple servo and TPU ring to incrementally drop treats. Using a custom 3D printed arm, the servo can strike one tooth of the ring to advance the drum and then slip back over the tooth to prepare for the next action. This allows for continuous rotation from a 90-degree servo. As the TPU ring or servo arm wears out, they can be easily replaced. To ensure the servo accurately rotates the drum, we embedded magnets into the upper and lower halves of the compartments to create a snapping effect during each movement. This made our indexing over 99% reliable through 500 ambient temperature cycles and showed no signs of degradation after 4+ hours in a heated chamber.\n\nIn parallel to the development of the TreatTurbine, our team built an open-source drone airframe (S550) and increased its functionality using a Pixhawk flight controller, ArduPilot, a GPS module, a video transmission system, and custom carrying rails for the TreatTurbine to be mounted on. In total, the drone had three radio links: the manual controller at 2.4 GHz, telemetry at 900 MHz, and the Walksnail video transmitter at 5.8 GHz.\n\nThe final piece of the project, which has unfortunately been delayed in development due to external circumstances, is for Alveus to build out the audience-facing trigger. This will allow Twitch viewers to make a donation and launch the drone in real time."
      },
      {
        heading: "Testing",
        carousel: [
          "images/treatturbine/treatturbine-4.jpg",
          "images/treatturbine/treatturbine-3.jpg",
          { src: "images/treatturbine/treatturbine-dog.jpg", focus: "50% 40%" }
        ]
      },
      {
        heading: "Outcome",
        images: [
          "images/treatturbine/treatturbine-5.jpg",
          { src: "images/treatturbine/treatturbine-snow-test.jpg", focus: "50% 30%" }
        ]
      }
    ]
  },
  {
    id: "crophopper",
    title: "The Crophopper",
    subtitle: "A conceptual design for a new agricultural sprayer and firefighter aircraft",
    thumbnail: "images/crophopper/crophopper-thumb.jpg",
    heroTitle: "The Crophopper",
    sections: [
      {
        heading: "Overview",
        text: "Project write-up coming soon. Replace this text and the placeholder photos with your Crophopper concept, design choices, and outcomes."
      },
      {
        heading: "Gallery",
        images: [
          "images/crophopper/crophopper-1.jpg",
          "images/crophopper/crophopper-2.jpg"
        ]
      }
    ]
  },
  {
    id: "coin-collector",
    title: "Coin Collecting Robot",
    subtitle: "Hackathon 2nd Place Winner",
    thumbnail: "images/coin-collector/coin-collector-thumb.jpg",
    heroTitle: "Coin Collecting Robot",
    sections: [
      {
        heading: "Overview",
        text: "Project write-up coming soon. Replace this text and the placeholder photos with your hackathon robot story, design iterations, and competition results."
      },
      {
        heading: "Gallery",
        images: [
          "images/coin-collector/coin-collector-1.jpg",
          "images/coin-collector/coin-collector-2.jpg"
        ]
      }
    ]
  },
  {
    id: "chessinator",
    title: "Chess-inator",
    subtitle: "A chess-playing robot that manipulates pieces around a physical board",
    thumbnail: "images/chessinator/chessinator-thumb.jpg",
    heroTitle: "Chess-inator",
    sections: [
      {
        heading: "Overview",
        text: "Project write-up coming soon. Replace this text and the placeholder photos with your Chess-inator design, mechanism details, and results."
      },
      {
        heading: "Gallery",
        images: [
          "images/chessinator/chessinator-1.jpg",
          "images/chessinator/chessinator-2.jpg"
        ]
      }
    ]
  }
];

// ============================================================
//  SITE SETTINGS — Edit these to change global site info
// ============================================================

const SITE_CONFIG = {
  name: "Jason Sayah",
  siteTitle: "Jason Sayah - Mechanical Engineer",
  linkedIn: "https://www.linkedin.com/in/jason-sayah/",
  email: "jsnsayah@bu.edu",
  phone: "781-738-6554",
  resumeFile: "images/resume/resume.pdf",   // Put your resume PDF here
  aboutText: "I am a mechanical engineer searching for my next role and challenge. I graduated from Boston University's engineering program with an aerospace concentration and have industry experience in manufacturing and product design. I also bring technical experience in prototyping, data analysis, and electromechanical design.",
  heroImages: [
    // Outdoor with drones — bias crop toward face/upper body
    { src: "images/hero/hero-1.jpg", focus: "50% 18%" },
    // Workshop with robot — keep face and the robot in frame
    { src: "images/hero/hero-2.jpg", focus: "50% 28%" }
  ]
};
