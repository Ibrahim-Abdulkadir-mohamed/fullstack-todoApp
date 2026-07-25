import express from 'express'
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';
const router = express.Router();

router.get('/dashboard', protect, authorize('admin', 'student', 'marketer'), (req, res) => {
    res.json({ message: `Welcome to the admin dashboard, ${req.user.name}` })
})

// export the router
export default router