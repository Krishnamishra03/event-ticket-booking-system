import { Router } from 'express';
import { EventController } from '../controllers/eventController';
import { BookingController } from '../controllers/bookingController';
import { authenticate, requireAdmin } from '../middleware/authMiddleware';

export function createEventRouter(
  controller: EventController,
  bookingController: BookingController
): Router {
  const router = Router();

  router.use(authenticate);

  router.get('/', controller.list);
  router.get('/search', controller.search);
  router.post('/', requireAdmin, controller.create);
  router.put('/:id', requireAdmin, controller.update);
  router.delete('/:id', requireAdmin, controller.remove);
  router.post('/:id/book', bookingController.book);
  router.post('/:id/add-seats', requireAdmin, bookingController.addSeats);

  return router;
}
