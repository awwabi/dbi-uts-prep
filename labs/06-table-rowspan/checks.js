// Helper: find a table by its preceding h2 heading text
function findTableByHeading(headingText) {
  var allTables = document.querySelectorAll('table');
  for (var i = 0; i < allTables.length; i++) {
    var heading = allTables[i].previousElementSibling;
    if (heading && heading.tagName === 'H2' && heading.textContent.indexOf(headingText) !== -1) {
      return allTables[i];
    }
  }
  return null;
}

window.LAB_CHECKS = [
  {
    description: 'TODO 1: Product table has td elements with rowspan attribute',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var tds = table.querySelectorAll('td[rowspan]');
        if (tds.length === 0) return { passed: false, message: 'No td elements with rowspan found in the product table' };
        return { passed: true, message: 'Found ' + tds.length + ' td elements with rowspan' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Accessories category has rowspan="3"',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var allTds = table.querySelectorAll('td');
        var found = false;
        for (var i = 0; i < allTds.length; i++) {
          if (allTds[i].textContent.trim() === 'Accessories' && allTds[i].getAttribute('rowspan') === '3') {
            found = true;
            break;
          }
        }
        if (!found) return { passed: false, message: 'Accessories category cell must have rowspan="3"' };
        return { passed: true, message: 'Accessories has correct rowspan="3"' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Audio category has rowspan="2"',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var allTds = table.querySelectorAll('td');
        var found = false;
        for (var i = 0; i < allTds.length; i++) {
          if (allTds[i].textContent.trim() === 'Audio' && allTds[i].getAttribute('rowspan') === '2') {
            found = true;
            break;
          }
        }
        if (!found) return { passed: false, message: 'Audio category cell must have rowspan="2"' };
        return { passed: true, message: 'Audio has correct rowspan="2"' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Displays category has rowspan="2"',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var allTds = table.querySelectorAll('td');
        var found = false;
        for (var i = 0; i < allTds.length; i++) {
          if (allTds[i].textContent.trim() === 'Displays' && allTds[i].getAttribute('rowspan') === '2') {
            found = true;
            break;
          }
        }
        if (!found) return { passed: false, message: 'Displays category cell must have rowspan="2"' };
        return { passed: true, message: 'Displays has correct rowspan="2"' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: Product table has data rows with rowspan',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var tds = table.querySelectorAll('td');
        if (tds.length === 0) return { passed: false, message: 'No data rows found. Add product rows with <td> elements.' };
        return { passed: true, message: 'Product table has ' + tds.length + ' data cells' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 1: All 7 products are present in the table',
    check: function() {
      try {
        var table = findTableByHeading('Product Table');
        if (!table) return { passed: false, message: 'Could not find the TODO 1 product table' };
        var text = table.textContent;
        var products = ['Wireless Mouse', 'USB-C Hub', 'Mousepad XL', 'Earbuds Pro', 'Bluetooth Speaker', 'Monitor 27" FHD', 'Monitor 32" 4K'];
        var missing = [];
        for (var i = 0; i < products.length; i++) {
          if (text.indexOf(products[i]) === -1) missing.push(products[i]);
        }
        if (missing.length > 0) return { passed: false, message: 'Missing products: ' + missing.join(', ') };
        return { passed: true, message: 'All 7 products are present' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Store locations table uses rowspan for city grouping',
    check: function() {
      try {
        var storeTable = findTableByHeading('Store Locations');
        if (!storeTable) return { passed: false, message: 'Could not find the TODO 2 store locations table' };
        var tds = storeTable.querySelectorAll('td[rowspan]');
        if (tds.length === 0) return { passed: false, message: 'No td elements with rowspan found in store locations table' };
        return { passed: true, message: 'Found ' + tds.length + ' td elements with rowspan in store table' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  },
  {
    description: 'TODO 2: Jakarta has rowspan="3", Bandung has rowspan="2", Surabaya has no rowspan',
    check: function() {
      try {
        var storeTable = findTableByHeading('Store Locations');
        if (!storeTable) return { passed: false, message: 'Could not find the store locations table' };
        var allTds = storeTable.querySelectorAll('td');
        var jakartaOk = false, bandungOk = false, surabayaOk = false;
        for (var i = 0; i < allTds.length; i++) {
          var t = allTds[i].textContent.trim();
          var rs = allTds[i].getAttribute('rowspan');
          if (t === 'Jakarta' && rs === '3') jakartaOk = true;
          if (t === 'Bandung' && rs === '2') bandungOk = true;
          if (t === 'Surabaya') surabayaOk = true;
        }
        var issues = [];
        if (!jakartaOk) issues.push('Jakarta needs rowspan="3"');
        if (!bandungOk) issues.push('Bandung needs rowspan="2"');
        if (!surabayaOk) issues.push('Surabaya cell not found');
        if (issues.length > 0) return { passed: false, message: issues.join('; ') };
        return { passed: true, message: 'All city rowspan values are correct' };
      } catch (e) {
        return { passed: false, message: 'Error: ' + e.message };
      }
    }
  }
];
