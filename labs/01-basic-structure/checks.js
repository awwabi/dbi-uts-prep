window.LAB_CHECKS = [
  {
    description: 'TODO 1: Add the HTML5 DOCTYPE declaration',
    check: function() {
      try {
        var passed = document.doctype && document.doctype.name === 'html';
        return { passed: passed, message: passed ? 'DOCTYPE is correctly declared.' : 'Missing or incorrect DOCTYPE. Add <!DOCTYPE html> at the very top of the file.' };
      } catch(e) { return { passed: false, message: 'Error checking DOCTYPE: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Add the correct meta tag for character encoding (UTF-8)',
    check: function() {
      try {
        var meta = document.querySelector('meta[charset]');
        var passed = meta && meta.getAttribute('charset').toUpperCase() === 'UTF-8';
        return { passed: passed, message: passed ? 'Meta charset is correctly set to UTF-8.' : 'Missing or incorrect meta charset. Add <meta charset="UTF-8"> inside <head>.' };
      } catch(e) { return { passed: false, message: 'Error checking meta charset: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Add a main heading (h1) with text "Welcome to TechShop"',
    check: function() {
      try {
        var h1 = document.querySelector('h1');
        var passed = h1 && h1.textContent.trim().toLowerCase().includes('techshop');
        return { passed: passed, message: passed ? 'H1 heading with "TechShop" found.' : 'Missing or incorrect h1. Add <h1>Welcome to TechShop</h1>.' };
      } catch(e) { return { passed: false, message: 'Error checking h1: ' + e.message }; }
    }
  },
  {
    description: 'TODO 4: Add a paragraph describing what TechShop is',
    check: function() {
      try {
        var ps = document.querySelectorAll('body > p');
        var passed = false;
        for (var i = 0; i < ps.length; i++) {
          if (ps[i].textContent.toLowerCase().includes('techshop') && ps[i].textContent.toLowerCase().includes('gadget') || ps[i].textContent.toLowerCase().includes('techshop') && ps[i].textContent.toLowerCase().includes('destination')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Description paragraph about TechShop found.' : 'Missing description paragraph. Add a <p> describing what TechShop is.' };
      } catch(e) { return { passed: false, message: 'Error checking paragraph: ' + e.message }; }
    }
  },
  {
    description: 'TODO 5: Add an h2 heading with text "About Us"',
    check: function() {
      try {
        var h2s = document.querySelectorAll('h2');
        var passed = false;
        for (var i = 0; i < h2s.length; i++) {
          if (h2s[i].textContent.trim().toLowerCase().includes('about us')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'H2 "About Us" found.' : 'Missing h2 "About Us". Add <h2>About Us</h2>.' };
      } catch(e) { return { passed: false, message: 'Error checking h2: ' + e.message }; }
    }
  },
  {
    description: 'TODO 6: Add a line break (br) between the two sentences',
    check: function() {
      try {
        var brs = document.querySelectorAll('br');
        var passed = brs.length > 0;
        return { passed: passed, message: passed ? 'Line break (br) element found.' : 'Missing <br> element. Add a <br> between the two sentences.' };
      } catch(e) { return { passed: false, message: 'Error checking br: ' + e.message }; }
    }
  },
  {
    description: 'TODO 7: Add an h3 heading with text "Why Choose Us?"',
    check: function() {
      try {
        var h3s = document.querySelectorAll('h3');
        var passed = false;
        for (var i = 0; i < h3s.length; i++) {
          if (h3s[i].textContent.trim().toLowerCase().includes('why choose us')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'H3 "Why Choose Us?" found.' : 'Missing h3 "Why Choose Us?". Add <h3>Why Choose Us?</h3>.' };
      } catch(e) { return { passed: false, message: 'Error checking h3: ' + e.message }; }
    }
  },
  {
    description: 'TODO 8: Add a paragraph listing at least 2 reasons to choose TechShop',
    check: function() {
      try {
        var ps = document.querySelectorAll('p');
        var passed = false;
        for (var i = 0; i < ps.length; i++) {
          var text = ps[i].textContent.toLowerCase();
          var matchCount = 0;
          if (text.includes('quality')) matchCount++;
          if (text.includes('affordable') || text.includes('price')) matchCount++;
          if (text.includes('fast') || text.includes('shipping')) matchCount++;
          if (text.includes('support') || text.includes('service')) matchCount++;
          if (text.includes('warranty') || text.includes('guarantee')) matchCount++;
          if (matchCount >= 2 && text.length > 30) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Reasons paragraph found.' : 'Missing paragraph with reasons. Add a <p> listing at least 2 reasons to choose TechShop (e.g., quality, affordable prices, fast shipping, warranty).' };
      } catch(e) { return { passed: false, message: 'Error checking reasons paragraph: ' + e.message }; }
    }
  }
];
