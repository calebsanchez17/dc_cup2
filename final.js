/* =========================================================
   FF ESPORTS — GRAN FINAL
   FINAL.JS UNIFICADO

   1) teams = ESCUADRAS / JUGADORES / FOTOS / SEMIFINAL
   2) finalTableData = TABLA OFICIAL DE LA FINAL
   3) MVP = SOLO LECTURA
   4) MEJOR EQUIPO = SEMIFINAL + FINAL
   5) DESCARGAS = TABLA / MVP / MEJOR EQUIPO / ESCUADRA

   IMPORTANTE:
   - Para cambiar la FINAL, modifica SOLO finalTableData.
   - Para cambiar la SEMIFINAL, modifica semiPoints y semiKills en teams.
   - El TOP se ordena automáticamente:
       PUNTOS > KILLS > BOOYAH
========================================================= */


/* =========================================================
   ESCUADRAS / JUGADORES / SEMIFINAL
========================================================= */

const teams = [

  /* =====================================================
     01 - AG STORM
  ===================================================== */

  {

    id: "ag",

    name: "AG STORM ESPORT",

    tag: "AG",

    country: "URUGUAY",

    flag: "🇺🇾",

    logo: "img/ag.png",


    /* SEMIFINAL */

    semiPoints: 209,

    semiKills: 145,


    /* JUGADORES */

    players: [

      {

        name: "AG.YIMZADA788",

        role: "RUSHER",

        country: "🇵🇪",

        photo: "img/players/ag1.png"

      },


      {

        name: "AG.PEDRO788",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/ag2.png"

      },


      {

        name: "AG.BABY ATE",

        role: "GRANADIER",

        country: "🇺🇾",

        photo: "img/players/ag3.png"

      },


      {

        name: "AG.SWIZZY",

        role: "SUPPORT",

        country: "🇵🇪",

        photo: "img/players/ag4.png"

      },


      {

        name: "AG.ARGAÑARAZ",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/ag5.png"

      }

    ]

  },



  /* =====================================================
     02 - DC BLUE
  ===================================================== */

  {

    id: "dcblue",

    name: "DC ESPORT BLUE",

    tag: "DC",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/blue.png",


    semiPoints: 156,

    semiKills: 90,


    players: [

      {

        name: "DC.TRUENO",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/blue1.png"

      },


      {

        name: "DC.JOAK1NG",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/blue2.png"

      },


      {

        name: "DC.JONXS!!",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/blue3.png"

      },


      {

        name: "DC.NAU",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/blue4.png"

      }

    ]

  },



  /* =====================================================
     03 - LEVELING UP
  ===================================================== */

  {

    id: "up",

    name: "LEVELING UP ESPORT",

    tag: "UP",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/up2.png",


    semiPoints: 139,

    semiKills: 82,


    players: [

      {

        name: "UP.ELIAAS",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/up01.png"

      },


      {

        name: "UP.SLOWK1NG",

        role: "SUPPORT",

        country: "🇺🇾",

        photo: "img/players/up02.png"

      },


      {

        name: "UP.TRONZ",

        role: "RUSHER",

        country: "🇵🇪",

        photo: "img/players/up03.png"

      },


      {

        name: "UP.DRAZ",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/up04.png"

      }
      

    ]

  },



  /* =====================================================
     04 - ANDX
  ===================================================== */

  {

    id: "andx",

    name: "ANDX ESPORT",

    tag: "ANDX",

    country: "CHILE",

    flag: "🇨🇱",

    logo: "img/and.png",


    semiPoints: 132,

    semiKills: 84,


    players: [

      {

        name: "ANDX.BASTIZN",

        role: "SUPPORT",

        country: "🇨🇱",

        photo: "img/players/a1.png"

      },


      {

        name: "ANDX.LOW",

        role: "RUSHER",

        country: "🇺🇸",

        photo: "img/players/a2.png"

      },


      {

        name: "ANDX.ZAIKO",

        role: "SUPPORT",

        country: "🇨🇱",

        photo: "img/players/a3.png"

      },


      {

        name: "ANDX.NATHEX",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/a4.png"

      },


      {

        name: "ANDX.THIAGO",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/a5.png"

      },


      {

        name: "ANDX.ZHOOP",

        role: "SUPPORT",

        country: "🇨🇱",

        photo: "img/players/a6.png"

      }

    ]

  },



  /* =====================================================
     05 - GA
  ===================================================== */

  {

    id: "ga",

    name: "GA! ESPORT",

    tag: "GA!",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/ga.png",


    semiPoints: 130,

    semiKills: 82,


    players: [

      {

        name: "GA!.ANGER",

        role: "GRANADIER",

        country: "🇵🇪",

        photo: "img/players/ga1.png"

      },


      {

        name: "GA!.BXNJA",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/ga2.png"

      },


      {

        name: "GA!.PABL9ZADA",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/ga3.png"

      },


      {

        name: "GA!.ASTROZDA",

        role: "GRANADIER",

        country: "🇨🇱",

        photo: "img/players/ga4.png"

      },


      {

        name: "GA!.NAHUEL",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/ga5.png"

      }

    ]

  },



  /* =====================================================
     06 - TEAM 04
  ===================================================== */

  {

    id: "team04",

    name: "TEAM 04",

    tag: "04",

    country: "BRASIL",

    flag: "🇧🇷",

    logo: "img/04.png",


    semiPoints: 128,

    semiKills: 94,


    players: [

      {

        name: "04.LARAX",

        role: "JUGADOR",

        country: "🇧🇷",

        photo: "img/players/41.png"

      },


      {

        name: "04.BACHIRA",

        role: "JUGADOR",

        country: "🇧🇷",

        photo: "img/players/42.png"

      },


      {

        name: "04.TILAPIA",

        role: "JUGADOR",

        country: "🇧🇷",

        photo: "img/players/43.png"

      },


      {

        name: "04.PAPAYADX7",

        role: "JUGADOR",

        country: "🇧🇷",

        photo: "img/players/44.png"

      },


      {

        name: "04.WLKING",

        role: "JUGADOR",

        country: "🇧🇷",

        photo: "img/players/45.png"

      }

    ]

  },



  /* =====================================================
     07 - DC RED
  ===================================================== */

  {

    id: "dcred",

    name: "DC ESPORT RED",

    tag: "DC",

    country: "PERÚ",

    flag: "🇵🇪",

    logo: "img/red.png",


    semiPoints: 118,

    semiKills: 77,


    players: [

      {

        name: "DC.JESU",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/dcjesu.png"

      },


      {

        name: "DC.VIDAL",

        role: "SUPPORT",

        country: "🇺🇾",

        photo: "img/players/dcvidal.png"

      },


      {

        name: "DC.DRAGO",

        role: "GRANADIER E IGL",

        country: "🇵🇪",

        photo: "img/players/dcdrago.png"

      },


      {

        name: "DC.PATÓN",

        role: "RUSHER E IGL",

        country: "🇵🇪",

        photo: "img/players/dcpaton.png"

      },


      {

        name: "DC.SEBAS",

        role: "RUSHER",

        country: "🇵🇪",

        photo: "img/players/dcsebas.png"

      },


      {

        name: "DC.BAEZ",

        role: "SUPPORT",

        country: "🇵🇪",

        photo: "img/players/dcbaez.png"

      }

    ]

  },



  /* =====================================================
     08 - CRAZY RABBITS
  ===================================================== */

  {

    id: "crazy",

    name: "TEAM CRAZY RABBITS",

    tag: "CR",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/cr.png",


    semiPoints: 115,

    semiKills: 65,


    players: [

      {

        name: "CR.JOTAGOD",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/cr1.png"

      },


      {

        name: "CR.ZURDOGG",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/cr2.png"

      },


      {

        name: "CR.SEVEN7",

        role: "GRANADIER",

        country: "🇵🇪",

        photo: "img/players/cr3.png"

      },


      {

        name: "CR.AGUSS",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/cr4.png"

      },


      {

        name: "CR.DHENJI",

        role: "SUPLENTE",

        country: "🇦🇷",

        photo: "img/players/cr5.png"

      },


      {

        name: "CR.YOEL",

        role: "SUPLENTE",

        country: "🇻🇪",

        photo: "img/players/cr6.png"

      }

    ]

  },



  /* =====================================================
     09 - AG STORM B
  ===================================================== */

  {

    id: "ag2",

    name: "AG STORM ESPORT B",

    tag: "AG-B",

    country: "CHILE",

    flag: "🇨🇱",

    logo: "img/ag.png",


    semiPoints: 115,

    semiKills: 62,


    players: [

      {

        name: "AG.ISA",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/ag6.png"

      },


      {

        name: "AG.PATO",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/ag7.png"

      },


      {

        name: "AG.SILVIO",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/ag8.png"

      },


      {

        name: "AG.TEOZN",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/ag9.png"

      }

    ]

  },



  /* =====================================================
     10 - SAIYANS
  ===================================================== */

  {

    id: "sy",

    name: "SAIYANS ESPORT",

    tag: "SA",

    country: "CHILE",

    flag: "🇨🇱",

    logo: "img/saiyans.png",


    semiPoints: 114,

    semiKills: 76,


    players: [

      {

        name: "SY.IGNACIO",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/sa1.png"

      },


      {

        name: "SY.BATMAN",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/sa2.png"

      },


      {

        name: "SY.APELA",

        role: "SUPPORT",

        country: "🇬🇹",

        photo: "img/players/sa3.png"

      },


      {

        name: "SY.TUTTOXP7",

        role: "RUSHER",

        country: "🇨🇱",

        photo: "img/players/sa4.png"

      },


      {

        name: "SY.PIPEZDA",

        role: "GRANADIER E IGL",

        country: "🇨🇱",

        photo: "img/players/sa5.png"

      }

    ]

  },



  /* =====================================================
     11 - LEVELING UP BLACK
  ===================================================== */

  {

    id: "upblack",

    name: "LEVELING UP BLACK",

    tag: "UP",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/up1.png",


    semiPoints: 114,

    semiKills: 73,


    players: [

      {

        name: "UP.ALDABXG",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/up11.png"

      },


      {

        name: "UP.ALEXIS",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/up12.png"

      },


      {

        name: "UP.ORANENSE",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/up13.png"

      },


      {

        name: "UP.SANCHEZ",

        role: "FLEX",

        country: "🇵🇾",

        photo: "img/players/up14.png"

      },


      {

        name: "UP.MARIANO7",

        role: "RUSHER",

        country: "🇦🇷",

        photo: "img/players/up15.png"

      }

    ]

  },



  /* =====================================================
     12 - X7R
  ===================================================== */

  {

    id: "x7r",

    name: "TEAM X7R SPORT",

    tag: "X7R",

    country: "ARGENTINA",

    flag: "🇦🇷",

    logo: "img/x7.png",


    semiPoints: 71,

    semiKills: 35,


    players: [

      {

        name: "X7R.PLAYER1",

        role: "JUGADOR",

        country: "🇦🇷",

        photo: "img/players/x1.png"

      },


      {

        name: "X7R.SOYYOEL",

        role: "RUSHER",

        country: "🇺🇾",

        photo: "img/players/x2.png"

      },


      {

        name: "X7R.B么LAϟ",

        role: "GRANADIER",

        country: "🇦🇷",

        photo: "img/players/x3.png"

      },


      {

        name: "X7R.PLAYER4",

        role: "JUGADOR",

        country: "🇦🇷",

        photo: "img/players/x4.png"

      },


      {

        name: "X7R.PLAYER5",

        role: "JUGADOR",

        country: "🇦🇷",

        photo: "img/players/x5.png"

      },


      {

        name: "X7R.AGUS",

        role: "SUPPORT",

        country: "🇦🇷",

        photo: "img/players/x6.png"

      }

    ]

  }

];



/* =========================================================
   =========================================================
   TABLA OFICIAL DE LA GRAN FINAL
   =========================================================

   ESTA PARTE ES TOTALMENTE INDEPENDIENTE
   DE LA PARTE DE ESCUADRA.

   AQUÍ MODIFICAS:

   - games
   - booyah
   - kills
   - points

   NO TIENES QUE CAMBIAR NADA EN teams.

========================================================= */

const finalTableData = [


  /* AG STORM */

  {

    teamId: "ag",

    games: 5,

    booyah: 1,

    kills: 51,

    points: 76

  },


  /* DC BLUE */

  {

    teamId: "dcblue",

    games: 5,

    booyah: 1,

    kills: 31,

    points: 59

  },


  /* LEVELING UP */

  {

    teamId: "up",

    games: 5,

    booyah: 0,

    kills: 73,

    points: 107

  },


  /* ANDX */

  {

    teamId: "andx",

    games: 5,

    booyah: 1,

    kills: 78,

    points: 115

  },


  /* GA */

  {

    teamId: "ga",

    games: 5,

    booyah: 0,

    kills: 54,

    points: 77

  },


  /* TEAM 04 */

  {

    teamId: "team04",

    games: 5,

    booyah: 1,

    kills: 57,

    points: 86

  },


  /* DC RED */

  {

    teamId: "dcred",

    games: 5,

    booyah: 0,

    kills: 59,

    points: 83

  },


  /* CRAZY RABBITS */

  {

    teamId: "crazy",

    games: 5,

    booyah: 0,

    kills: 8,

    points: 20

  },


  /* AG B */

  {

    teamId: "ag2",

    games: 5,

    booyah: 0,

    kills: 21,

    points: 46

  },


  /* SAIYANS */

  {

    teamId: "sy",

    games: 5,

    booyah: 0,

    kills: 83,

    points: 102

  },


  /* LEVELING BLACK */

  {

    teamId: "upblack",

    games: 5,

    booyah: 1,

    kills: 41,

    points: 60

  },


  /* X7R */

  {

    teamId: "x7r",

    games: 5,

    booyah: 0,

    kills: 7,

    points: 12

  }

];



/* =========================================================
   MVP

   NO SALE NINGÚN EDITOR EN LA WEB.

   PARA CAMBIAR EL MVP
   MODIFICA SOLO ESTA PARTE.
========================================================= */

const mvpData = {

  name:
    "UP.SLOWK1NG",

  teamId:
    "up",

  country:
    "🇺🇾 URUGUAY",

  role:
    "SUPPORT",

  photo:
    "img/players/mvp.png",

  kills:
    31,

  booyah:
    0,

  damage:
    15700,

  kd:
    6.20,

  quote:
    "El jugador que marcó la diferencia, dominó cada partida y dejó su huella en el torneo."

};



/* =========================================================
   ESTADO
========================================================= */

let selectedBestTeamId =
  teams[0]?.id || "";


let selectedSquadId =
  teams[0]?.id || "";



/* =========================================================
   BUSCAR EQUIPO
========================================================= */

function teamById(id) {

  return teams.find(
    team =>
      team.id === id
  );

}



/* =========================================================
   BUSCAR RESULTADO FINAL
========================================================= */

function finalResultById(id) {

  return finalTableData.find(
    result =>
      result.teamId === id
  )

  ||

  {

    teamId:
      id,

    games:
      0,

    booyah:
      0,

    kills:
      0,

    points:
      0

  };

}



/* =========================================================
   INICIALES
========================================================= */

function initials(text) {

  return String(
    text || "FF"
  )

  .split(" ")

  .filter(Boolean)

  .map(
    word =>
      word.charAt(0)
  )

  .slice(
    0,
    2
  )

  .join("")

  .toUpperCase()

  || "FF";

}



/* =========================================================
   NOMBRE DE ARCHIVO
========================================================= */

function safeName(name) {

  return String(
    name || "archivo"
  )

  .replace(
    /[^a-z0-9]+/gi,
    "_"
  )

  .replace(
    /^_|_$/g,
    ""
  )

  .toLowerCase();

}



/* =========================================================
   LOGO HTML
========================================================= */

function logoMarkup(
  team,
  fallbackClass = ""
) {

  if (!team) {

    return `

      <span
        class="${fallbackClass}"
      >

        FF

      </span>

    `;

  }


  return `

    <img

      src="${team.logo}"

      alt="${team.name}"

      onerror="
        this.style.display='none';
        this.nextElementSibling.style.display='grid';
      "

    >


    <span

      class="${fallbackClass}"

      style="display:none;"

    >

      ${initials(
        team.name
      )}

    </span>

  `;

}



/* =========================================================
   FOTO HTML
========================================================= */

function photoMarkup(
  player,
  fallbackClass = "photo-fallback"
) {

  return `

    <img

      src="${player.photo}"

      alt="${player.name}"

      loading="lazy"

      onerror="
        this.style.display='none';
        this.nextElementSibling.style.display='grid';
      "

    >


    <span

      class="${fallbackClass}"

      style="display:none;"

    >

      ${initials(
        player.name
      )}

    </span>

  `;

}



/* =========================================================
   MENSAJE
========================================================= */

function showToast(message) {

  let toast =

    document.getElementById(
      "toast"
    )

    ||

    document.querySelector(
      ".download-status"
    );


  if (!toast) {

    toast =
      document.createElement(
        "div"
      );


    toast.id =
      "toast";


    toast.className =
      "toast download-status";


    document.body.appendChild(
      toast
    );

  }


  toast.textContent =
    message;


  toast.classList.add(
    "show"
  );


  clearTimeout(
    window.__ffToast
  );


  window.__ffToast =
    setTimeout(
      () => {

        toast.classList.remove(
          "show"
        );

      },
      1800
    );

}



/* =========================================================
   RANKING DE LA FINAL

   ORDEN AUTOMÁTICO:

   1. PUNTOS
   2. KILLS
   3. BOOYAH
========================================================= */

function finalRanking() {

  return [
    ...finalTableData
  ]

  .sort(
    (
      a,
      b
    ) =>

      (
        Number(
          b.points
        )

        -

        Number(
          a.points
        )
      )

      ||

      (
        Number(
          b.kills
        )

        -

        Number(
          a.kills
        )
      )

      ||

      (
        Number(
          b.booyah
        )

        -

        Number(
          a.booyah
        )
      )

  );

}



/* =========================================================
   SEMIFINAL + FINAL
========================================================= */

function combinedStats(team) {

  const final =
    finalResultById(
      team.id
    );


  const semiPoints =
    Number(
      team.semiPoints
    )

    || 0;


  const semiKills =
    Number(
      team.semiKills
    )

    || 0;


  const finalPoints =
    Number(
      final.points
    )

    || 0;


  const finalKills =
    Number(
      final.kills
    )

    || 0;


  return {

    semiPoints,

    semiKills,

    finalPoints,

    finalKills,


    totalPoints:

      semiPoints

      +

      finalPoints,


    totalKills:

      semiKills

      +

      finalKills

  };

}



/* =========================================================
   RANKING TOTAL DEL TORNEO
========================================================= */

function totalRanking() {

  return [
    ...teams
  ]

  .sort(
    (
      a,
      b
    ) => {

      const A =
        combinedStats(
          a
        );


      const B =
        combinedStats(
          b
        );


      return (

        (
          B.totalPoints

          -

          A.totalPoints
        )

        ||

        (
          B.totalKills

          -

          A.totalKills
        )

        ||

        (
          finalResultById(
            b.id
          ).booyah

          -

          finalResultById(
            a.id
          ).booyah
        )

      );

    }
  );

}



/* =========================================================
   OBTENER VISTA
========================================================= */

function getViewElement(name) {

  if (
    name ===
    "squads"
  ) {

    return (

      document.getElementById(
        "view-squads"
      )

      ||

      document.getElementById(
        "squads"
      )

    );

  }


  return document.getElementById(
    `view-${name}`
  );

}



/* =========================================================
   ASEGURAR ESTRUCTURA DE TABLA
========================================================= */

function ensureTableStructure() {

  let section =
    document.getElementById(
      "view-table"
    );


  if (!section) {

    section =
      document.createElement(
        "section"
      );


    section.id =
      "view-table";


    section.className =
      "view final-table-professional";


    const squads =
      getViewElement(
        "squads"
      );


    if (
      squads &&
      squads.parentNode
    ) {

      squads.parentNode.insertBefore(
        section,
        squads
      );

    }

    else {

      const main =
        document.querySelector(
          "main"
        );


      if (main) {

        main.appendChild(
          section
        );

      }

    }

  }



  /*
   * SI EL HTML NO TIENE
   * championCard Y finalRanking,
   * JS LOS CREA.
   */

  if (

    !document.getElementById(
      "championCard"
    )

    ||

    !document.getElementById(
      "finalRanking"
    )

  ) {

    section.innerHTML = `


      <div
        class="
          section-heading
          ft-main-heading
        "
      >


        <div>


          <p class="eyebrow">

            <span></span>

            RESULTADOS OFICIALES
            · GRAN FINAL

          </p>


          <h2>

            PUNTAJE

            <b>
              GENERAL
            </b>

          </h2>


          <p class="section-sub">

            12 finalistas
            · un solo campeón
            · ranking automático.

          </p>


        </div>



        <button

          class="
            export-btn
            ft-download-main
          "

          id="downloadTableBtn"

          type="button"

        >


          <span>
            ↓
          </span>


          <div>

            <small>
              EXPORTAR PNG
            </small>

            <b>
              DESCARGAR TABLA
            </b>

          </div>


        </button>


      </div>



      <article

        id="championCard"

        class="champion-card"

      ></article>



      <div class="ranking-box">


        <div class="ranking-head">

          <span>
            RANK
          </span>

          <span>
            EQUIPO
          </span>

          <span>
            BOOYAH
          </span>

          <span>
            JUEGOS
          </span>

          <span>
            KILLS
          </span>

          <span>
            PUNTOS
          </span>

        </div>


        <div
          id="finalRanking"
        ></div>


      </div>

    `;

  }


  section.classList.add(
    "final-table-professional"
  );


  return section;

}



/* =========================================================
   =========================================================
   TABLA OFICIAL DE LA FINAL
   =========================================================
========================================================= */

function renderTable() {

  ensureTableStructure();


  const ranking =
    finalRanking();


  const championResult =
    ranking[0];


  if (!championResult) {

    return;

  }


  const champion =
    teamById(
      championResult.teamId
    );


  if (!champion) {

    return;

  }


  const championCard =
    document.getElementById(
      "championCard"
    );


  const finalRankingBox =
    document.getElementById(
      "finalRanking"
    );


  if (
    !championCard ||
    !finalRankingBox
  ) {

    return;

  }



  /* =====================================================
     CAMPEÓN
  ===================================================== */

  championCard.innerHTML = `


    <div
      class="champion-left"
    >


      <div
        class="champion-identity"
      >


        <div
          class="champion-logo"
        >

          ${logoMarkup(
            champion
          )}

        </div>



        <div
          class="champion-copy"
        >


          <small>

            #01
            · CAMPEÓN
            DE LA GRAN FINAL

          </small>


          <h3>

            ${champion.name}

          </h3>


          <p>

            ${champion.flag}

            ${champion.country}

            ·

            ${champion.tag}

          </p>


        </div>


      </div>



      <div
        class="champion-stats"
      >


        <div>

          <b>

            ${String(
              championResult.booyah
            ).padStart(
              2,
              "0"
            )}

          </b>

          <span>
            BOOYAH
          </span>

        </div>



        <div>

          <b>

            ${String(
              championResult.games
            ).padStart(
              2,
              "0"
            )}

          </b>

          <span>
            JUEGOS
          </span>

        </div>



        <div>

          <b>

            ${championResult.kills}

          </b>

          <span>
            KILLS
          </span>

        </div>



        <div>

          <b>

            ${championResult.points}

          </b>

          <span>
            PUNTOS
          </span>

        </div>


      </div>


    </div>



    <!-- ===================================================
         JUGADORES DEL CAMPEÓN
    ==================================================== -->

    <div
      class="
        champion-roster
        champion-roster-visual
      "
    >


      <div
        class="champion-mini-title"
      >

        <span>
          ESCUADRA CAMPEONA
        </span>

        <i></i>

        <span>

          ${champion.players.length}
          JUGADORES

        </span>

      </div>



      <div
        class="champion-player-photos"
      >


        ${

          champion.players

          .slice(
            0,
            6
          )

          .map(
            player => `


              <div
                class="champion-photo-card"
              >


                <div
                  class="champion-photo-img"
                >

                  ${photoMarkup(
                    player,
                    "champion-photo-fallback"
                  )}

                </div>


                <strong>

                  ${player.name}

                </strong>


                <small>

                  ${player.role || "JUGADOR"}

                </small>


              </div>


            `
          )

          .join("")

        }


      </div>


    </div>

  `;



  /* =====================================================
     TABLA TOP 2 AL TOP 12

     EL TOP 1 YA ESTÁ DESTACADO ARRIBA.
  ===================================================== */

  finalRankingBox.innerHTML =

    ranking

    .slice(
      1
    )

    .map(
      (
        result,
        index
      ) => {


        const team =
          teamById(
            result.teamId
          );


        const rank =
          index + 2;


        return `


          <div
            class="ranking-row"
          >


            <!-- RANK -->

            <div
              class="rank-number"
            >

              #${String(
                rank
              ).padStart(
                2,
                "0"
              )}

            </div>



            <!-- EQUIPO -->

            <div
              class="rank-team"
            >


              <div
                class="rank-logo"
              >

                ${logoMarkup(
                  team
                )}

              </div>


              <div>


                <strong>

                  ${
                    team?.name
                    ||
                    result.teamId
                  }

                </strong>


                <small>

                  ${team?.flag || ""}

                  ${team?.country || ""}

                  ·

                  ${team?.tag || ""}

                </small>


              </div>


            </div>



            <!-- BOOYAH -->

            <div
              class="
                rank-stat
                red
              "
            >

              ${String(
                result.booyah
              ).padStart(
                2,
                "0"
              )}

            </div>



            <!-- JUEGOS -->

            <div
              class="rank-stat"
            >

              ${String(
                result.games
              ).padStart(
                2,
                "0"
              )}

            </div>



            <!-- KILLS -->

            <div
              class="rank-stat"
            >

              ${result.kills}

            </div>



            <!-- PUNTOS -->

            <div
              class="
                rank-stat
                points
              "
            >

              ${result.points}

            </div>


          </div>


        `;

      }
    )

    .join("");



  /* BOTÓN DESCARGAR */

  const downloadButton =

    document.getElementById(
      "downloadTableBtn"
    )

    ||

    document.getElementById(
      "downloadFinalTable"
    );


  if (downloadButton) {

    downloadButton.onclick =
      downloadTablePoster;

  }

}



/* =========================================================
   =========================================================
   MVP
   =========================================================

   NO HAY PANEL DE EDICIÓN.
========================================================= */

function renderMvp() {

  const poster =

    document.getElementById(
      "mvpPoster"
    )

    ||

    document.getElementById(
      "mvpPreview"
    );


  if (!poster) {

    return;

  }


  const team =

    teamById(
      mvpData.teamId
    )

    ||

    teams[0];


  poster.innerHTML = `


    <!-- FOTO -->

    <div
      class="mvp-photo-area"
    >

      ${photoMarkup({

        name:
          mvpData.name,

        photo:
          mvpData.photo

      })}

    </div>



    <!-- INFORMACIÓN -->

    <div
      class="mvp-side"
    >


      <div
        class="mvp-badge"
      >

        MVP

      </div>


      <small
        class="mvp-kicker"
      >

        MOST VALUABLE PLAYER
        · GRAN FINAL

      </small>


      <h3>

        <b>

          ${mvpData.name}

        </b>

      </h3>


      <div
        class="mvp-team-name"
      >

        ${team.name}

      </div>


      <div
        class="mvp-meta"
      >

        ${mvpData.country}

        ·

        ${mvpData.role}

      </div>



      <div
        class="mvp-stats"
      >


        <div>

          <b>
            ${mvpData.kills}
          </b>

          <span>
            KILLS
          </span>

        </div>


        <div>

          <b>
            ${mvpData.booyah}
          </b>

          <span>
            BOOYAH
          </span>

        </div>


        <div>

          <b>
            ${mvpData.damage}
          </b>

          <span>
            DAÑO
          </span>

        </div>


        <div>

          <b>

            ${Number(
              mvpData.kd
            ).toFixed(
              2
            )}

          </b>

          <span>
            K/D
          </span>

        </div>


      </div>



      <p
        class="mvp-quote"
      >

        “${mvpData.quote}”

      </p>


    </div>

  `;



  const button =
    document.getElementById(
      "downloadMvpBtn"
    );


  if (button) {

    button.onclick =
      downloadMvpPoster;

  }

}



/* =========================================================
   SELECTOR DE MEJOR EQUIPO
========================================================= */

function renderBestSelector() {

  const select =

    document.getElementById(
      "bestTeamSelect"
    )

    ||

    document.getElementById(
      "bestAggregateTeam"
    );


  if (!select) {

    return;

  }


  select.innerHTML =

    teams

    .map(
      team => `

        <option
          value="${team.id}"
        >

          ${team.name}

        </option>

      `
    )

    .join("");


  select.value =
    selectedBestTeamId;


  select.onchange =
    event => {

      selectedBestTeamId =
        event.target.value;


      renderBest();

    };

}



/* =========================================================
   =========================================================
   MEJOR EQUIPO
   =========================================================

   SEMIFINAL + FINAL = TOTAL
========================================================= */

function renderBest() {

  const hero =

    document.getElementById(
      "bestTeamHero"
    )

    ||

    document.getElementById(
      "bestAggregatePreview"
    );


  const rankingBox =

    document.getElementById(
      "totalRanking"
    )

    ||

    document.getElementById(
      "aggregateRanking"
    );


  if (
    !hero ||
    !rankingBox
  ) {

    return;

  }


  const team =

    teamById(
      selectedBestTeamId
    )

    ||

    teams[0];


  selectedBestTeamId =
    team.id;


  const stats =
    combinedStats(
      team
    );


  const ranking =
    totalRanking();


  const position =

    ranking.findIndex(
      item =>
        item.id ===
        team.id
    )

    + 1;



  /* =====================================================
     TARJETA DEL EQUIPO SELECCIONADO
  ===================================================== */

  hero.innerHTML = `


    <div
      class="best-main"
    >


      <div
        class="best-logo"
      >

        ${logoMarkup(
          team
        )}

      </div>



      <div
        class="best-main-copy"
      >


        <small>

          POSICIÓN GENERAL
          ·
          #${String(
            position
          ).padStart(
            2,
            "0"
          )}

        </small>


        <h3>

          ${team.name}

        </h3>


        <p>

          ${team.flag}

          ${team.country}

          ·

          ${team.tag}

        </p>


      </div>



      <div
        class="best-rank"
      >


        <b>

          #${String(
            position
          ).padStart(
            2,
            "0"
          )}

        </b>


        <span>
          TOP GENERAL
        </span>


      </div>


    </div>



    <!-- ===================================================
         SEMIFINAL + FINAL = TOTAL
    ==================================================== -->

    <div
      class="stage-grid"
    >


      <!-- SEMIFINAL -->

      <div
        class="stage"
      >

        <small>
          SEMIFINAL
        </small>


        <div
          class="stage-values"
        >


          <div>

            <b>

              ${stats.semiPoints}

            </b>

            <span>
              PUNTOS
            </span>

          </div>


          <div>

            <b>

              ${stats.semiKills}

            </b>

            <span>
              KILLS
            </span>

          </div>


        </div>


      </div>



      <div
        class="math-symbol"
      >

        +

      </div>



      <!-- FINAL -->

      <div
        class="stage"
      >

        <small>
          FINAL
        </small>


        <div
          class="stage-values"
        >


          <div>

            <b>

              ${stats.finalPoints}

            </b>

            <span>
              PUNTOS
            </span>

          </div>


          <div>

            <b>

              ${stats.finalKills}

            </b>

            <span>
              KILLS
            </span>

          </div>


        </div>


      </div>



      <div
        class="math-symbol"
      >

        =

      </div>



      <!-- TOTAL -->

      <div
        class="
          stage
          total
        "
      >

        <small>
          TOTAL TORNEO
        </small>


        <div
          class="stage-values"
        >


          <div>

            <b>

              ${stats.totalPoints}

            </b>

            <span>
              PUNTOS
            </span>

          </div>


          <div>

            <b>

              ${stats.totalKills}

            </b>

            <span>
              KILLS
            </span>

          </div>


        </div>


      </div>


    </div>



    <button

      class="best-open-btn"

      type="button"

      data-open-team="${team.id}"

    >

      VER ESCUADRA
      +
      RESULTADO COMPLETO
      →

    </button>

  `;



  const openButton =
    hero.querySelector(
      "[data-open-team]"
    );


  if (openButton) {

    openButton.onclick =
      () =>

        openTeamDetail(
          team.id
        );

  }



  /* =====================================================
     TOP 1 AL TOP 12
  ===================================================== */

  rankingBox.innerHTML =

    ranking

    .map(
      (
        row,
        index
      ) => {


        const result =
          combinedStats(
            row
          );


        return `


          <div

            class="
              total-row

              ${
                index === 0
                  ? "top1"
                  : ""
              }

              ${
                row.id ===
                team.id
                  ? "selected"
                  : ""
              }
            "

            data-team-row="${row.id}"

          >


            <!-- TOP -->

            <div
              class="total-rank"
            >

              #${String(
                index + 1
              ).padStart(
                2,
                "0"
              )}

            </div>



            <!-- EQUIPO -->

            <div
              class="total-team"
            >


              <div
                class="total-logo"
              >

                ${logoMarkup(
                  row
                )}

              </div>


              <div>

                <strong>

                  ${row.name}

                </strong>

                <small>

                  ${row.flag}

                  ${row.country}

                </small>

              </div>


            </div>



            <!-- SEMI PUNTOS -->

            <div
              class="total-cell"
            >

              ${result.semiPoints}

            </div>



            <!-- FINAL PUNTOS -->

            <div
              class="total-cell"
            >

              ${result.finalPoints}

            </div>



            <!-- TOTAL PUNTOS -->

            <div
              class="
                total-cell
                total-points
              "
            >

              ${result.totalPoints}

            </div>



            <!-- SEMI KILLS -->

            <div
              class="total-cell"
            >

              ${result.semiKills}

            </div>



            <!-- FINAL KILLS -->

            <div
              class="total-cell"
            >

              ${result.finalKills}

            </div>



            <!-- TOTAL KILLS -->

            <div
              class="
                total-cell
                total-kills
              "
            >

              ${result.totalKills}

            </div>


          </div>


        `;

      }
    )

    .join("");



  /* =====================================================
     CLICK EN CUALQUIER EQUIPO
  ===================================================== */

  rankingBox

  .querySelectorAll(
    "[data-team-row]"
  )

  .forEach(
    row => {


      row.onclick =
        () => {


          selectedBestTeamId =
            row.dataset.teamRow;


          const select =

            document.getElementById(
              "bestTeamSelect"
            )

            ||

            document.getElementById(
              "bestAggregateTeam"
            );


          if (select) {

            select.value =
              selectedBestTeamId;

          }


          renderBest();


          openTeamDetail(
            selectedBestTeamId
          );

        };

    }
  );



  /* DESCARGAR */

  const button =
    document.getElementById(
      "downloadBestBtn"
    );


  if (button) {

    button.onclick =
      () =>

        downloadBestPoster(
          selectedBestTeamId
        );

  }

}



/* =========================================================
   SELECTOR DE ESCUADRAS
========================================================= */

function renderSquadSelector() {

  const holder =

    document.getElementById(
      "squadSelector"
    )

    ||

    document.getElementById(
      "selector"
    );


  if (!holder) {

    return;

  }


  holder.innerHTML =

    teams

    .map(
      team => `


        <div
          class="squad-choice"
        >


          <button

            type="button"

            class="
              squad-tab

              ${
                team.id ===
                selectedSquadId

                  ? "active"

                  : ""
              }
            "

            data-squad="${team.id}"

          >


            <span
              class="squad-tab-logo"
            >

              ${logoMarkup(
                team
              )}

            </span>


            <span
              class="squad-tab-name"
            >

              <strong>

                ${team.tag}

              </strong>


              <span>

                ${team.name}

              </span>

            </span>


          </button>



          <button

            type="button"

            class="squad-download"

            data-download-squad="${team.id}"

            title="Descargar ${team.name}"

          >

            ↓

          </button>


        </div>


      `
    )

    .join("");



  /* =====================================================
     CAMBIAR EQUIPO
  ===================================================== */

  holder

  .querySelectorAll(
    "[data-squad]"
  )

  .forEach(
    button => {


      button.onclick =
        () => {


          selectedSquadId =
            button.dataset.squad;


          renderSquadSelector();


          renderSquadPanel(
            selectedSquadId
          );

        };

    }
  );



  /* =====================================================
     DESCARGAR EQUIPO
  ===================================================== */

  holder

  .querySelectorAll(
    "[data-download-squad]"
  )

  .forEach(
    button => {


      button.onclick =
        event => {


          event.preventDefault();


          event.stopPropagation();


          downloadSquadPoster(
            button.dataset.downloadSquad
          );

        };

    }
  );

}



/* =========================================================
   =========================================================
   ESCUADRA
   =========================================================
========================================================= */

function renderSquadPanel(id) {

  const team =
    teamById(
      id
    );


  if (!team) {

    return;

  }


  /*
   * LOS PUNTOS DE LA ESCUADRA
   * AHORA VIENEN DE finalTableData.
   *
   * ASÍ TODO COINCIDE CON LA TABLA.
   */

  const final =
    finalResultById(
      team.id
    );


  const panel =

    document.getElementById(
      "squadPanel"
    )

    ||

    document.querySelector(
      ".roster-shell"
    );


  if (!panel) {

    return;

  }


  panel.innerHTML = `


    <!-- ===================================================
         EQUIPO
    ==================================================== -->

    <div
      class="squad-top"
    >


      <div
        class="squad-identity"
      >


        <div
          class="squad-logo"
        >

          ${logoMarkup(
            team
          )}

        </div>


        <div>


          <small>

            ROSTER OFICIAL
            · GRAN FINAL

          </small>


          <h3>

            ${team.name}

          </h3>


          <p>

            ${team.flag}

            ${team.country}

            ·

            ${team.tag}

          </p>


        </div>


      </div>



      <!-- =================================================
           RESULTADO DE LA FINAL
      ================================================== -->

      <div
        class="squad-stat-grid"
      >


        <div>

          <b>

            ${final.points}

          </b>

          <span>
            PUNTOS
          </span>

        </div>


        <div>

          <b>

            ${final.kills}

          </b>

          <span>
            KILLS
          </span>

        </div>


        <div>

          <b>

            ${String(
              final.booyah
            ).padStart(
              2,
              "0"
            )}

          </b>

          <span>
            BOOYAH
          </span>

        </div>


        <div>

          <b>

            ${String(
              team.players.length
            ).padStart(
              2,
              "0"
            )}

          </b>

          <span>
            JUGADORES
          </span>

        </div>


      </div>


    </div>



    <div
      class="roster-divider"
    >

      <span>
        LINEUP
      </span>

      <i></i>

      <span>
        PAÍS · ROL · PERFIL
      </span>

    </div>



    <!-- ===================================================
         JUGADORES
    ==================================================== -->

    <div
      class="players"
    >


      ${

        team.players

        .map(
          (
            player,
            index
          ) => `


            <article
              class="player-card"
            >


              <div
                class="player-photo"
              >

                ${photoMarkup(
                  player,
                  "player-fallback"
                )}

              </div>



              <div
                class="player-info"
              >


                <div
                  class="
                    player-head
                    player-info-top
                  "
                >


                  <b
                    class="player-name"
                  >

                    ${player.name}

                  </b>


                  <span
                    class="player-country"
                  >

                    ${player.country || "—"}

                  </span>


                </div>



                <div
                  class="player-role"
                >

                  ${player.role || "JUGADOR"}

                </div>



                <div
                  class="player-id"
                >

                  PLAYER

                  ${String(
                    index + 1
                  ).padStart(
                    2,
                    "0"
                  )}

                  · OFFICIAL ROSTER

                </div>


              </div>


            </article>


          `
        )

        .join("")

      }


    </div>



    <button

      class="
        panel-download
        download-squad-btn
      "

      id="downloadActiveSquad"

      type="button"

    >

      ↓ DESCARGAR ESCUADRA

    </button>

  `;



  const button =
    document.getElementById(
      "downloadActiveSquad"
    );


  if (button) {

    button.onclick =
      () =>

        downloadSquadPoster(
          team.id
        );

  }

}



/* =========================================================
   =========================================================
   DETALLE DEL EQUIPO
   =========================================================

   SE ABRE DESDE MEJOR EQUIPO.
========================================================= */

function openTeamDetail(id) {

  const team =
    teamById(
      id
    );


  if (!team) {

    return;

  }


  const modal =
    document.getElementById(
      "teamDetail"
    );


  const content =
    document.getElementById(
      "teamDetailContent"
    );


  /*
   * SI TU HTML TODAVÍA
   * NO TIENE EL MODAL,
   * ABRE DIRECTAMENTE ESCUADRA.
   */

  if (
    !modal ||
    !content
  ) {

    selectedSquadId =
      team.id;


    renderSquadSelector();


    renderSquadPanel(
      team.id
    );


    switchView(
      "squads"
    );


    return;

  }



  const ranking =
    totalRanking();


  const position =

    ranking.findIndex(
      row =>
        row.id ===
        team.id
    )

    + 1;


  const stats =
    combinedStats(
      team
    );



  content.innerHTML = `


    <!-- HEADER -->

    <div
      class="detail-header"
    >


      <div
        class="detail-logo"
      >

        ${logoMarkup(
          team
        )}

      </div>


      <div>


        <small>

          PÁGINA DE EQUIPO
          · RESULTADO ACUMULADO

        </small>


        <h2>

          ${team.name}

        </h2>


        <p>

          ${team.flag}

          ${team.country}

          ·

          ${team.tag}

        </p>


      </div>



      <div
        class="detail-rank"
      >

        #${String(
          position
        ).padStart(
          2,
          "0"
        )}

        <small>
          TOP GENERAL
        </small>

      </div>


    </div>



    <!-- ESTADÍSTICAS -->

    <div
      class="detail-metrics"
    >


      <div>

        <b>
          ${stats.totalPoints}
        </b>

        <span>
          PUNTOS TOTALES
        </span>

      </div>


      <div>

        <b>
          ${stats.totalKills}
        </b>

        <span>
          KILLS TOTALES
        </span>

      </div>


      <div>

        <b>
          ${stats.semiPoints}
        </b>

        <span>
          SEMI PUNTOS
        </span>

      </div>


      <div>

        <b>
          ${stats.finalPoints}
        </b>

        <span>
          FINAL PUNTOS
        </span>

      </div>


      <div>

        <b>
          ${stats.semiKills}
        </b>

        <span>
          SEMI KILLS
        </span>

      </div>


      <div>

        <b>
          ${stats.finalKills}
        </b>

        <span>
          FINAL KILLS
        </span>

      </div>


    </div>



    <!-- ETAPAS -->

    <div
      class="detail-stages"
    >


      <div
        class="detail-stage"
      >

        <h4>
          SEMIFINAL
        </h4>

        <p>
          Resultado de semifinal
        </p>

        <strong>

          ${stats.semiPoints}
          PTS

          ·

          ${stats.semiKills}
          KILLS

        </strong>

      </div>



      <div
        class="detail-stage"
      >

        <h4>
          FINAL
        </h4>

        <p>
          Resultado de Gran Final
        </p>

        <strong>

          ${stats.finalPoints}
          PTS

          ·

          ${stats.finalKills}
          KILLS

        </strong>

      </div>



      <div
        class="detail-stage"
      >

        <h4>
          TOTAL
        </h4>

        <p>
          Semifinal + Final
        </p>

        <strong>

          ${stats.totalPoints}
          PTS

          ·

          ${stats.totalKills}
          KILLS

        </strong>

      </div>


    </div>



    <div
      class="roster-divider"
    >

      <span>
        ESCUADRA OFICIAL
      </span>

      <i></i>

      <span>

        ${team.players.length}
        JUGADORES

      </span>

    </div>



    <!-- JUGADORES -->

    <div
      class="detail-roster"
    >


      ${

        team.players

        .map(
          player => `


            <article
              class="detail-player"
            >


              <div
                class="detail-player-photo"
              >

                ${photoMarkup(
                  player,
                  "photo-fallback"
                )}

              </div>


              <div
                class="detail-player-info"
              >

                <strong>

                  ${player.name}

                </strong>


                <span>

                  ${player.role || "JUGADOR"}

                  ·

                  ${player.country || "—"}

                </span>


              </div>


            </article>


          `
        )

        .join("")

      }


    </div>



    <button

      class="detail-download"

      id="downloadDetailTeam"

      type="button"

    >

      ↓ DESCARGAR RESULTADO DE EQUIPO

    </button>

  `;



  modal.classList.add(
    "show"
  );


  modal.setAttribute(
    "aria-hidden",
    "false"
  );


  document.body.classList.add(
    "modal-open"
  );



  const button =
    document.getElementById(
      "downloadDetailTeam"
    );


  if (button) {

    button.onclick =
      () =>

        downloadBestPoster(
          team.id
        );

  }

}



/* =========================================================
   CERRAR DETALLE
========================================================= */

function closeTeamDetail() {

  const modal =
    document.getElementById(
      "teamDetail"
    );


  if (!modal) {

    return;

  }


  modal.classList.remove(
    "show"
  );


  modal.setAttribute(
    "aria-hidden",
    "true"
  );


  document.body.classList.remove(
    "modal-open"
  );

}



/* =========================================================
   =========================================================
   NAVEGACIÓN
   =========================================================

   TABLA
   MVP
   MEJOR EQUIPO
   ESCUADRA

   TODO DESBLOQUEADO.
========================================================= */

function switchView(name) {

  const buttons =
    document.querySelectorAll(
      ".nav-card, .menu-card"
    );


  buttons.forEach(
    button => {

      button.classList.toggle(

        "active",

        button.dataset.view ===
        name

      );

    }
  );



  [
    "table",
    "mvp",
    "best",
    "squads"
  ]

  .forEach(
    viewName => {


      const view =
        getViewElement(
          viewName
        );


      if (!view) {

        return;

      }


      const active =
        viewName ===
        name;


      view.classList.toggle(

        "active-view",

        active

      );


      view.style.display =

        active

          ? "block"

          : "none";

    }
  );



  const target =
    getViewElement(
      name
    );


  if (target) {

    target.scrollIntoView({

      behavior:
        "smooth",

      block:
        "start"

    });

  }

}



/* =========================================================
   PREPARAR BOTONES
========================================================= */

function setupNavigation() {

  document

  .querySelectorAll(
    ".nav-card, .menu-card"
  )

  .forEach(
    button => {


      /*
       * QUITAR LOCKED
       */

      button.classList.remove(
        "locked"
      );


      button.removeAttribute(
        "aria-disabled"
      );


      /*
       * CAMBIAR 🔒 POR OPEN
       */

      const status =
        button.querySelector(
          ":scope > strong"
        );


      if (status) {

        status.textContent =
          "OPEN";

      }


      /*
       * CLICK
       */

      button.onclick =
        () =>

          switchView(
            button.dataset.view
          );

    }
  );

}



/* =========================================================
   CARGAR IMAGEN CANVAS
========================================================= */

function loadCanvasImage(src) {

  return new Promise(
    resolve => {


      const image =
        new Image();


      image.onload =
        () =>

          resolve(
            image
          );


      image.onerror =
        () =>

          resolve(
            null
          );


      image.src =
        src;

    }
  );

}



/* =========================================================
   DIBUJAR IMAGEN SIN RECORTAR
========================================================= */

function drawContain(
  ctx,
  image,
  x,
  y,
  width,
  height
) {

  const scale =

    Math.min(

      width /
      image.width,

      height /
      image.height

    );


  const w =
    image.width *
    scale;


  const h =
    image.height *
    scale;


  ctx.drawImage(

    image,

    x +
    (
      width -
      w
    ) / 2,

    y +
    (
      height -
      h
    ) / 2,

    w,

    h

  );

}



/* =========================================================
   BASE DE IMAGEN
========================================================= */

function drawBase(
  ctx,
  width,
  height,
  title,
  subtitle
) {

  const bg =

    ctx.createLinearGradient(

      0,
      0,

      width,
      height

    );


  bg.addColorStop(
    0,
    "#16070a"
  );


  bg.addColorStop(
    .48,
    "#09090d"
  );


  bg.addColorStop(
    1,
    "#050507"
  );


  ctx.fillStyle =
    bg;


  ctx.fillRect(

    0,
    0,

    width,
    height

  );



  /* BORDE */

  ctx.strokeStyle =
    "rgba(239,16,36,.55)";


  ctx.lineWidth =
    2;


  ctx.strokeRect(

    25,
    25,

    width - 50,
    height - 50

  );



  /* MARCA */

  ctx.fillStyle =
    "#ef1024";


  ctx.font =
    "900 22px Arial";


  ctx.fillText(

    "FREE FIRE ESPORTS LEAGUE",

    75,
    72

  );



  ctx.fillStyle =
    "#777";


  ctx.font =
    "700 11px Arial";


  ctx.fillText(

    "GRAN FINAL · 2026",

    75,
    94

  );



  /* TITULO */

  ctx.fillStyle =
    "#fff";


  ctx.font =
    "900 58px Arial";


  ctx.fillText(

    title,

    75,
    155

  );



  ctx.fillStyle =
    "#777";


  ctx.font =
    "700 12px Arial";


  ctx.fillText(

    subtitle,

    76,
    180

  );

}



/* =========================================================
   GUARDAR CANVAS
========================================================= */

function saveCanvas(
  canvas,
  name
) {

  const link =
    document.createElement(
      "a"
    );


  link.download =
    name;


  link.href =
    canvas.toDataURL(
      "image/png"
    );


  document.body.appendChild(
    link
  );


  link.click();


  link.remove();


  showToast(
    "IMAGEN DESCARGADA"
  );

}



/* =========================================================
   =========================================================
   DESCARGAR TABLA
   =========================================================
========================================================= */

async function downloadTablePoster() {

  showToast(
    "GENERANDO TABLA..."
  );


  const ranking =
    finalRanking();


  const championResult =
    ranking[0];


  const champion =
    teamById(
      championResult.teamId
    );


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.width =
    1600;


  canvas.height =
    1500;


  const ctx =
    canvas.getContext(
      "2d"
    );


  drawBase(

    ctx,

    1600,

    1500,

    "PUNTAJE GENERAL",

    "GRAN FINAL · 12 EQUIPOS"

  );



  /* =====================================================
     CAMPEÓN
  ===================================================== */

  ctx.fillStyle =
    "rgba(226,194,110,.12)";


  ctx.fillRect(

    60,
    205,

    1480,
    190

  );


  const championLogo =
    await loadCanvasImage(
      champion?.logo
    );


  if (championLogo) {

    drawContain(

      ctx,

      championLogo,

      90,
      235,

      120,
      120

    );

  }



  ctx.fillStyle =
    "#e2c26e";


  ctx.font =
    "900 23px Arial";


  ctx.fillText(

    "#01 CAMPEÓN",

    240,
    255

  );



  ctx.fillStyle =
    "#fff";


  ctx.font =
    "900 42px Arial";


  ctx.fillText(

    champion?.name

    ||

    championResult.teamId,

    240,
    305

  );



  ctx.font =
    "900 22px Arial";


  ctx.fillText(

    `BOOYAH ${String(
      championResult.booyah
    ).padStart(
      2,
      "0"
    )}   JUEGOS ${String(
      championResult.games
    ).padStart(
      2,
      "0"
    )}   KILLS ${championResult.kills}   PUNTOS ${championResult.points}`,

    240,
    348

  );



  /* =====================================================
     HEADER TABLA
  ===================================================== */

  ctx.fillStyle =
    "#15140f";


  ctx.fillRect(

    60,
    430,

    1480,
    42

  );


  ctx.fillStyle =
    "#d8d8dc";


  ctx.font =
    "900 13px Arial";


  ctx.fillText(
    "RANK",
    80,
    457
  );


  ctx.fillText(
    "EQUIPOS",
    235,
    457
  );


  ctx.fillText(
    "BOOYAH",
    1060,
    457
  );


  ctx.fillText(
    "JUEGOS",
    1190,
    457
  );


  ctx.fillText(
    "KILLS",
    1320,
    457
  );


  ctx.fillText(
    "PUNTOS",
    1440,
    457
  );



  /* =====================================================
     TOP 2 - TOP 12
  ===================================================== */

  for (

    let i = 1;

    i < ranking.length;

    i++

  ) {


    const result =
      ranking[i];


    const team =
      teamById(
        result.teamId
      );


    const y =

      490

      +

      (
        i - 1
      )

      *

      78;



    /* FILA */

    const rowBg =

      ctx.createLinearGradient(

        60,
        y,

        1540,
        y

      );


    rowBg.addColorStop(
      0,
      "#0d0d0e"
    );


    rowBg.addColorStop(
      1,
      "#6d5728"
    );


    ctx.fillStyle =
      rowBg;


    ctx.fillRect(

      60,
      y,

      1480,
      64

    );



    /* RANK */

    ctx.fillStyle =
      "#fff";


    ctx.font =
      "900 24px Arial";


    ctx.fillText(

      `#${String(
        i + 1
      ).padStart(
        2,
        "0"
      )}`,

      80,
      y + 40

    );



    /* LOGO */

    const logo =
      await loadCanvasImage(
        team?.logo
      );


    if (logo) {

      drawContain(

        ctx,

        logo,

        165,
        y + 8,

        48,
        48

      );

    }



    /* NOMBRE */

    ctx.font =
      "900 21px Arial";


    ctx.fillText(

      team?.name

      ||

      result.teamId,

      235,
      y + 39

    );



    /* BOOYAH */

    ctx.fillStyle =
      "#e2c26e";


    ctx.fillText(

      String(
        result.booyah
      ).padStart(
        2,
        "0"
      ),

      1080,
      y + 39

    );



    /* JUEGOS */

    ctx.fillStyle =
      "#fff";


    ctx.fillText(

      String(
        result.games
      ).padStart(
        2,
        "0"
      ),

      1210,
      y + 39

    );



    /* KILLS */

    ctx.fillText(

      String(
        result.kills
      ),

      1330,
      y + 39

    );



    /* PUNTOS */

    ctx.font =
      "900 24px Arial";


    ctx.fillText(

      String(
        result.points
      ),

      1450,
      y + 39

    );

  }



  /* FOOTER */

  ctx.textAlign =
    "center";


  ctx.fillStyle =
    "#e2c26e";


  ctx.font =
    "900 13px Arial";


  ctx.fillText(

    "FREE FIRE ESPORTS · GRAN FINAL · 12 FINALISTAS",

    800,
    1440

  );


  ctx.textAlign =
    "left";


  saveCanvas(

    canvas,

    "tabla_gran_final.png"

  );

}



/* =========================================================
   ALIAS
========================================================= */

const downloadOfficialFinalTable =
  downloadTablePoster;



/* =========================================================
   =========================================================
   DESCARGAR MVP
   =========================================================
========================================================= */

async function downloadMvpPoster() {

  showToast(
    "GENERANDO MVP..."
  );


  const team =

    teamById(
      mvpData.teamId
    )

    ||

    teams[0];


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.width =
    1200;


  canvas.height =
    1500;


  const ctx =
    canvas.getContext(
      "2d"
    );



  /* FONDO */

  const bg =

    ctx.createLinearGradient(

      0,
      0,

      1200,
      1500

    );


  bg.addColorStop(
    0,
    "#07121d"
  );


  bg.addColorStop(
    .5,
    "#081724"
  );


  bg.addColorStop(
    1,
    "#050507"
  );


  ctx.fillStyle =
    bg;


  ctx.fillRect(

    0,
    0,

    1200,
    1500

  );



  /* MVP GRANDE */

  ctx.fillStyle =
    "rgba(255,255,255,.08)";


  ctx.font =
    "900 270px Arial";


  ctx.fillText(

    "MVP",

    40,
    280

  );



  /* FOTO */

  const image =
    await loadCanvasImage(
      mvpData.photo
    );


  if (image) {

    drawContain(

      ctx,

      image,

      40,
      210,

      760,
      1120

    );

  }



  /* TEXTO */

  ctx.fillStyle =
    "#ef1024";


  ctx.font =
    "900 24px Arial";


  ctx.fillText(

    "MOST VALUABLE PLAYER",

    780,
    340

  );



  ctx.fillStyle =
    "#fff";


  ctx.font =
    "900 55px Arial";


  ctx.fillText(

    mvpData.name,

    780,
    420

  );



  ctx.fillStyle =
    "#ef1024";


  ctx.font =
    "900 20px Arial";


  ctx.fillText(

    team.name,

    780,
    465

  );



  ctx.fillStyle =
    "#aaa";


  ctx.font =
    "700 13px Arial";


  ctx.fillText(

    `${mvpData.country} · ${mvpData.role}`,

    780,
    495

  );



  /* ESTADÍSTICAS */

  const stats = [

    [
      "KILLS",
      mvpData.kills
    ],

    [
      "BOOYAH",
      mvpData.booyah
    ],

    [
      "DAÑO",
      mvpData.damage
    ],

    [
      "K/D",

      Number(
        mvpData.kd
      ).toFixed(
        2
      )
    ]

  ];



  stats.forEach(
    (
      stat,
      index
    ) => {


      const y =
        575

        +

        index *
        130;


      ctx.fillStyle =
        "#101014";


      ctx.fillRect(

        780,
        y,

        330,
        94

      );


      ctx.strokeStyle =
        "rgba(255,255,255,.08)";


      ctx.strokeRect(

        780,
        y,

        330,
        94

      );


      ctx.fillStyle =
        "#fff";


      ctx.font =
        "900 31px Arial";


      ctx.fillText(

        String(
          stat[1]
        ),

        800,
        y + 42

      );


      ctx.fillStyle =
        "#777";


      ctx.font =
        "700 9px Arial";


      ctx.fillText(

        stat[0],

        800,
        y + 66

      );

    }
  );



  ctx.fillStyle =
    "#ef1024";


  ctx.font =
    "900 18px Arial";


  ctx.fillText(

    "GRAN FINAL · 2026",

    70,
    1420

  );


  saveCanvas(

    canvas,

    "mvp_gran_final.png"

  );

}



/* =========================================================
   =========================================================
   DESCARGAR MEJOR EQUIPO
   =========================================================
========================================================= */

async function downloadBestPoster(
  teamId =
    selectedBestTeamId
) {

  showToast(
    "GENERANDO RESULTADO..."
  );


  const team =

    teamById(
      teamId
    )

    ||

    teams[0];


  const ranking =
    totalRanking();


  const rank =

    ranking.findIndex(
      item =>
        item.id ===
        team.id
    )

    + 1;


  const stats =
    combinedStats(
      team
    );


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.width =
    1600;


  canvas.height =
    1000;


  const ctx =
    canvas.getContext(
      "2d"
    );


  drawBase(

    ctx,

    1600,

    1000,

    "MEJOR EQUIPO",

    "SEMIFINAL + FINAL · RESULTADO ACUMULADO"

  );



  /* LOGO */

  const logo =
    await loadCanvasImage(
      team.logo
    );


  if (logo) {

    drawContain(

      ctx,

      logo,

      75,
      220,

      150,
      150

    );

  }



  /* NOMBRE */

  ctx.fillStyle =
    "#fff";


  ctx.font =
    "900 55px Arial";


  ctx.fillText(

    team.name,

    260,
    280

  );



  /* TOP */

  ctx.fillStyle =
    "#e2c26e";


  ctx.font =
    "900 30px Arial";


  ctx.fillText(

    `TOP #${String(
      rank
    ).padStart(
      2,
      "0"
    )}`,

    260,
    325

  );



  ctx.fillStyle =
    "#777";


  ctx.font =
    "700 13px Arial";


  ctx.fillText(

    `${team.flag} ${team.country} · ${team.tag}`,

    260,
    352

  );



  /* CARDS */

  const cards = [

    [
      "SEMIFINAL PTS",
      stats.semiPoints
    ],

    [
      "FINAL PTS",
      stats.finalPoints
    ],

    [
      "TOTAL PTS",
      stats.totalPoints
    ],

    [
      "SEMIFINAL KILLS",
      stats.semiKills
    ],

    [
      "FINAL KILLS",
      stats.finalKills
    ],

    [
      "TOTAL KILLS",
      stats.totalKills
    ]

  ];



  cards.forEach(
    (
      item,
      index
    ) => {


      const column =
        index % 3;


      const row =
        Math.floor(
          index / 3
        );


      const x =

        75

        +

        column *
        490;


      const y =

        455

        +

        row *
        165;


      const totalCard =

        index === 2

        ||

        index === 5;



      ctx.fillStyle =

        totalCard

          ? "rgba(226,194,110,.10)"

          : "#101014";


      ctx.fillRect(

        x,
        y,

        440,
        125

      );


      ctx.strokeStyle =

        totalCard

          ? "rgba(226,194,110,.35)"

          : "rgba(255,255,255,.08)";


      ctx.strokeRect(

        x,
        y,

        440,
        125

      );


      ctx.fillStyle =

        totalCard

          ? "#e2c26e"

          : "#fff";


      ctx.font =
        "900 36px Arial";


      ctx.fillText(

        String(
          item[1]
        ),

        x + 20,
        y + 54

      );


      ctx.fillStyle =
        "#777";


      ctx.font =
        "700 10px Arial";


      ctx.fillText(

        item[0],

        x + 20,
        y + 82

      );

    }
  );


  saveCanvas(

    canvas,

    `mejor_equipo_${safeName(
      team.name
    )}.png`

  );

}



/* =========================================================
   =========================================================
   DESCARGAR ESCUADRA
   =========================================================
========================================================= */

async function downloadSquadPoster(id) {

  showToast(
    "GENERANDO ESCUADRA..."
  );


  const team =
    teamById(
      id
    );


  if (!team) {

    return;

  }


  const final =
    finalResultById(
      team.id
    );


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.width =
    1800;


  canvas.height =
    1100;


  const ctx =
    canvas.getContext(
      "2d"
    );


  drawBase(

    ctx,

    1800,

    1100,

    team.name,

    `${team.flag} ${team.country} · ROSTER OFICIAL`

  );



  /* LOGO */

  const logo =
    await loadCanvasImage(
      team.logo
    );


  if (logo) {

    drawContain(

      ctx,

      logo,

      1560,
      55,

      160,
      160

    );

  }



  /* ESTADÍSTICAS */

  ctx.fillStyle =
    "#fff";


  ctx.font =
    "900 22px Arial";


  ctx.fillText(

    `PUNTOS ${final.points}   KILLS ${final.kills}   BOOYAH ${final.booyah}`,

    75,
    230

  );



  const gap =
    16;


  const count =
    team.players.length;


  const cardWidth =

    (
      1640

      -

      gap *
      (
        count -
        1
      )
    )

    /

    count;



  /* =====================================================
     JUGADORES
  ===================================================== */

  for (

    let i = 0;

    i < count;

    i++

  ) {


    const player =
      team.players[i];


    const x =

      80

      +

      i *
      (
        cardWidth +
        gap
      );


    const y =
      320;


    const height =
      650;



    /* CARD */

    ctx.fillStyle =
      "#101014";


    ctx.fillRect(

      x,
      y,

      cardWidth,
      height

    );


    ctx.strokeStyle =
      "rgba(255,255,255,.09)";


    ctx.strokeRect(

      x,
      y,

      cardWidth,
      height

    );



    /* FOTO */

    const image =
      await loadCanvasImage(
        player.photo
      );


    if (image) {

      drawContain(

        ctx,

        image,

        x + 6,
        y + 6,

        cardWidth - 12,
        height - 135

      );

    }



    /* INFORMACIÓN */

    ctx.fillStyle =
      "rgba(7,7,9,.94)";


    ctx.fillRect(

      x,

      y +
      height -
      135,

      cardWidth,

      135

    );


    ctx.fillStyle =
      "#fff";


    ctx.font =
      "900 20px Arial";


    ctx.fillText(

      player.name,

      x + 10,

      y +
      height -
      82

    );


    ctx.fillStyle =
      "#ef1024";


    ctx.font =
      "900 9px Arial";


    ctx.fillText(

      player.role ||
      "JUGADOR",

      x + 10,

      y +
      height -
      56

    );


    ctx.fillStyle =
      "#888";


    ctx.font =
      "700 10px Arial";


    ctx.fillText(

      player.country ||
      "—",

      x + 10,

      y +
      height -
      32

    );

  }



  saveCanvas(

    canvas,

    `escuadra_${safeName(
      team.name
    )}.png`

  );

}



/* =========================================================
   COMPATIBILIDAD CON CÓDIGOS ANTERIORES
========================================================= */

const downloadSquadImage =
  downloadSquadPoster;



/* =========================================================
   =========================================================
   ESTILOS NUEVOS DESDE JAVASCRIPT
   =========================================================

   ESTO MEJORA LA PARTE DEL CAMPEÓN
   SIN OBLIGARTE A MODIFICAR final.css.
========================================================= */

function injectFinalJsStyles() {

  if (

    document.getElementById(
      "final-js-unified-styles"
    )

  ) {

    return;

  }


  const style =
    document.createElement(
      "style"
    );


  style.id =
    "final-js-unified-styles";


  style.textContent = `


    /* ===============================================
       TABLA
    =============================================== */

    .final-table-professional{

      position:relative;

    }



    /* ===============================================
       ESCUADRA CAMPEONA
    =============================================== */

    .champion-roster-visual{

      min-width:0;

    }


    .champion-player-photos{

      display:flex;

      align-items:flex-end;

      justify-content:flex-end;

      gap:3px;

      min-height:175px;

      overflow:hidden;

    }


    .champion-photo-card{

      width:96px;

      min-width:0;

      text-align:center;

    }


    .champion-photo-img{

      height:135px;

      display:flex;

      align-items:flex-end;

      justify-content:center;

      overflow:hidden;

      background:

        radial-gradient(

          circle at 50% 45%,

          rgba(239,16,36,.15),

          transparent 55%

        );

    }


    .champion-photo-img img{

      width:100%;

      height:100%;

      object-fit:contain;

      object-position:center bottom;

      display:block;

    }


    .champion-photo-fallback{

      width:100%;

      height:100%;

      place-items:center;

      color:#777;

      font:

        900 22px

        "Barlow Condensed",

        sans-serif;

    }


    .champion-photo-card strong{

      display:block;

      margin-top:4px;

      color:#fff;

      font:

        900 11px

        "Barlow Condensed",

        sans-serif;

      white-space:nowrap;

      overflow:hidden;

      text-overflow:ellipsis;

    }


    .champion-photo-card small{

      display:block;

      margin-top:1px;

      color:#e2c26e;

      font-size:5px;

      font-weight:900;

      letter-spacing:.08em;

    }



    /* ===============================================
       CAMPEÓN
    =============================================== */

    .final-table-professional
    .champion-card{

      border-color:

        rgba(
          226,
          194,
          110,
          .38
        );

      background:

        linear-gradient(

          110deg,

          rgba(
            226,
            194,
            110,
            .10
          ),

          rgba(
            239,
            16,
            36,
            .07
          ) 45%,

          rgba(
            12,
            12,
            16,
            .96
          )

        );

    }



    /* ===============================================
       FILAS TABLA
    =============================================== */

    .final-table-professional
    .ranking-row{

      border-color:

        rgba(
          226,
          194,
          110,
          .20
        );

      background:

        linear-gradient(

          90deg,

          rgba(
            7,
            7,
            9,
            .96
          ),

          rgba(
            105,
            84,
            39,
            .18
          )

        );

    }


    .final-table-professional
    .ranking-row:hover{

      border-color:

        rgba(
          226,
          194,
          110,
          .42
        );

      transform:
        translateX(
          3px
        );

    }



    /* ===============================================
       TABLET
    =============================================== */

    @media(
      max-width:900px
    ){

      .champion-player-photos{

        justify-content:flex-start;

        overflow-x:auto;

        padding-bottom:6px;

      }


      .champion-photo-card{

        flex:
          0 0 88px;

      }

    }



    /* ===============================================
       MÓVIL
    =============================================== */

    @media(
      max-width:560px
    ){

      .champion-photo-img{

        height:110px;

      }


      .champion-photo-card{

        flex-basis:76px;

      }

    }


  `;


  document.head.appendChild(
    style
  );

}



/* =========================================================
   =========================================================
   INICIO
   =========================================================
========================================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {



    /* =====================================================
       ESTILOS
    ===================================================== */

    injectFinalJsStyles();



    /* =====================================================
       TABLA
    ===================================================== */

    renderTable();



    /* =====================================================
       MVP
    ===================================================== */

    renderMvp();



    /* =====================================================
       MEJOR EQUIPO
    ===================================================== */

    renderBestSelector();


    renderBest();



    /* =====================================================
       ESCUADRAS
    ===================================================== */

    renderSquadSelector();


    renderSquadPanel(
      selectedSquadId
    );



    /* =====================================================
       ABRIR LAS 4 SECCIONES
    ===================================================== */

    setupNavigation();



    /* =====================================================
       DESCARGAR TABLA
    ===================================================== */

    const tableButton =

      document.getElementById(
        "downloadTableBtn"
      )

      ||

      document.getElementById(
        "downloadFinalTable"
      );


    if (tableButton) {

      tableButton.onclick =
        downloadTablePoster;

    }



    /* =====================================================
       DESCARGAR MVP
    ===================================================== */

    const mvpButton =
      document.getElementById(
        "downloadMvpBtn"
      );


    if (mvpButton) {

      mvpButton.onclick =
        downloadMvpPoster;

    }



    /* =====================================================
       DESCARGAR MEJOR EQUIPO
    ===================================================== */

    const bestButton =
      document.getElementById(
        "downloadBestBtn"
      );


    if (bestButton) {

      bestButton.onclick =
        () =>

          downloadBestPoster(
            selectedBestTeamId
          );

    }



    /* =====================================================
       CERRAR DETALLE
    ===================================================== */

    const closeButton =
      document.getElementById(
        "detailCloseBtn"
      );


    if (closeButton) {

      closeButton.onclick =
        closeTeamDetail;

    }



    document

    .querySelectorAll(
      "[data-close-detail]"
    )

    .forEach(
      element => {

        element.onclick =
          closeTeamDetail;

      }
    );



    /* =====================================================
       ESC
    ===================================================== */

    document.addEventListener(

      "keydown",

      event => {


        if (
          event.key ===
          "Escape"
        ) {

          closeTeamDetail();

        }

      }

    );



    /* =====================================================
       VISTA INICIAL

       SI TU HTML TIENE UNA SECCIÓN ACTIVE,
       RESPETA ESA.

       SI NO:
       INICIA EN TABLA.
    ===================================================== */

    const activeButton =

      document.querySelector(

        ".nav-card.active, .menu-card.active"

      );


    const initialView =

      activeButton?.dataset.view

      ||

      "table";


    switchView(
      initialView
    );


  }

);