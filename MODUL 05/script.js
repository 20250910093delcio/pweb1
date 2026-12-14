$(document).ready(function () {
    $(".gallery img").each(function (i) {
        $(this).delay(i * 150).fadeIn(800);
    });
    $(".gallery img").on("click", function () {
        $("#gambarModal").attr("src", $(this).attr("src"));
        $("#modal").css("display", "flex").hide().fadeIn(300);
    });

    $("#tombolClose").on("click", function () {
        $("#modal").fadeOut(300);
    });

    $("#modal").on("click", function (e) {
        if (e.target === this) {
            $("#modal").fadeOut(300);
        }
    });

});
