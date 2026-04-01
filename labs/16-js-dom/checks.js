window.LAB_CHECKS = [
    {
        description: 'formatRupiah function exists and formats correctly',
        check: function() {
            try {
                if (typeof formatRupiah !== 'function') return { passed: false, message: 'formatRupiah function not found' };
                var result = formatRupiah(350000);
                var ok = result === 'Rp 350.000' || result.indexOf('350.000') !== -1;
                return { passed: ok, message: ok ? 'Returns correct format' : 'Expected "Rp 350.000", got "' + result + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getStockInfo function returns correct object structure',
        check: function() {
            try {
                if (typeof getStockInfo !== 'function') return { passed: false, message: 'getStockInfo function not found' };
                var r1 = getStockInfo(150);
                var ok1 = r1 && r1.text && r1.text.indexOf('In Stock') !== -1 && r1.className === 'stock-ok';
                var r2 = getStockInfo(10);
                var ok2 = r2 && r2.text && r2.text.indexOf('Low Stock') !== -1 && r2.className === 'stock-low';
                var r3 = getStockInfo(0);
                var ok3 = r3 && r3.text && r3.text.indexOf('Out of Stock') !== -1 && r3.className === 'stock-out';
                if (!ok1) return { passed: false, message: 'getStockInfo(150) should return { text: "...In Stock...", className: "stock-ok" }' };
                if (!ok2) return { passed: false, message: 'getStockInfo(10) should return { text: "...Low Stock...", className: "stock-low" }' };
                if (!ok3) return { passed: false, message: 'getStockInfo(0) should return { text: "...Out of Stock", className: "stock-out" }' };
                return { passed: true, message: 'getStockInfo returns correct structure for all cases' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'showNotification function exists',
        check: function() {
            try {
                if (typeof showNotification !== 'function') return { passed: false, message: 'showNotification function not found' };
                return { passed: true, message: 'showNotification function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'createProductCard function exists and creates a div element',
        check: function() {
            try {
                if (typeof createProductCard !== 'function') return { passed: false, message: 'createProductCard function not found' };
                var card = createProductCard({ id: 1, name: 'Test Product', price: 100000, stock: 50, category: 'Test' });
                var ok = card && card.className === 'product-card' && card.tagName === 'DIV';
                return { passed: ok, message: ok ? 'createProductCard returns a div with class "product-card"' : 'createProductCard should return a div element with className "product-card"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'renderAllProducts function exists and renders product cards to the DOM',
        check: function() {
            try {
                if (typeof renderAllProducts !== 'function') return { passed: false, message: 'renderAllProducts function not found' };
                var grid = document.getElementById('product-grid');
                var cards = grid.querySelectorAll('.product-card');
                var ok = cards.length > 0;
                return { passed: ok, message: ok ? cards.length + ' product cards rendered' : 'No .product-card elements found in #product-grid' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'addToCart function exists',
        check: function() {
            try {
                if (typeof addToCart !== 'function') return { passed: false, message: 'addToCart function not found' };
                return { passed: true, message: 'addToCart function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'addNewProduct function exists',
        check: function() {
            try {
                if (typeof addNewProduct !== 'function') return { passed: false, message: 'addNewProduct function not found' };
                return { passed: true, message: 'addNewProduct function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'clearAll function exists',
        check: function() {
            try {
                if (typeof clearAll !== 'function') return { passed: false, message: 'clearAll function not found' };
                return { passed: true, message: 'clearAll function exists' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'Product cards are rendered in the DOM with correct content',
        check: function() {
            try {
                var cards = document.querySelectorAll('.product-card');
                if (cards.length === 0) return { passed: false, message: 'No product cards found in DOM' };
                var firstCard = cards[0];
                var hasName = firstCard.querySelector('.product-name') !== null;
                var hasPrice = firstCard.querySelector('.product-price') !== null;
                var hasStock = firstCard.querySelector('.product-stock') !== null;
                if (!hasName || !hasPrice || !hasStock) return { passed: false, message: 'Product card missing expected elements (name, price, or stock)' };
                return { passed: true, message: 'Product cards have correct structure' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    }
];
