import { NotificationService } from '../services/notificationService.js';
export class NotificationController {
    static async getByStudent(req, res) {
        try {
            const { studentId } = req.params;
            const notifications = await NotificationService.getByStudent(studentId);
            res.json(notifications);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async create(req, res) {
        try {
            const notification = await NotificationService.create(req.body);
            res.status(201).json(notification);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async markAsRead(req, res) {
        try {
            const { id } = req.params;
            const notification = await NotificationService.markAsRead(Number(id));
            res.json(notification);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async delete(req, res) {
        try {
            const { id } = req.params;
            await NotificationService.delete(Number(id));
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
