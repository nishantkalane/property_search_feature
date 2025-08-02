import { Router } from 'express';
import { searchProperties, getPropertyById, getNearbyAmenities } from '../controllers/property.controller';

const router = Router();

router.get('/search', searchProperties);
router.get('/:id', getPropertyById);
router.get('/:id/nearby-amenities', getNearbyAmenities);

export default router;
