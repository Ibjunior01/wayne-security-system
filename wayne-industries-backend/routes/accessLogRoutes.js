// backend/routes/accessLogRoutes.js
const express = require('express');
const accessLogController = require('../controllers/accessLogController'); // Ensure this path is correct

// THIS LINE IS CRUCIAL: Destructure 'auth' and 'authorizeRoles'
const { auth, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Assuming accessLogController has a method like 'getAllAccessLogs'
// and that only 'security_admin' should view logs.
router.get('/', auth, authorizeRoles(['security_admin']), accessLogController.getAllAccessLogs);

// If you have a specific route using 'router.use()'
// Example: router.use(auth); // This would apply auth to all subsequent routes if used without a path
// Make sure whatever is passed to router.use() is indeed a function.

module.exports = router;