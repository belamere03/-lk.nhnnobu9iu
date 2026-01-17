// ========================================
// WarrantyBaba - Data Management
// localStorage-based data storage
// ========================================

// Initialize demo data
function initializeData() {
    if (!localStorage.getItem('users')) {
        const demoUsers = [
            {
                id: 1,
                name: 'Demo User',
                email: 'demo@warrantybaba.com',
                password: 'demo123',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(demoUsers));
    }

    if (!localStorage.getItem('warranties')) {
        localStorage.setItem('warranties', JSON.stringify([]));
    }

    if (!localStorage.getItem('claims')) {
        localStorage.setItem('claims', JSON.stringify([]));
    }
}

// Call initialization
initializeData();

// ========================================
// USER MANAGEMENT
// ========================================

function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function findUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

function createUser(userData) {
    const users = getUsers();
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        ...userData,
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
}

function getUserById(userId) {
    const users = getUsers();
    return users.find(u => u.id === userId);
}

// ========================================
// SESSION MANAGEMENT
// ========================================

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}

function isAuthenticated() {
    return getCurrentUser() !== null;
}

// ========================================
// WARRANTY MANAGEMENT
// ========================================

function getWarranties() {
    return JSON.parse(localStorage.getItem('warranties') || '[]');
}

function saveWarranties(warranties) {
    localStorage.setItem('warranties', JSON.stringify(warranties));
}

function addWarranty(warrantyData) {
    const warranties = getWarranties();
    const newWarranty = {
        id: warranties.length > 0 ? Math.max(...warranties.map(w => w.id)) + 1 : 1,
        ...warrantyData,
        createdAt: warrantyData.createdAt || new Date().toISOString()
    };
    warranties.push(newWarranty);
    saveWarranties(warranties);
    return newWarranty;
}

function getWarrantiesByUser(userId) {
    const warranties = getWarranties();
    return warranties.filter(w => w.userId === userId);
}

function getWarrantyById(warrantyId) {
    const warranties = getWarranties();
    return warranties.find(w => w.id === warrantyId);
}

function updateWarranty(warrantyId, updates) {
    const warranties = getWarranties();
    const index = warranties.findIndex(w => w.id === warrantyId);
    if (index !== -1) {
        warranties[index] = { ...warranties[index], ...updates };
        saveWarranties(warranties);
        return warranties[index];
    }
    return null;
}

function removeWarranty(warrantyId) {
    const warranties = getWarranties();
    const filtered = warranties.filter(w => w.id !== warrantyId);
    saveWarranties(filtered);
}

// ========================================
// CLAIMS MANAGEMENT
// ========================================

function getClaims() {
    return JSON.parse(localStorage.getItem('claims') || '[]');
}

function saveClaims(claims) {
    localStorage.setItem('claims', JSON.stringify(claims));
}

function addClaim(claimData) {
    const claims = getClaims();
    const newClaim = {
        id: claims.length > 0 ? Math.max(...claims.map(c => c.id)) + 1 : 1,
        ...claimData,
        createdAt: claimData.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    claims.push(newClaim);
    saveClaims(claims);
    return newClaim;
}

function getClaimsByUser(userId) {
    const claims = getClaims();
    return claims.filter(c => c.userId === userId);
}

function getClaimById(claimId) {
    const claims = getClaims();
    return claims.find(c => c.id === claimId);
}

function updateClaim(claimId, updates) {
    const claims = getClaims();
    const index = claims.findIndex(c => c.id === claimId);
    if (index !== -1) {
        claims[index] = {
            ...claims[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        saveClaims(claims);
        return claims[index];
    }
    return null;
}

function removeClaim(claimId) {
    const claims = getClaims();
    const filtered = claims.filter(c => c.id !== claimId);
    saveClaims(filtered);
}
