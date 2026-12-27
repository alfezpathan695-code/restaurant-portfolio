function text(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength
    ? value.trim()
    : null;
}

function validEmail(value) {
  return value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && value >= localToday();
}

export function createSubmissionController(model) {
  return {
    async reservation(req, res, next) {
      const { name, email, phone, date, time, guests } = req.body ?? {};
      const cleanName = text(name, 100);
      const cleanEmail = text(email, 254);
      const cleanPhone = text(phone, 30);
      if (!cleanName || !validEmail(cleanEmail) || !cleanPhone || !/^[+\d\s()-]{7,30}$/.test(cleanPhone)
          || !validDate(date) || typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
          || !Number.isInteger(guests) || guests < 1 || guests > 20) {
        return res.status(400).json({ error: 'Please enter valid reservation details. Dates must not be in the past and guests must be between 1 and 20.' });
      }
      try {
        await model.save('reservations', { name: cleanName, email: cleanEmail, phone: cleanPhone, date, time, guests });
        return res.status(201).json({ message: 'Your reservation request has been received. We will contact you to confirm.' });
      } catch (error) {
        return next(error);
      }
    },
    async message(req, res, next) {
      const { name, email, message } = req.body ?? {};
      const cleanName = text(name, 100);
      const cleanEmail = text(email, 254);
      const cleanMessage = text(message, 2000);
      if (!cleanName || !validEmail(cleanEmail) || !cleanMessage) {
        return res.status(400).json({ error: 'Please enter your name, a valid email and a message (up to 2000 characters).' });
      }
      try {
        await model.save('messages', { name: cleanName, email: cleanEmail, message: cleanMessage });
        return res.status(201).json({ message: 'Thanks for getting in touch. Your message has been received.' });
      } catch (error) {
        return next(error);
      }
    },
  };
}
