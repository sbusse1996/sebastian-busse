$(function() {
    var galerieBilder = $(".galerie-bild");
    var lightboxIndex = 0;

    function lightboxBildAnzeigen(index) {
        var bild = galerieBilder.eq(index);
        var bildSrc = bild.find("img").attr("src");
        var bildAlt = bild.find("img").attr("alt");
        var text = bild.attr("data-text");

        $("#lightbox-bild").attr("src", bildSrc).attr("alt", bildAlt);
        $("#lightbox-infotext").text(text).hide();
        $("#lightbox-info-toggle").text("Infos anzeigen");
        $("#lightbox-bestellen").text("In den Warenkorb legen");
    }

    $(".galerie-bild").click(function(e) {
        e.preventDefault();

        lightboxIndex = galerieBilder.index(this);
        lightboxBildAnzeigen(lightboxIndex);
        $("#lightbox").addClass("aktiv");
    });

    $("#lightbox-vorheriges").click(function() {
        lightboxIndex = lightboxIndex - 1;
        if (lightboxIndex < 0) {
            lightboxIndex = galerieBilder.length - 1;
        }
        lightboxBildAnzeigen(lightboxIndex);
    });

    $("#lightbox-naechstes").click(function() {
        lightboxIndex = lightboxIndex + 1;
        if (lightboxIndex >= galerieBilder.length) {
            lightboxIndex = 0;
        }
        lightboxBildAnzeigen(lightboxIndex);
    });

    $("#lightbox-schliessen").click(function() {
        $("#lightbox").removeClass("aktiv");
    });

    $("#lightbox-info-toggle").click(function() {
        $("#lightbox-infotext").toggle();

        if ($("#lightbox-infotext").is(":visible")) {
            $("#lightbox-info-toggle").text("Infos verbergen");
        } else {
            $("#lightbox-info-toggle").text("Infos anzeigen");
        }
    });

    var warenkorb = [];

    function warenkorbAnzeigen() {
        $("#warenkorb-liste").empty();

        if (warenkorb.length === 0) {
            $("#warenkorb-liste").html("<p>Noch keine Bilder ausgewählt.</p>");
            return;
        }

        $.each(warenkorb, function(index, bild) {
            var eintrag = $("<div class='warenkorb-eintrag'></div>");
            eintrag.append("<img src='" + bild.src + "' alt='" + bild.alt + "'>");
            eintrag.append("<span>" + bild.alt + "</span>");
            eintrag.append("<button type='button' class='warenkorb-entfernen' data-index='" + index + "'>&times;</button>");
            $("#warenkorb-liste").append(eintrag);
        });
    }

    warenkorbAnzeigen();

    $("#lightbox-bestellen").click(function() {
        var bildSrc = $("#lightbox-bild").attr("src");
        var bildAlt = $("#lightbox-bild").attr("alt");

        warenkorb.push({ src: bildSrc, alt: bildAlt });
        warenkorbAnzeigen();
        $("#lightbox-bestellen").text("Hinzugefügt!");
    });

    $("#warenkorb-liste").on("click", ".warenkorb-entfernen", function() {
        var index = $(this).attr("data-index");
        warenkorb.splice(index, 1);
        warenkorbAnzeigen();
    });

    $("#zur-bestellung").click(function(e) {
        e.preventDefault();

        if (warenkorb.length === 0) {
            alert("Bitte wählen Sie zuerst mindestens ein Bild aus.");
            return;
        }

        var srcListe = [];
        var namenListe = [];

        $.each(warenkorb, function(index, bild) {
            srcListe.push(encodeURIComponent(bild.src));
            namenListe.push(encodeURIComponent(bild.alt));
        });

        var url = "bestellung.html?bilder=" + srcListe.join(",") + "&namen=" + namenListe.join(",");
        window.location.href = url;
    });

    if ($("#warenkorb-liste").length && window.location.search) {
        var parameter = new URLSearchParams(window.location.search);
        var bilderParam = parameter.get("bilder");
        var namenParam = parameter.get("namen");

        if (bilderParam && namenParam) {
            var srcListe = bilderParam.split(",");
            var namenListe = namenParam.split(",");

            $("#warenkorb-liste").empty();

            for (var i = 0; i < srcListe.length; i++) {
                var src = decodeURIComponent(srcListe[i]);
                var name = decodeURIComponent(namenListe[i]);

                var eintrag = $("<div class='warenkorb-eintrag'></div>");
                eintrag.append("<img src='" + src + "' alt='" + name + "'>");
                eintrag.append("<span>" + name + "</span>");
                $("#warenkorb-liste").append(eintrag);
            }
        }
    }

    $("#bestell-formular").submit(function(e) {
        e.preventDefault();

        $("#bestell-formular").hide();
        $("#bestell-erfolg").show();
    });

    $("#kontakt-formular").submit(function(e) {
        e.preventDefault();

        $("#kontakt-formular").hide();
        $("#kontakt-erfolg").show();
    });
});
