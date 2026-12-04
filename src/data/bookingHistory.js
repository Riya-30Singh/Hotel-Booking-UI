
const STORAGE_KEY = "grihaBookings";

// Get all saved bookings
export const getBookingHistory = () => {
  try {
    const bookings = localStorage.getItem(STORAGE_KEY);
    return bookings ? JSON.parse(bookings) : [];
  } catch (error) {
    console.error("Unable to load booking history:", error);
    return [];
  }
};

// Save a new booking
export const saveBooking = (booking) => {
  const bookings = getBookingHistory();

  const newBooking = {
    ...booking,
    bookingId: `GRIHA${Date.now()}`,
    bookedAt: new Date().toISOString(),
  };

  const updatedBookings = [newBooking, ...bookings];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedBookings)
  );

  return newBooking;
};

// Find a booking using its ID
export const getBookingById = (bookingId) => {
  const bookings = getBookingHistory();

  return bookings.find(
    (booking) => String(booking.bookingId) === String(bookingId)
  );
};

// Delete a booking
export const deleteBooking = (bookingId) => {
  const bookings = getBookingHistory();

  const updatedBookings = bookings.filter(
    (booking) => String(booking.bookingId) !== String(bookingId)
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedBookings)
  );

  return updatedBookings;
};
