package com.example.backend.config;

public class ApiRoutes {
    
    public static final String API_BASE = "/api";
    
    // Room Routes
    public static final String ROOMS = API_BASE + "/rooms";
    public static final String ROOM_BY_ID = ROOMS + "/{id}";
    public static final String AVAILABLE_ROOMS = ROOMS + "/available";
    public static final String ROOMS_BY_TYPE = ROOMS + "/type/{roomType}";
    public static final String ROOMS_BY_STATUS = ROOMS + "/status/{status}";
    public static final String ROOM_STATUS_UPDATE = ROOM_BY_ID + "/status";
    
    // Guest Routes
    public static final String GUESTS = API_BASE + "/guests";
    public static final String GUEST_BY_ID = GUESTS + "/{id}";
    public static final String GUEST_BY_EMAIL = GUESTS + "/email/{email}";
    
    // Booking Routes
    public static final String BOOKINGS = API_BASE + "/bookings";
    public static final String BOOKING_BY_ID = BOOKINGS + "/{id}";
    public static final String BOOKINGS_BY_GUEST = BOOKINGS + "/guest/{guestId}";
    public static final String BOOKINGS_BY_ROOM = BOOKINGS + "/room/{roomId}";
    public static final String BOOKINGS_BY_STATUS = BOOKINGS + "/status/{status}";
    public static final String BOOKING_STATUS_UPDATE = BOOKING_BY_ID + "/status";
    
    // Health Check
    public static final String HEALTH = API_BASE + "/health";
}
