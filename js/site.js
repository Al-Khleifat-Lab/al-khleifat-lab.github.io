/* BIODOT Lab site script */

/* Lab members, past and present, as they appear in author lists.
   Add a name here and it turns bold everywhere on the Publications page. */
var LAB_MEMBERS = [
  "Al Khleifat A",
  "Roy T",
  "Maaref Doost M",
  "Durandeau SI",
  "Durandeau S",
  "Marriott H",
  "Vallikivi JK",
  "Chappell Z",
  "Topp S"
];

/* Bold lab members in author lists */
document.querySelectorAll(".pub .authors").forEach(function (el) {
  var html = el.innerHTML;
  LAB_MEMBERS.forEach(function (name) {
    html = html.split(name).join("<strong>" + name + "</strong>");
  });
  el.innerHTML = html;
});

/* Tabs (Publications page) */
document.querySelectorAll(".tabs").forEach(function (list) {
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(tab); });
    tab.addEventListener("keydown", function (e) {
      var next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (next === null) return;
      var t = tabs[(next + tabs.length) % tabs.length];
      select(t);
      t.focus();
    });
  });
});
