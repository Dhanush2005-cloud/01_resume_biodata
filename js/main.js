$(function () {
  $('#year').text(new Date().getFullYear());

  $('.menu-toggle').on('click', function () {
    $('.nav').toggleClass('open');
  });

  // Highlight the current page in the navigation.
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav a').each(function () {
    if ($(this).attr('href') === currentPage) {
      $(this).addClass('active');
    }
  });
});

$(function () {

  $("#resumeForm").on("submit", function(event) {
    event.preventDefault();

    $("#outName").text($("#name").val());
    $("#outEmail").text($("#email").val());

    $("#outObjective").text($("#objective").val());

    $("#outDegree").text($("#degree").val());
    $("#outCollege").text($("#college").val());
    $("#outYear").text($("#year").val());

    $("#outSkills").text($("#skills").val());
    $("#outProjects").text($("#projects").val());

    $("#outAchievements").text(
      $("#achievements").val() || "Not provided"
    );

    $("#formSection").hide();
    $("#resumeOutput").prop("hidden", false);
  });

  $("#editResume").on("click", function() {
    $("#resumeOutput").prop("hidden", true);
    $("#formSection").show();
  });

});

$(function () {

  $("#bioForm").on("submit", function(event) {

    event.preventDefault();

    $("#showName").text($("#bioName").val());
    $("#showDob").text($("#bioDob").val());
    $("#showGender").text($("#bioGender").val());
    $("#showNationality").text($("#bioNationality").val());
    $("#showLanguages").text($("#bioLanguages").val());
    $("#showHobbies").text($("#bioHobbies").val());
    $("#showAddress").text($("#bioAddress").val());
    $("#showEmail").text($("#bioEmail").val());

    $("#bioFormSection").hide();

    $("#bioOutput").prop("hidden", false);

  });

  $("#editBio").on("click", function() {

    $("#bioOutput").prop("hidden", true);

    $("#bioFormSection").show();

  });

});
