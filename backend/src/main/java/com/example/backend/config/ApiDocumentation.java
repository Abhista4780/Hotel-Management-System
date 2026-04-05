package com.example.backend.config;

/**
 * API Routes Documentation
 * 
 * Base URL: http://localhost:8080/api
 * 
 * ============================================
 * HEALTH CHECK
 * ============================================
 * GET /api/health
 *   - Check API status
 *   - Response: { status: "UP", timestamp: "...", service: "..." }
 * 
 * ============================================
 * ROOM MANAGEMENT
 * ============================================
 * GET /api/rooms
 *   - Get all rooms
 * 
 * GET /api/rooms/{id}
 *   - Get room by ID
 * 
 * GET /api/rooms/available
 *   - Get all available rooms
 * 
 * GET /api/rooms/type/{roomType}
 *   - Get rooms by type (e.g., "Standard Single", "Deluxe Double")
 * 
 * GET /api/rooms/status/{status}
 *   - Get rooms by status (AVAILABLE, OCCUPIED, MAINTENANCE)
 * 
 * POST /api/rooms
 *   - Create new room
 *   - Body: { roomNumber, roomType, price, description, capacity }
 * 
 * PUT /api/rooms/{id}
 *   - Update room details
 *   - Body: { roomNumber, roomType, price, description, capacity }
 * 
 * PATCH /api/rooms/{id}/status?status={status}
 *   - Update room status
 *   - Query param: status (AVAILABLE, OCCUPIED, MAINTENANCE)
 * 
 * DELETE /api/rooms/{id}
 *   - Delete room
 * 
 * ============================================
 * GUEST MANAGEMENT
 * ============================================
 * GET /api/guests
 *   - Get all guests
 * 
 * GET /api/guests/{id}
 *   - Get guest by ID
 * 
 * GET /api/guests/email/{email}
 *   - Get guest by email
 * 
 * POST /api/guests
 *   - Create new guest
 *   - Body: { firstName, lastName, email, phoneNumber, licenseNumber, address }
 * 
 * PUT /api/guests/{id}
 *   - Update guest details
 *   - Body: { firstName, lastName, email, phoneNumber, licenseNumber, address }
 * 
 * DELETE /api/guests/{id}
 *   - Delete guest
 * 
 * ============================================
 * BOOKING MANAGEMENT
 * ============================================
 * GET /api/bookings
 *   - Get all bookings
 * 
 * GET /api/bookings/{id}
 *   - Get booking by ID
 * 
 * GET /api/bookings/guest/{guestId}
 *   - Get all bookings for a guest
 * 
 * GET /api/bookings/room/{roomId}
 *   - Get all bookings for a room
 * 
 * GET /api/bookings/status/{status}
 *   - Get bookings by status (CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED)
 * 
 * POST /api/bookings
 *   - Create new booking
 *   - Body: { guestId, roomId, checkInDate, checkOutDate, numberOfGuests, specialRequests }
 * 
 * PATCH /api/bookings/{id}/status?status={status}
 *   - Update booking status
 *   - Query param: status (CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED)
 * 
 * DELETE /api/bookings/{id}
 *   - Delete booking
 * 
 * ============================================
 * RESPONSE FORMAT
 * ============================================
 * Success Response:
 * {
 *   "success": true,
 *   "message": "Operation successful",
 *   "data": { ... }
 * }
 * 
 * Error Response:
 * {
 *   "success": false,
 *   "message": "Error description",
 *   "data": null
 * }
 * 
 * ============================================
 * HTTP STATUS CODES
 * ============================================
 * 200 OK - Request successful
 * 201 CREATED - Resource created successfully
 * 400 BAD REQUEST - Invalid request data
 * 404 NOT FOUND - Resource not found
 * 500 INTERNAL SERVER ERROR - Server error
 * 
 */
public class ApiDocumentation {
}
