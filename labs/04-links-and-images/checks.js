window.LAB_CHECKS = [
  {
    description: 'TODO 1: Create a navigation bar using a <nav> element with links',
    check: function() {
      try {
        var nav = document.querySelector('nav');
        if (!nav) return { passed: false, message: 'Missing <nav> element. Create a <nav> with links.' };
        var links = nav.querySelectorAll('a');
        var passed = links.length >= 3;
        return { passed: passed, message: passed ? 'Navigation bar with links found.' : 'Nav element needs at least 3 links (Home, Products, Contact).' };
      } catch(e) { return { passed: false, message: 'Error checking nav: ' + e.message }; }
    }
  },
  {
    description: 'TODO 2: Add a logo text "TechShop" as an <a> link',
    check: function() {
      try {
        var links = document.querySelectorAll('a');
        var passed = false;
        for (var i = 0; i < links.length; i++) {
          if (links[i].textContent.trim().toLowerCase().includes('techshop') && links[i].getAttribute('href') === '#') {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'TechShop logo link found.' : 'Missing TechShop logo link. Add <a href="#">TechShop</a>.' };
      } catch(e) { return { passed: false, message: 'Error checking logo link: ' + e.message }; }
    }
  },
  {
    description: 'TODO 3: Add an image for a laptop product with alt attribute',
    check: function() {
      try {
        var imgs = document.querySelectorAll('img');
        var passed = false;
        for (var i = 0; i < imgs.length; i++) {
          if (imgs[i].getAttribute('alt') && imgs[i].getAttribute('alt').toLowerCase().includes('laptop')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Laptop image with alt attribute found.' : 'Missing laptop image. Add <img src="https://picsum.photos/seed/laptop/300/200" alt="Laptop">.' };
      } catch(e) { return { passed: false, message: 'Error checking image: ' + e.message }; }
    }
  },
  {
    description: 'TODO 4 & 5: "View Details" link with target="_blank"',
    check: function() {
      try {
        var links = document.querySelectorAll('a');
        var passed = false;
        for (var i = 0; i < links.length; i++) {
          if (links[i].textContent.trim().toLowerCase().includes('view details') && links[i].getAttribute('target') === '_blank') {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? '"View Details" link with target="_blank" found.' : 'Missing link. Add <a href="#" target="_blank">View Details</a>.' };
      } catch(e) { return { passed: false, message: 'Error checking target link: ' + e.message }; }
    }
  },
  {
    description: 'TODO 6: Add 3 product images (Smartphone, Headphones, Smart Watch)',
    check: function() {
      try {
        var imgs = document.querySelectorAll('img');
        var alts = [];
        for (var i = 0; i < imgs.length; i++) {
          var alt = (imgs[i].getAttribute('alt') || '').toLowerCase();
          alts.push(alt);
        }
        var hasPhone = alts.some(function(a) { return a.includes('smartphone'); });
        var hasHeadphones = alts.some(function(a) { return a.includes('headphone'); });
        var hasWatch = alts.some(function(a) { return a.includes('watch'); });
        var count = (hasPhone ? 1 : 0) + (hasHeadphones ? 1 : 0) + (hasWatch ? 1 : 0);
        var passed = count >= 2;
        return { passed: passed, message: passed ? count + '/3 product gallery images found.' : 'Missing product gallery images. Add images for Smartphone, Headphones, and Smart Watch.' };
      } catch(e) { return { passed: false, message: 'Error checking gallery images: ' + e.message }; }
    }
  },
  {
    description: 'TODO 7: Wrap each image in a clickable link (img inside a)',
    check: function() {
      try {
        var imgsInLinks = document.querySelectorAll('a img');
        var passed = imgsInLinks.length >= 2;
        return { passed: passed, message: passed ? imgsInLinks.length + ' images wrapped in links found.' : 'Missing images inside links. Wrap each <img> inside an <a href="#"> tag.' };
      } catch(e) { return { passed: false, message: 'Error checking images in links: ' + e.message }; }
    }
  },
  {
    description: 'TODO 8: Create a mailto link for "support@techshop.com"',
    check: function() {
      try {
        var links = document.querySelectorAll('a');
        var passed = false;
        for (var i = 0; i < links.length; i++) {
          var href = links[i].getAttribute('href') || '';
          if (href.toLowerCase().includes('mailto:') && href.includes('support@techshop.com')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Mailto link for support@techshop.com found.' : 'Missing mailto link. Add <a href="mailto:support@techshop.com">support@techshop.com</a>.' };
      } catch(e) { return { passed: false, message: 'Error checking mailto: ' + e.message }; }
    }
  },
  {
    description: 'TODO 9: Create a Facebook link with title="Visit our Facebook page"',
    check: function() {
      try {
        var links = document.querySelectorAll('a');
        var passed = false;
        for (var i = 0; i < links.length; i++) {
          if (links[i].getAttribute('href') && links[i].getAttribute('href').includes('facebook.com') && links[i].getAttribute('title')) {
            passed = true; break;
          }
        }
        return { passed: passed, message: passed ? 'Facebook link with title attribute found.' : 'Missing Facebook link with title. Add <a href="https://facebook.com/techshop" title="Visit our Facebook page">Facebook</a>.' };
      } catch(e) { return { passed: false, message: 'Error checking Facebook link: ' + e.message }; }
    }
  },
  {
    description: 'TODO 10: Add a <footer> with copyright info',
    check: function() {
      try {
        var footer = document.querySelector('footer');
        if (!footer) return { passed: false, message: 'Missing <footer> element.' };
        var passed = footer.textContent.includes('2026') && footer.textContent.toLowerCase().includes('techshop');
        return { passed: passed, message: passed ? 'Footer with copyright info found.' : 'Footer missing copyright info. Add "\u00A9 2026 TechShop. All rights reserved." inside <footer>.' };
      } catch(e) { return { passed: false, message: 'Error checking footer: ' + e.message }; }
    }
  }
];
