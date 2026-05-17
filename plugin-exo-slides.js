/**
 * ExoSlides — loads external HTML slide files before reveal.js initializes.
 *
 * Call ExoSlides.load() BEFORE Reveal.initialize(). It returns a Promise
 * that resolves when all slides are loaded and injected.
 *
 * Usage:
 *   <section data-src="slides/filename.html"></section>
 *   <section data-src="slides/stack.html" data-vertical></section>
 *
 *   Vertical stacks: wrap multiple data-src sections in a parent <section>:
 *     <section>
 *       <section data-src="slides/main.html"></section>
 *       <section data-src="slides/detail1.html"></section>
 *       <section data-src="slides/detail2.html"></section>
 *     </section>
 *
 *   <script>
 *     ExoSlides.load().then(() => {
 *       Reveal.initialize({ ... });
 *     });
 *   </script>
 */
window.ExoSlides = {
  load: function() {
    var sections = document.querySelectorAll('.slides section[data-src]');
    return Promise.all(Array.from(sections).map(function(section) {
      var src = section.getAttribute('data-src');
      return fetch(src)
        .then(function(res) {
          if (!res.ok) throw new Error(res.status + ' ' + res.statusText);
          return res.text();
        })
        .then(function(html) {
          section.innerHTML = html.trim();
          section.removeAttribute('data-src');
        })
        .catch(function(e) {
          console.error('ExoSlides: failed to load ' + src, e);
          section.innerHTML = '<h2 class="text-exo-red">Failed to load ' + src + '</h2>';
          section.removeAttribute('data-src');
        });
    }));
  }
};
