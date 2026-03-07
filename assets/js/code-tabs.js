/* Developer Tutorial Series — Code Language Tab Switcher */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Initialize all code-tabs wrappers on the page
    document.querySelectorAll('.code-tabs-wrap').forEach(function (wrap) {
      var tabs = wrap.querySelectorAll('.code-tab');
      var contents = wrap.querySelectorAll('.code-tab-content');

      // Activate the first tab by default
      if (tabs.length > 0) {
        tabs[0].classList.add('active');
        contents[0].classList.add('active');
      }

      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function () {
          // Deactivate all
          tabs.forEach(function (t) { t.classList.remove('active'); });
          contents.forEach(function (c) { c.classList.remove('active'); });
          // Activate clicked
          this.classList.add('active');
          contents[idx].classList.add('active');
        });
      });
    });

    // Sync same-language tabs across all groups on the page
    document.querySelectorAll('.code-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var lang = this.dataset.lang;
        if (!lang) return;
        // Activate same language in all tab groups on the page
        document.querySelectorAll('.code-tabs-wrap').forEach(function (wrap) {
          var matchTab = wrap.querySelector('.code-tab[data-lang="' + lang + '"]');
          if (!matchTab) return;
          var allTabs = wrap.querySelectorAll('.code-tab');
          var allContents = wrap.querySelectorAll('.code-tab-content');
          allTabs.forEach(function (t) { t.classList.remove('active'); });
          allContents.forEach(function (c) { c.classList.remove('active'); });
          matchTab.classList.add('active');
          var idx = Array.from(allTabs).indexOf(matchTab);
          if (allContents[idx]) allContents[idx].classList.add('active');
        });
      });
    });
  });
})();
