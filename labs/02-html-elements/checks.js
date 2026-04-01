window.LAB_CHECKS = [
  {
    description: 'TODO 1: Use <strong> to make "amazing" bold',
    check: function() {
      try {
        var strongs = document.querySelectorAll('strong');
        var passed = false;
        for (var i = 0; i < strongs.length; i++) {
          if (strongs[i].textContent.trim().toLowerCase() === 'amazing') {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Found <strong>amazing</strong>.' : 'Missing <strong> around "amazing". Add <strong>amazing</strong> in the paragraph.' };
      } catch(e) { return { passed: false, message: 'Error checking strong: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Create an unordered list (ul) with 3 product categories',
    check: function() {
      try {
        var uls = document.querySelectorAll('ul');
        var passed = false;
        for (var i = 0; i < uls.length; i++) {
          var lis = uls[i].querySelectorAll(':scope > li');
          if (lis.length >= 3) {
            var text = lis[0].textContent.toLowerCase();
            if (text.includes('smartphone') || text.includes('laptop') || text.includes('accessor')) {
              passed = true; break;
            }
          }
        }
        return { passed: passed, message: passed ? 'Unordered list with 3+ items found.' : 'Missing ul with 3 product categories. Create a <ul> with Smartphones, Laptops, Accessories.' };
      } catch(e) { return { passed: false, message: 'Error checking ul: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Create an ordered list (ol) with 3 best-selling products',
    check: function() {
      try {
        var ols = document.querySelectorAll('ol');
        var passed = false;
        for (var i = 0; i < ols.length; i++) {
          var lis = ols[i].querySelectorAll(':scope > li');
          if (lis.length >= 3) {
            var text = ols[i].textContent.toLowerCase();
            if (text.includes('earbuds') || text.includes('laptop') || text.includes('watch')) {
              passed = true; break;
            }
          }
        }
        return { passed: passed, message: passed ? 'Ordered list with 3+ items found.' : 'Missing ol with 3 best-selling products. Create an <ol> with Wireless Earbuds Pro, Ultra-Slim Laptop 15", Smart Watch X200.' };
      } catch(e) { return { passed: false, message: 'Error checking ol: ' + e.message }; }
    }
  },
  {
    description: 'TODO 4: Create a description list (dl) for a product with dt/dd pairs',
    check: function() {
      try {
        var dls = document.querySelectorAll('dl');
        var passed = false;
        for (var i = 0; i < dls.length; i++) {
          var dts = dls[i].querySelectorAll('dt');
          var dds = dls[i].querySelectorAll('dd');
          if (dts.length >= 2 && dds.length >= 2) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Description list with dt/dd pairs found.' : 'Missing dl with dt/dd pairs. Create a <dl> with product name, price, and rating.' };
      } catch(e) { return { passed: false, message: 'Error checking dl: ' + e.message }; }
    }
  },
  {
    description: 'TODO 5: Use <em> to italicize "exclusive"',
    check: function() {
      try {
        var ems = document.querySelectorAll('em');
        var passed = false;
        for (var i = 0; i < ems.length; i++) {
          if (ems[i].textContent.trim().toLowerCase() === 'exclusive') {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Found <em>exclusive</em>.' : 'Missing <em> around "exclusive". Add <em>exclusive</em> in the paragraph.' };
      } catch(e) { return { passed: false, message: 'Error checking em: ' + e.message }; }
    }
  },
  {
    description: 'TODO 6: Create a nested list (ul inside ol or vice versa)',
    check: function() {
      try {
        var ulInOl = document.querySelectorAll('ol ul');
        var olInUl = document.querySelectorAll('ul ol');
        var passed = ulInOl.length > 0 || olInUl.length > 0;
        return { passed: passed, message: passed ? 'Nested list found.' : 'Missing nested list. Create a list inside another list (e.g., <ul> with an <ol> inside, or <ol> with a <ul> inside).' };
      } catch(e) { return { passed: false, message: 'Error checking nested list: ' + e.message }; }
    }
  },
  {
    description: 'TODO 7: Use <mark> to highlight the word "NEW"',
    check: function() {
      try {
        var marks = document.querySelectorAll('mark');
        var passed = false;
        for (var i = 0; i < marks.length; i++) {
          if (marks[i].textContent.trim().toUpperCase() === 'NEW') {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Found <mark>NEW</mark>.' : 'Missing <mark> around "NEW". Add <mark>NEW</mark> in the paragraph.' };
      } catch(e) { return { passed: false, message: 'Error checking mark: ' + e.message }; }
    }
  }
];
