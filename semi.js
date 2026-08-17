/* =========================================================
   DATOS DE LOS GRUPOS
========================================================= */

const groups = {

    A: [

        ["DC ESPORT WHITE", "white", 0, 8, 26, 60],

        ["VOID ESPORTS", "void", 0, 8, 27, 58],

        ["LEVELING UP ESPORT", "up1", 1, 8, 82, 139],

        ["SHADOW GAMING", "sha", 0, 8, 26, 55],

        ["L4 ARMY", "4r", 0, 8, 1, 1],

        ["ANDX ESPORT", "and", 2, 8, 84, 132],

        ["TEAM X7R SPORT", "x7", 0, 8, 35, 71],

        ["DC ESPORT BLUE", "blue", 2, 8, 90, 156],

        ["AG STORM ESPORT", "ag", 2, 8, 145, 209],

        [" GHIDORAX", "gi", 0, 8, 17, 38],

        ["TEAM CRAZY RABBITS", "cr", 1, 8, 65, 115],

        ["LW ESPORT", "lw", 0, 8, 3, 19]

    ],


    B: [

        ["DC ESPORT RED", "red", 1, 8, 77, 118],

        ["LEVELING UP BLACK", "up2", 0, 8, 73, 114],

        ["F⊥ RANK", "ft", 0, 8, 44, 77],

        ["DC ESPORT BLACK", "black", 1, 8, 37, 79],

        ["TEAM 04", "04", 1, 8, 94, 128],

        ["FIRE WORD", "fire", 1, 8, 37, 78],

        ["AG STORM ESPORT", "ag", 1, 8, 62, 115],

        ["SAIYANS ESPORT", "saiyans", 1, 8, 76, 114],

        ["TEAM DARK DYNASTY", "dark", 0, 8, 6, 31],

        ["ESPORT BLK BLACK", "blk", 0, 8, 27, 63],

        ["TEAM 74SCAAR", "74", 0, 8, 8, 24],

        ["GA! ESPORT", "ga", 2, 8, 82, 130]

    ]

};



/* =========================================================
   ELEMENTOS
========================================================= */

const standings =
    document.getElementById("standings");

const groupButtons =
    document.querySelectorAll(".group-button");


/* =========================================================
   CONVERTIR DATOS
========================================================= */

function normalizeTeams(raw) {

    const teams = raw.map((team) => {

        return {

            name: team[0],

            tag: team[1],

            booyah: team[2],

            games: team[3],

            kills: team[4],

            points: team[5]

        };

    });


    /*
     * ORDENAR AUTOMÁTICAMENTE
     *
     * PUNTOS: mayor → menor
     */

    teams.sort((a, b) => {

        if (b.points !== a.points) {

            return b.points - a.points;

        }


        /*
         * Si tienen los mismos puntos,
         * gana el que tenga más KILLS.
         */

        if (b.kills !== a.kills) {

            return b.kills - a.kills;

        }


        /*
         * Si también tienen las mismas kills,
         * gana el que tenga más BOOYAH.
         */

        return b.booyah - a.booyah;

    });


    /*
     * DESPUÉS DE ORDENAR
     * ASIGNAMOS EL RANK
     */

    return teams.map((team, index) => {

        return {

            ...team,

            rank: index + 1

        };

    });

}


/* =========================================================
   LOGO
========================================================= */

function getLogo(tag) {

    return `img/${tag}.png`;

}


function createLogo(team) {

    return `

        <img

            src="${getLogo(team.tag)}"

            alt="Logo de ${team.name}"

            class="team-logo-image"

            loading="lazy"

            onerror="this.style.display='none';"

        >

    `;

}



/* =========================================================
   RENDERIZAR GRUPO
========================================================= */

function renderGroup(group) {


    /*
     * AQUÍ YA VIENEN ORDENADOS
     * POR PUNTOS
     */

    const teams =
        normalizeTeams(
            groups[group]
        );


    /* ===============================================
       TITULOS
    =============================================== */

    document
        .getElementById("groupTitle")
        .innerHTML =
            `GRUPO <b>${group}</b>`;


    document
        .getElementById("tableTitle")
        .textContent =
            `GRUPO ${group}`;


    document
        .getElementById("groupSubtitle")
        .textContent =
            `Los 6 primeros del Grupo ${group} clasifican a la gran final.`;



    /* ===============================================
       LIDER
    =============================================== */

    const leader =
        teams[0];


    document
        .getElementById("leaderName")
        .textContent =
            leader.name;


    document
        .getElementById("leaderBooyah")
        .textContent =
            String(
                leader.booyah
            ).padStart(
                2,
                "0"
            );


    document
        .getElementById("leaderKills")
        .textContent =
            leader.kills;


    document
        .getElementById("leaderPoints")
        .textContent =
            leader.points;


    /*
     * LOGO DEL LIDER
     */

    const leaderLogo =
        document.getElementById(
            "leaderLogo"
        );


    leaderLogo.innerHTML =
        createLogo(
            leader
        );



    /* ===============================================
       TABLA
    =============================================== */

    standings.innerHTML =
        "";


    teams.forEach(
        (team, index) => {


            const row =
                document.createElement(
                    "div"
                );


            /*
             * TOP 6 = CLASIFICADO
             */

            row.className =
                `team-row ${
                    team.rank <= 6
                        ? "qualified"
                        : ""
                }`;


            row.style.animationDelay =
                `${index * 45}ms`;


            row.innerHTML = `

                <!-- RANK -->

                <span class="rank">

                    #${String(
                        team.rank
                    ).padStart(
                        2,
                        "0"
                    )}

                </span>



                <!-- EQUIPO -->

                <div class="team">


                    <span class="team-logo">

                        ${createLogo(team)}

                    </span>


                    <div>

                        <div class="team-name">

                            ${team.name}

                        </div>


                        <span class="team-tag">

                            ${team.tag}

                            ·

                            ${
                                team.rank <= 6

                                    ? "CLASIFICANDO A LA FINAL"

                                    : "ELIMINADO"
                            }

                        </span>

                    </div>

                </div>



                <!-- BOOYAH -->

                <span class="stat boo">

                    ${String(
                        team.booyah
                    ).padStart(
                        2,
                        "0"
                    )}

                </span>



                <!-- JUEGOS -->

                <span class="stat">

                    ${String(
                        team.games
                    ).padStart(
                        2,
                        "0"
                    )}

                </span>



                <!-- KILLS -->

                <span class="stat">

                    ${team.kills}

                </span>



                <!-- PUNTOS -->

                <span class="stat points">

                    ${team.points}

                </span>

            `;


            standings.appendChild(
                row
            );

        }
    );

}



/* =========================================================
   BOTONES GRUPO A / B
========================================================= */

groupButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                groupButtons.forEach(
                    (btn) => {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                renderGroup(
                    button.dataset.group
                );

            }
        );

    }
);



/* =========================================================
   INICIAR GRUPO A
========================================================= */

renderGroup("A");