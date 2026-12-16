/* Grade guide: the grade a marked 4IS1 paper reaches on the official Pearson boundaries.
   One paper, marked out of data.paper_max[0] (90): the questions the candidate chose to answer (one of Q1/Q2, one of Q3/Q4, Q5, Q6).
   Maxima and boundaries come from the page; the build only adds this guide when real boundaries are recorded. */
(function () {
  'use strict';
  var root = document.querySelector('[data-grade-guide]');
  if (!root) return;
  var data = JSON.parse(root.getAttribute('data-grade-guide'));
  var form = root.querySelector('form'), out = root.querySelector('[data-grade-result]');
  function grade(total, b) {
    for (var g = 9; g >= 1; g--) if (total >= b[g]) return g;
    return 0;
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var opt = data.options[Object.keys(data.options)[0]], b = opt.boundaries;
    var max = data.paper_max || [data.max_mark], total = parseInt(form.p1.value, 10);
    if (!(total >= 0 && total <= max[0])) {
      out.hidden = false;
      out.innerHTML = '<p>Enter the paper mark: between 0 and ' + max[0] + ' (the marks for the questions you chose to answer).</p>';
      return;
    }
    var g = grade(total, b), safe = grade(total - data.teacher_buffer_marks, b);
    var next = g < 9 ? (b[g + 1] - total) : 0;
    out.hidden = false;
    out.innerHTML = '<p class="gg-total">' + total + ' / ' + data.max_mark + '</p>' +
      '<h3>' + (g ? 'Grade ' + g : 'Below grade 1') + ' on the ' + (data.series_label ? data.series_label + ' ' : '') + 'boundaries</h3>' +
      '<ul><li>' + (g < 9 ? next + ' more mark' + (next === 1 ? '' : 's') + ' would reach grade ' + (g + 1) + '.' : 'This is at or above the grade 9 boundary.') + '</li>' +
      '<li>With a ' + data.teacher_buffer_marks + '-mark teacher buffer, the secure grade is ' + (safe ? safe : 'below grade 1') + '.</li></ul>' +
      '<p class="muted">A guide only: one paper, marked against the official scheme, on one series’ boundaries. It does not predict or guarantee a future exam grade.</p>';
  });
})();
