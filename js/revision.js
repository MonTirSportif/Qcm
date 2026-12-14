/* MonTirSportif – QCM : bouton « Afficher ici » de la révision (accueil).
   Ouvre, sous la question, le Manuel de tir sportif tel qu'il est sur le site de la FFTir, placé à la bonne page.
   Seulement sur les navigateurs qui affichent les PDF dans la page (ordinateurs) ;
   ailleurs, le bouton reste caché et « Afficher la page » ouvre le manuel dans un nouvel onglet. */
(function () {
  if (!navigator.pdfViewerEnabled) return;
  document.querySelectorAll('.rv-ici').forEach(function (b) {
    var li = b.closest('.rv'), vue = li.querySelector('.rv-vue'), url = li.querySelector('a.rv-b').href;
    b.hidden = false;
    b.addEventListener('click', function () {
      var ouvert = b.getAttribute('aria-expanded') === 'true';
      if (ouvert) {
        vue.hidden = true; vue.innerHTML = '';
        b.setAttribute('aria-expanded', 'false'); b.textContent = 'Afficher ici';
        return;
      }
      var p = b.getAttribute('data-page');
      vue.innerHTML = '<iframe src="' + url + '" title="Manuel de tir sportif de la FFTir, page ' + p + '" loading="lazy"></iframe>' +
        '<p>Si le manuel ne s’affiche pas, utilisez « Afficher la page ' + p + ' ».</p>';
      vue.hidden = false;
      b.setAttribute('aria-expanded', 'true'); b.textContent = 'Masquer';
    });
  });
})();
