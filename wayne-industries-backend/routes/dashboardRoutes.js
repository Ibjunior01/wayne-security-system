
const express = require('express');
const dashboardController = require('../controllers/dashboardController'); // Ensure this path is correct

// THIS LINE IS CRUCIAL: Destructure 'auth' and 'authorizeRoles'
const { auth, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Example route for a dashboard overview, accessible by managers
router.get('/', auth, authorizeRoles(['manager', 'security_admin']), dashboardController.getDashboardSummary);

// Add other dashboard-specific routes here
// router.get('/metrics', auth, authorizeRoles(['security_admin']), dashboardController.getMetrics);

module.exports = router;