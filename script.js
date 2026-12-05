$(function () {
  // highlight current page link
  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () { if ($(this).attr("href") === page) $(this).addClass("active"); });

  // dark mode toggle (remembered in localStorage)
  if (localStorage.getItem("theme") === "dark") $("body").addClass("dark");
  $("#themeBtn").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
  });

  // animate skill bars
  $(".bar span").each(function () { $(this).animate({ width: $(this).data("level") + "%" }, 1000); });

  // show/hide sections on heading click
  $("h2.toggle").on("click", function () { $(this).next().slideToggle(250); }).css("cursor", "pointer");
});
