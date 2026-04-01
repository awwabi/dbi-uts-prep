window.LAB_CHECKS = [
    {
        description: 'STORE_NAME is declared as "TechShop"',
        check: function() {
            try {
                if (typeof STORE_NAME === 'undefined') return { passed: false, message: 'STORE_NAME is not declared' };
                var ok = STORE_NAME === 'TechShop';
                return { passed: ok, message: ok ? 'STORE_NAME is correctly set to "TechShop"' : 'Expected "TechShop", got "' + STORE_NAME + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'STORE_YEAR is declared as 2020',
        check: function() {
            try {
                if (typeof STORE_YEAR === 'undefined') return { passed: false, message: 'STORE_YEAR is not declared' };
                var ok = STORE_YEAR === 2020;
                return { passed: ok, message: ok ? 'STORE_YEAR is correctly set to 2020' : 'Expected 2020, got "' + STORE_YEAR + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'totalRevenue is declared as a number',
        check: function() {
            try {
                if (typeof totalRevenue === 'undefined') return { passed: false, message: 'totalRevenue is not declared' };
                var ok = typeof totalRevenue === 'number';
                return { passed: ok, message: ok ? 'totalRevenue is a number' : 'totalRevenue should be a number, got ' + typeof totalRevenue };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'productName is declared as "Wireless Mouse"',
        check: function() {
            try {
                if (typeof productName === 'undefined') return { passed: false, message: 'productName is not declared' };
                var ok = productName === 'Wireless Mouse';
                return { passed: ok, message: ok ? 'productName is correctly set' : 'Expected "Wireless Mouse", got "' + productName + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'productCategory is declared as "Accessories"',
        check: function() {
            try {
                if (typeof productCategory === 'undefined') return { passed: false, message: 'productCategory is not declared' };
                var ok = productCategory === 'Accessories';
                return { passed: ok, message: ok ? 'productCategory is correctly set' : 'Expected "Accessories", got "' + productCategory + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'productDescription uses template literals correctly',
        check: function() {
            try {
                if (typeof productDescription === 'undefined') return { passed: false, message: 'productDescription is not declared' };
                var ok = productDescription.indexOf('Wireless Mouse') !== -1 && productDescription.indexOf('Accessories') !== -1 && productDescription.indexOf('TechShop') !== -1;
                return { passed: ok, message: ok ? 'productDescription contains all required parts' : 'productDescription should be a template literal including productName, productCategory, and "TechShop". Got: "' + productDescription + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'subtotal is calculated correctly (price * quantity)',
        check: function() {
            try {
                if (typeof subtotal === 'undefined') return { passed: false, message: 'subtotal is not declared' };
                var expected = 350000 * 5;
                var ok = subtotal === expected;
                return { passed: ok, message: ok ? 'subtotal is correct (' + subtotal + ')' : 'Expected ' + expected + ', got ' + subtotal };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'discountAmount is calculated correctly (subtotal * discount)',
        check: function() {
            try {
                if (typeof discountAmount === 'undefined') return { passed: false, message: 'discountAmount is not declared' };
                var expected = (350000 * 5) * 0.1;
                var ok = Math.abs(discountAmount - expected) < 0.01;
                return { passed: ok, message: ok ? 'discountAmount is correct' : 'Expected ' + expected + ', got ' + discountAmount };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'total is calculated correctly (subtotal - discountAmount)',
        check: function() {
            try {
                if (typeof total === 'undefined') return { passed: false, message: 'total is not declared' };
                var expected = (350000 * 5) - (350000 * 5 * 0.1);
                var ok = Math.abs(total - expected) < 0.01;
                return { passed: ok, message: ok ? 'total is correct' : 'Expected ' + expected + ', got ' + total };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'products array has at least 4 items',
        check: function() {
            try {
                if (typeof products === 'undefined') return { passed: false, message: 'products array is not declared' };
                if (!Array.isArray(products)) return { passed: false, message: 'products is not an array' };
                var ok = products.length >= 4;
                return { passed: ok, message: ok ? 'products array has ' + products.length + ' items' : 'products array has only ' + products.length + ' items, need at least 4' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'prices array is declared and total is calculated',
        check: function() {
            try {
                if (typeof prices === 'undefined') return { passed: false, message: 'prices array is not declared' };
                if (!Array.isArray(prices)) return { passed: false, message: 'prices is not an array' };
                var ok = prices.length === 5;
                return { passed: ok, message: ok ? 'prices array has 5 items' : 'prices array has ' + prices.length + ' items, expected 5' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'formatRupiah function exists and returns correct format',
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
        description: 'calculateTotal function exists and returns correct value',
        check: function() {
            try {
                if (typeof calculateTotal !== 'function') return { passed: false, message: 'calculateTotal function not found' };
                var result = calculateTotal(850000, 2, 15);
                var expected = 850000 * 2 * (1 - 15/100);
                var ok = Math.abs(result - expected) < 0.01;
                return { passed: ok, message: ok ? 'Returns correct total' : 'Expected ' + expected + ', got ' + result };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getProductInfo function exists and uses formatRupiah',
        check: function() {
            try {
                if (typeof getProductInfo !== 'function') return { passed: false, message: 'getProductInfo function not found' };
                var result = getProductInfo('Wireless Mouse', 350000, 150);
                var ok = result.indexOf('Wireless Mouse') !== -1 && result.indexOf('350.000') !== -1 && result.indexOf('150') !== -1;
                return { passed: ok, message: ok ? 'Returns correct product info' : 'Missing expected content in result: "' + result + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getStockStatus function returns correct values',
        check: function() {
            try {
                if (typeof getStockStatus !== 'function') return { passed: false, message: 'getStockStatus function not found' };
                var r1 = getStockStatus(100), r2 = getStockStatus(25), r3 = getStockStatus(0);
                var ok = r1 === 'In Stock' && r2 === 'Low Stock' && r3 === 'Out of Stock';
                return { passed: ok, message: ok ? 'All stock statuses correct' : 'Expected "In Stock", "Low Stock", "Out of Stock". Got: "' + r1 + '", "' + r2 + '", "' + r3 + '"' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'getDiscountTier function returns correct values',
        check: function() {
            try {
                if (typeof getDiscountTier !== 'function') return { passed: false, message: 'getDiscountTier function not found' };
                var r1 = getDiscountTier(500000), r2 = getDiscountTier(3000000), r3 = getDiscountTier(8000000), r4 = getDiscountTier(15000000);
                var ok = r1 === 'Bronze Member' && r2 === 'Silver Member' && r3 === 'Gold Member' && r4 === 'Platinum Member';
                return { passed: ok, message: ok ? 'All discount tiers correct' : 'Incorrect tier values returned' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    },
    {
        description: 'product object has required properties and inStock method',
        check: function() {
            try {
                if (typeof product === 'undefined') return { passed: false, message: 'product object is not declared' };
                if (typeof product !== 'object' || product === null) return { passed: false, message: 'product is not an object' };
                var missing = [];
                if (product.name === undefined) missing.push('name');
                if (product.category === undefined) missing.push('category');
                if (product.price === undefined) missing.push('price');
                if (product.stock === undefined) missing.push('stock');
                if (product.rating === undefined) missing.push('rating');
                if (missing.length > 0) return { passed: false, message: 'Missing properties: ' + missing.join(', ') };
                if (typeof product.inStock !== 'function') return { passed: false, message: 'product.inStock is not a function' };
                var ok = product.inStock() === true;
                return { passed: ok, message: ok ? 'product object is complete with inStock method' : 'inStock() should return true for stock > 0' };
            } catch(e) { return { passed: false, message: 'Error: ' + e.message }; }
        }
    }
];
