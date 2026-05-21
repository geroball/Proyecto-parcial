function validar(){
    var usu= document.getElementById("usuario").value;
    var clave= document.getElementById("clave").value;

    if (usu=="geroball" && clave=="1234"){
        window.location.href="sistema2.html";

    }else{

        window.location.href="sistema.html";
    }
}
function limpiar() {
    document.getElementById("usuario").value = "";
    document.getElementById("clave").value = "";
}

function afiliar() {
    var ema = document.getElementById("email").value;
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("email").value = "";
    document.getElementById("fecha").value ="";

    if (ema == "geroball2007@gmail.com") {
        alert("ESTE EMAIL YA ESTÁ REGISTRADO");
    } else {
        window.location.href= "sistema2.html";
    }
}
function limpiarperfil() {
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("email").value = "";
    document.getElementById("fecha").value = "";
}
function recomendar() {
    var ani = document.getElementById("animo").value;
    var ti = document.getElementById("tipo").value;

    if (ani == "1" && ti == "1") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de pop alegre <br><a href='https://open.spotify.com/playlist/4YksPqGpUBQr3I2RmBgCQ6?si=4bdd4ac1f7954f2b' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "1" && ti == "2") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de rock alegre <br><a href='https://open.spotify.com/playlist/4JQ9LwL4FqHoEGWwzwglN8?si=Wv4YvHqQSt6O9Q2-F4-vlA' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "1" && ti == "3") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de trap alegre <br><a href='https://open.spotify.com/playlist/37i9dQZF1DX9ru0ROInnew?si=mugJ2UvQSCSrXl6mJwq2eA' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "1" && ti == "4") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de electronica alegre <br><a href='https://open.spotify.com/playlist/5gB5b09FLtGlE9ecmKxoTt?si=VbO-BpxVTwe6AHKokB7xqg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "1" && ti == "5") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de indie alegre <br><a href='https://open.spotify.com/playlist/37i9dQZF1DX9c9fpd0lxJ5?si=Gv_RAh40SV2_1idfsrzkxA' target='_blank'>Abrir playlist en Spotify</a>";
    }

    if (ani == "2" && ti == "1") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de pop emotivo <br><a href='https://open.spotify.com/album/1lBfzxvkqBOdJyivL4Hm3X?si=R8OcjYUzT8aRSUxEpCxZ_w' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "2" && ti == "2") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de rock emotivo <br><a href='https://open.spotify.com/album/7zoUiMoxMXPaqLfNkL77Dk?si=IqX1Dt0xT1uz5UxeChOsUg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "2" && ti == "3") {
        document.getElementById("resultado3").innerHTML =
              "Te recomendamos esta playlist de trap emotivo <br><a href='https://open.spotify.com/playlist/6Dp1e2AIAR9W76Em3UzZDA?si=yTiN6Xc4TkiHe-O6_VwjaA' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "2" && ti == "4") {
        document.getElementById("resultado3").innerHTML =
             "Te recomendamos esta playlist de electronica emotiva <br><a href='https://open.spotify.com/album/5GiRMojars3PhOtD4TDf9K?si=7MPmOHOsQJSOfbPvpZTx8g' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "2" && ti == "5") {
        document.getElementById("resultado3").innerHTML =
             "Te recomendamos esta playlist de indie emotivo <br><a href='https://open.spotify.com/playlist/37i9dQZF1DWVV27DiNWxkR?si=iC874GmIQSKCgynhY-TaXw' target='_blank'>Abrir playlist en Spotify</a>";
    }

    if (ani == "3" && ti == "1") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de pop para concentrarte mejor <br><a href='https://open.spotify.com/album/0y2GsYDGunuw1hgbBxvEx2?si=mI1rrNUbSOuhFpukjJ7imw' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "3" && ti == "2") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de rock para concentrarte mejor <br><a href='https://open.spotify.com/playlist/160LT80vjYL3kLiL0rg0QG?si=hXekPyP2QninKHQDV_Xf6w' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "3" && ti == "3") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de trap para concentrarte mejor <br><a href='https://open.spotify.com/playlist/42eTS6f0df0KKnC8iN0CSk?si=jc08wGb8StKqWK5xf45mJg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "3" && ti == "4") {
        document.getElementById("resultado3").innerHTML =
             "Te recomendamos esta playlist de electronica para concentrarte mejor <br><a href='https://open.spotify.com/album/1LkRA9OxPRIYjSdEfKYvde?si=gf9VFKwJSvCWYnoV6mm3qA' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "3" && ti == "5") {
        document.getElementById("resultado3").innerHTML =
             "Te recomendamos esta playlist indie para concentrarte mejor <br><a href='https://open.spotify.com/album/3zsBdZUlN3NEG8X1HNhQYX?si=O8FB0ZgVQCShNbu0SkDGfg' target='_blank'>Abrir playlist en Spotify</a>";
    }

    if (ani == "4" && ti == "1") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de pop furioso para descargarte <br><a href='https://open.spotify.com/album/4ocARqhdwdbytVYzcqibdE?si=crjkCMIeQd2whxyggReeUg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "4" && ti == "2") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de rock furioso para descargarte <br><a href='https://open.spotify.com/album/1kCS8fxhEX1lHEa4aTq27V?si=lM2BsZgNQ06jzOZLgvaChA' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "4" && ti == "3") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de trap furioso para descargarte <br><a href='https://open.spotify.com/playlist/4pFcxb07x0v4tVY8pBvNpX?si=Uad261X7Rmi05EavcrFhJg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "4" && ti == "4") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de electronica furiosa para descargarte <br><a href='https://open.spotify.com/playlist/37i9dQZF1EIcLfqQ6OjakE?si=uAk02trVRe-phLLNWqNssg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "4" && ti == "5") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de indie furioso para descargarte <br><a href='https://open.spotify.com/playlist/37i9dQZF1EIcLfqQ6OjakE?si=ldeR56xHTEeWsWFUJMbb8g' target='_blank'>Abrir playlist en Spotify</a>";
    }

    if (ani == "5" && ti == "1") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de pop romantico <br><a href='https://open.spotify.com/playlist/37i9dQZF1DX50QitC6Oqtn?si=EbkZ5z2dRoiiWAqbzchClw' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "5" && ti == "2") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de rock romantico <br><a href='https://open.spotify.com/playlist/37i9dQZF1DX7Z7kYpKKGTc?si=HIFY-aMiSWeHl5kJlSihNw' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "5" && ti == "3") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de trap romantico <br><a href='https://open.spotify.com/playlist/7EmtcIHpxr6uC2akep8XXi?si=SZZ0sKrzTTmft_-GHtaZYQ' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "5" && ti == "4") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de electronica romantica <br><a href='https://open.spotify.com/playlist/0d33UXGMF7BgsKTjAuMyV6?si=k6gf4hIrQQOGnHnb1ZDTeg' target='_blank'>Abrir playlist en Spotify</a>";
    }
    if (ani == "5" && ti == "5") {
        document.getElementById("resultado3").innerHTML =
            "Te recomendamos esta playlist de indie romantico <br><a href='https://open.spotify.com/playlist/37i9dQZF1DWZIQpJDqCc10?si=bV456D45QQ2seC4guEhZcg' target='_blank'>Abrir playlist en Spotify</a>";
    }
}
