// Edit unlock dates, captions and photo paths to make this yours.
// Set UNLOCK_ALL_STAGES to true to preview locked months early.
export const UNLOCK_ALL_STAGES = false;

export const STAGES = [
  {
    id: 0,
    title: "Prologue: Before It All",
    gateLabel: "Prologue",
    unlockDate: "2026-11-02",
    unlockedOverride: true,
    theme: "greenfield",
    memories: [
      {
        id: "mem-0-1",
        title: "Walking in Greenfield",
        date: "Before November 2026",
        location: "Greenfield, Pasay",
        caption:
          "Dumating sa point na gusto mo na ako tumigil at patigilin na napunta sa dun pala mag sisimula ang lahat. I know, at sa paglalakad natin din kita mas lalong nakilala.",
        imageUrl: "/images/prologue-photo1.jpg",
        x: 480,
        y: 310,
      },
      {
        id: "mem-0-2",
        title: "Coffee Date",
        date: "Before November 2026",
        location: "Starbucks near your condo",
        caption:
          "There are so many coffee dates ang napuntahan natin and it became a part na ng routine natin na after kumain nag kakape.",
        imageUrl: "/images/prologue-photo2.jpg",
        landmark: "cafe",
        x: 190,
        y: 220,
      },
      {
        id: "mem-0-3",
        title: "Cinema Date",
        date: "Before November 2026",
        location: "The cinema",
        caption:
          "Madalas horror movies ang pinapanood natin kasi hindi ka pala mahilig manood ng marvels but we both enjoyed the experience kasi madalas kang nagugulat at natatakot hahaha.",
        imageUrl: "/images/prologue-photo3.jpg",
        landmark: "cinema",
        x: 380,
        y: 220,
      },
      {
        id: "mem-0-4",
        title: "Samgyupsal Date",
        date: "Before November 2026",
        location: "Soban K-Town Grill in Mega Mall",
        caption:
          "We eat at your favorite samgyupsal place. Kahit na may iba kang memories na kumain dun, Happy pa rin ako kasi this time ako na ang kasama mo and we even call pa si Dad mo para asarin ng 'Nagkaon kana lab? sabay pakita sakin. Haha.",
        imageUrl: "/images/prologue-photo4.jpg",
        landmark: "samgyupsal",
        x: 300,
        y: 460,
      },
      {
        id: "mem-0-5",
        title: "Asking Your Bestfriend for Advice",
        date: "Before November 2026",
        location: "Over text",
        caption:
          "Bago pa tayo naging official, nag message ako sa bestfriend mo para mag ask ng advice. Tinanong ko kung paano ka mas maiintindihan, ano yung mga bagay na nagpapasaya sayo, at paano ba kita mamahalin ng tama — yung ramdam mo talaga and hindi ka magdududa. Sabi niya, hayaan ko lang at be yourself lang at secret na namin yung iba hehe .",
        imageUrl: "/images/prologue-phone.svg",
        landmark: "phone",
        x: 450,
        y: 450,
      },
      {
        id: "mem-0-6",
        title: "Meeting Mark for the First Time",
        date: "Before November 2026",
        location: "Greenfield park path, Pasay",
        caption:
          "Happy ako na nag meet na kayo ni mark at dumating sa point na napaopen up na sya satin na para bang ang tagal tagal nyo na magkakilala hahaha. ",
        imageUrl: "/images/prologue-photo6.jpg",
        landmark: "sidewalk",
        x: 620,
        y: 356,
      },
      {
        id: "mem-0-7",
        title: "Movie Night at the Airbnb",
        date: "Before November 2026",
        location: "The Airbnb",
        caption:
          "Actually, hindi ko talaga expected na dadating tayo sa point na mag aairbnb para manood lang ng movie, ito pa yung after natin manood tru google meet and decided the next is magkasama na. We watch movies, watch documentaries, and many more. Dumating pa sa point na almost every week tapos diretso pasok nalang kinabukasan hahaha.",
        imageUrl: "/images/prologue-photo7.jpg",
        landmark: "apartment",
        x: 800,
        y: 220,
      },
      {
        id: "mem-0-8",
        title: "Holding Hands after away?",
        date: "Before November 2026",
        location: "After long walk in greenfield",
        caption:
          "Ito yung time na sinulit ko na talaga na kasama kita at ayaw ko na bitawan yung kamay mo kasi natatakot ako na baka last na yun. But after this, palagi na tayong may ganitong moments hahaha.",
        imageUrl: "/images/prologue-photo8.jpg",
        x: 600,
        y: 460,
      },
    ],
  },
  {
    id: 1,
    title: "Month 1: Where It Started",
    unlockDate: "2026-12-02",
    // Opened early for now. Remove this line to restore the Dec 2 monthsary lock.
    unlockedOverride: true,
    theme: "baguio",
    memories: [
      {
        id: "mem-1-flowers",
        title: "Flowers for Each Other",
        date: "November 2026",
        location: "Our first month",
        caption:
          "Binigyan kita ng purple tulips, tapos binigyan mo rin ako ng blue flower. First time kong makatanggap ng flower, babe, at ang saya ko na sayo pa nanggaling. Thank you kasi pinaramdam mo na special din ako. Hindi ko makakalimutan itong exchange natin.",
        imageUrl: "/images/month1-flowers.jpg",
        x: 1040,
        y: 490,
      },
      {
        id: "mem-1-1",
        title: "First Baguio Trip",
        date: "November 2026",
        location: "Baguio, Philippines",
        caption:
          "First travel at vacation natin together. Ang saya lang na kasama kita sa Baguio—sa mahabang biyahe, malamig na hangin, at mga lakad natin. Kahit saan pa tayo mapunta, basta kasama kita babe, masaya na ako.",
        imageUrl: "/images/month1-photo1.jpg",
        landmark: "sign",
        scene: "baguio-trip",
        x: 230,
        y: 300,
      },
      {
        id: "mem-1-2",
        title: "First Date as a Couple",
        date: "November 2026",
        location: "Aston Steakhouse",
        caption:
          "First date natin as a couple sa Aston Steakhouse. Hindi na lang kita nililigawan—tayo na talaga. Ang saya lang isipin na habang nag-steak at nagkwentuhan tayo, may bagong memories na tayong binubuo bilang tayo.",
        imageUrl: "/images/month1-photo2.jpg",
        landmark: "steakhouse",
        x: 780,
        y: 290,
      },
      {
        id: "mem-1-3",
        title: "First Photobooth",
        date: "November 2026",
        location: "A photobooth",
        caption:
          "First photobooth natin together. Ang cute lang na may ganito tayong remembrance ng first month natin. Kahit ano pang pose natin, ang saya kong makita na magkatabi tayo sa pictures.",
        imageUrl: "/images/month1-photo3.jpg",
        landmark: "photobooth",
        x: 400,
        y: 390,
      },
      {
        id: "mem-1-4",
        title: "First Coffee Date as a Couple",
        date: "November 2026",
        location: "A café",
        caption:
          "Dati nagkakape na tayo together, pero ito, official na tayong magkasama. Same na coffee date, pero iba pala sa feeling kapag girlfriend na kita. More kape at kwentuhan pa with you, babe.",
        imageUrl: "/images/month1-photo4.jpg",
        landmark: "cafe",
        x: 600,
        y: 220,
      },
      {
        id: "mem-1-5",
        title: "First Sundo at Your Work",
        date: "November 2026",
        location: "Studio iKwaMe",
        caption:
          "First time kitang sunduin sa Studio iKwaMe. Ang saya lang na pagkatapos ng work mo, ako yung makakasama mo pauwi sa Sheriden. Simpleng sundo lang, pero special sakin kasi ikaw yung sinusundo ko.",
        imageUrl: "/images/month1-photo5.jpg",
        x: 1165,
        y: 220,
      },
      {
        id: "mem-1-6",
        title: "Magkasama for Almost Two Weeks",
        date: "November 2026",
        location: "Everywhere, for a while",
        caption:
          "Halos two weeks tayong magkasama, babe. Ang saya na mas marami tayong time para makilala pa ang isa’t isa at gumawa ng memories together. Nasanay akong kasama ka, kaya syempre gusto ko pa ng mas marami pang araw na ganito.",
        imageUrl: "/images/month1-photo6.jpg",
        gallery: true,
        x: 650,
        y: 430,
      },
      {
        id: "mem-1-facetime",
        title: "Our FaceTime Calls",
        date: "November 2026",
        location: "FaceTime",
        caption: "Kapag hindi tayo magkasama, buti na lang may FaceTime. Kahit sa screen lang muna kita makita, masaya na ako. Iba pa rin kapag katabi kita, pero habang hindi pa pwede, dito muna tayo magkukwentuhan, babe.",
        imageUrl: "/images/month1-facetime.jpg",
        landmark: "videocall",
        x: 980,
        y: 395,
      },
    ],
  },
  {
    id: 2,
    title: "Month 2: Little Adventures",
    unlockDate: "2027-01-02",
    theme: "month2",
    memories: [
      {
        id: "mem-2-house",
        title: "Mini Live-In at My House",
        date: "December 2026",
        location: "My house",
        caption:
          "You stayed at my house for 1 day and 2 nights. Para itong mini live in natin kasi walang pasok kinabukasan at pumunta tayo sa SM Grand Central ng walang iniisip at hinabol na oras. Yung picture na ito ay kuha sa SM Grand Central habang kumakain tayo ng brunch sa food court. First meal of the day natin yun kaya medyo sumakit ang ulo mo. Simple lang yung mga araw na yun, pero ang saya kong kasama kita sa bahay.",
        imageUrl: "/images/month2-mini-live-in.jpg",
        landmark: "house",
        lines: [
          { speaker: "Tom", text: "Babe, naalala mo yung 1 day and 2 nights ka sa house ko?" },
          { speaker: "Micah", text: "Oo! Para itong mini live in natin kasi walang pasok kinabukasan." },
          { speaker: "Tom", text: "Tapos pumunta pa tayo sa SM Grand Central ng walang iniisip at hinabol na oras." },
          { speaker: "Micah", text: "At yung picture na yun, habang nag-brunch tayo sa food court — first meal of the day kaya medyo sumakit ang ulo ko!" },
          { speaker: "Tom", text: "Pero kahit medyo masama pakiramdam mo, ang saya pa rin ng araw na yun kasama ka." },
        ],
        x: 150,
        y: 370,
      },
      {
        id: "mem-2-new-year-oncall",
        title: "New Year's Eve Oncall",
        date: "December 31, 2026",
        location: "On call",
        caption:
          "New Year's Eve natin, babe! Hindi tayo nag-countdown together, pero sabay natin sinalubong yung bagong taon via oncall. Tapos inend natin yung call kasi ako pa ang magpapaputok at ikaw naman ay tatalon pa para tumangkad pa haha. Ang saya pa rin na kasama kita sa pagsalubong ng bagong taon, kahit sa screen lang muna.",
        imageUrl: "/images/month2-new-year-oncall.jpg",
        landmark: "new-year-oncall",
        lines: [
          { speaker: "Tom", text: "Babe, New Year's Eve na! Tara, mag-oncall tayo habang naghihintay ng bagong taon." },
          { speaker: "Micah", text: "Sige! Kahit hindi tayo nag-countdown together, sabay pa rin natin sasalubungin yung new year." },
          { speaker: "Tom", text: "Happy New Year, babe! Pero teka, inend ko na muna yung call — magpapaputok pa ako!" },
          { speaker: "Micah", text: "Hahaha sige! Ako naman, tatlong talon pa para tumangkad pa!" },
          { speaker: "Tom", text: "Ang saya pa rin, babe. Kahit sa screen lang, sabay nating sinalubong yung bagong taon. I love you!" },
        ],
        x: 640,
        y: 280,
      },
      {
        id: "mem-2-away",
        title: "Marami Tayong Pinag-awayan",
        date: "December 2026",
        location: "This month",
        caption:
          "This month, marami tayong pinag-awayan, babe. Pero kahit ganon, nagiging okay din naman tayo. Sa bawat tampuhan, natututo tayong mag-usap at bumabalik sa isa't isa. Hindi perfect ang month na ito, pero okay pa rin tayo — and that's what matters.",
        imageUrl: "/images/month2-away-then-okay.jpg",
        landmark: "makeup-bench",
        lines: [
          { speaker: "Tom", text: "Babe, this month marami tayong pinag-awayan." },
          { speaker: "Micah", text: "Oo nga. Pero nagiging okay din naman tayo." },
          { speaker: "Tom", text: "Lagi. Mahalaga na nag-uusap tayo at pinipili pa rin natin ang isa't isa." },
          { speaker: "Micah", text: "Love you pa rin, babe. Kahit makulit ka." },
        ],
        x: 840,
        y: 360,
      },
      {
        id: "mem-2-noodle-bar",
        title: "Noo Bar Noodle Date",
        date: "December 2026",
        location: "Noo Bar",
        caption:
          "Gusto kong i-try yung madalas mong kinakainan kila Ate Blessie, kaya naghanap tayo ng noodle bar na pwede nating subukan — ito yung Noo Bar. Pareho lang silang noodle bar, iba lang yung pangalan. Tamang-tama para sa noodle cravings natin, babe. Ang saya lang na subukan natin ito together, at mas masarap kainin ang noodles kapag kasama ka.",
        imageUrl: "/images/month2-noodle-bar.jpg",
        landmark: "noodle-bar",
        lines: [
          { speaker: "Tom", text: "Babe, gusto kong i-try yung madalas mong kinakainan kila Ate Blessie." },
          { speaker: "Micah", text: "Yung noodle bar nila? Tara! Pero dito tayo sa Noo Bar ngayon — pareho lang silang noodle bar, iba lang yung name." },
          { speaker: "Tom", text: "Ah, pareho lang pala silang noodle bar pero magkaibang pangalan. Tara, subukan natin!" },
          { speaker: "Micah", text: "Wait till you taste it, babe!" },
        ],
        x: 820,
        y: 300,
      },
      {
        id: "mem-2-year-end",
        title: "Year-End Date",
        date: "December 2026",
        location: "The Penthouse",
        caption:
          "Year-end date natin, babe! Nag-exchange gift tayo — I gave you a watch and you gave me a perfume. Then dinner tayo sa The Penthouse, yung 2 mins away lang sa office mo. Sobrang worth it ng gabi na yun.",
        imageUrl: "/images/month2-year-end-date.jpg",
        landmark: "penthouse",
        scene: "penthouse-date",
        lines: [
          { speaker: "Tom", text: "Babe, naalala mo yung year-end date natin?" },
          { speaker: "Micah", text: "Oo! Yung nag-exchange gift tayo." },
          { speaker: "Tom", text: "I gave you a watch, and you gave me a perfume. Hanggang ngayon special pa rin sakin yun." },
          { speaker: "Micah", text: "Tapos dinner tayo sa The Penthouse, 2 mins away lang sa office ko!" },
          { speaker: "Tom", text: "Best year-end date, babe. Love you." },
        ],
        x: 470,
        y: 120,
      },
      {
        id: "mem-2-luneta",
        title: "Luneta Park Date",
        date: "December 2026",
        location: "Luneta Park",
        caption:
          "Nag-date din tayo sa Luneta Park, babe. Nahiga at tumambay lang tayo dun bago kita ihatid pauwi sa inyo sa Los Baños, Laguna. Walang ibang ginawa, basta magkasama lang — okay na yun sakin.",
        imageUrl: "/images/month2-luneta-park.jpg",
        landmark: "luneta",
        lines: [
          { speaker: "Tom", text: "Babe, naalala mo yung date natin sa Luneta Park?" },
          { speaker: "Micah", text: "Oo! Dun tayo nahiga at tumambay lang." },
          { speaker: "Tom", text: "Tapos hinatid kita pauwi sa inyo sa Los Baños, Laguna." },
          { speaker: "Micah", text: "Ang saya lang, kahit tambay lang tayo. Love you, babe." },
        ],
        x: 850,
        y: 160,
      },
    ],
  },
  {
    id: 3,
    title: "Month 3: Night Drive",
    unlockDate: "2027-02-02",
    theme: "night",
    memories: [
      {
        id: "mem-3-1",
        title: "Engine Idle",
        date: "January 2, 2027",
        location: "Maple Street",
        caption:
          "We sat in the car outside my place for twenty minutes with the engine running and the radio low, inventing reasons not to say goodnight.",
        imageUrl: "/images/month3-photo1.jpg",
        x: 220,
        y: 320,
      },
      {
        id: "mem-3-2",
        title: "City Lights",
        date: "January 2, 2027",
        location: "Hilltop Overlook",
        caption:
          "You said the city looked small from up there. I said everything looks small except this. You laughed and I felt very clever for about a week.",
        imageUrl: "/images/month3-photo2.jpg",
        x: 480,
        y: 170,
      },
      {
        id: "mem-3-3",
        title: "One More Song",
        date: "January 2, 2027",
        location: "The Long Road Home",
        caption:
          "The last song finished right as we pulled up. We stayed for the silence. Then you played it again.",
        imageUrl: "/images/month3-photo3.jpg",
        x: 760,
        y: 300,
      },
    ],
  },
];

export function isStageUnlocked(stage) {
  return (
    UNLOCK_ALL_STAGES ||
    stage.unlockedOverride === true ||
    new Date() >= new Date(`${stage.unlockDate}T00:00:00`)
  );
}

export function formatUnlockDate(unlockDate) {
  return new Date(`${unlockDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
